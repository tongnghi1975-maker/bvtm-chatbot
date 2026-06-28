/**
 * VÍ DỤ CƠ CHẾ MATCHING CHO CHATBOT BVTM AN GIANG
 * ------------------------------------------------
 * Mục đích: trước khi gọi Claude API, lọc ra các câu hỏi/đáp án liên quan
 * nhất trong knowledge base (KB) để nhúng vào system prompt, thay vì nhúng
 * toàn bộ ~346 câu mỗi lượt (tốn token, chậm, dễ loãng ngữ cảnh).
 *
 * Luồng xử lý đề xuất cho 1 lượt chat:
 *   1) checkEmergencyKeywords(userMessage)  -> nếu khớp, trả lời cứng, KHÔNG gọi API
 *   2) detectModule(userMessage)            -> đoán module nào liên quan nhất
 *   3) retrieveRelevantFaqs(userMessage, module, topK)
 *   4) buildSystemPrompt(relevantFaqs)      -> chỉ chứa topK câu liên quan
 *   5) gọi Claude API với system prompt đã rút gọn + lịch sử hội thoại
 *
 * File faq_kb_expanded.json cần được load vào biến KB ở phía client/server
 * trước khi dùng các hàm dưới đây.
 */

// ---------- Bước 2: đoán module liên quan dựa trên từ khóa đặc trưng ----------
const MODULE_HINT_KEYWORDS = {
  kham_benh: ["khám", "phòng khám", "giờ làm việc", "khoa", "cấp cứu", "xét nghiệm",
              "chụp", "siêu âm", "viện phí", "giá khám", "thanh toán", "sơ đồ"],
  lich_hen: ["lịch hẹn", "lịch khám", "giờ hẹn", "đặt lịch", "hủy lịch", "đổi lịch",
             "youmed", "đến muộn", "trễ giờ"],
  bhyt: ["bhyt", "bảo hiểm y tế", "thẻ bảo hiểm", "chuyển tuyến", "trái tuyến",
         "đúng tuyến", "mức hưởng", "cccd", "đồng chi trả"],
  sskdt: ["sổ sức khỏe", "vneid", "định danh điện tử", "tích hợp", "mức 1", "mức 2",
          "passcode", "hồ sơ sức khỏe"],
};

function detectModule(userMessage) {
  const text = userMessage.toLowerCase();
  const scores = {};
  for (const [moduleId, keywords] of Object.entries(MODULE_HINT_KEYWORDS)) {
    scores[moduleId] = keywords.filter((kw) => text.includes(kw)).length;
  }
  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const [bestModule, bestScore] = sorted[0];
  const secondScore = sorted[1] ? sorted[1][1] : 0;

  // Nếu không khớp từ khóa nào, hoặc module thứ 2 chỉ kém module đầu 1 điểm
  // (tức là không đủ rõ ràng để giới hạn tìm kiếm), trả về null để tìm
  // trên TOÀN BỘ KB — tránh bỏ sót câu đúng nằm ở module khác.
  if (bestScore === 0 || bestScore - secondScore <= 1) {
    return null;
  }
  return bestModule;
}

// ---------- Bước 3: chấm điểm và lấy top-K FAQ liên quan nhất ----------
function scoreFaqAgainstMessage(faq, userMessageLower) {
  let score = 0;

  // (a) khớp từ khóa đã gắn sẵn cho FAQ này — trọng số cao nhất
  for (const kw of faq.keywords) {
    if (userMessageLower.includes(kw.toLowerCase())) score += 3;
  }

  // (b) khớp trực tiếp với câu hỏi chuẩn hoặc các biến thể đã sinh sẵn
  //     (so khớp gần đúng bằng cách đếm số từ chung)
  const allPhrasings = [faq.question, ...faq.alt_questions];
  for (const phrasing of allPhrasings) {
    const words = phrasing.toLowerCase().split(/\s+/);
    const overlap = words.filter((w) => userMessageLower.includes(w) && w.length > 2);
    score += overlap.length * 0.3;
  }

  return score;
}

function retrieveRelevantFaqs(userMessage, kb, moduleId = null, topK = 8) {
  const userMessageLower = userMessage.toLowerCase();

  // Gom toàn bộ FAQ từ module được đoán (nếu có), hoặc toàn bộ KB nếu không đoán được
  const modulesToSearch = moduleId
    ? kb.modules.filter((m) => m.module_id === moduleId)
    : kb.modules;

  const allFaqs = [];
  for (const mod of modulesToSearch) {
    for (const cat of mod.categories) {
      for (const faq of cat.faqs) {
        allFaqs.push({ ...faq, module_id: mod.module_id, category: cat.category });
      }
    }
  }

  const scored = allFaqs
    .map((faq) => ({ faq, score: scoreFaqAgainstMessage(faq, userMessageLower) }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, topK).map((item) => item.faq);
}

// ---------- Bước 4: dựng system prompt chỉ với các FAQ liên quan ----------
function buildSystemPrompt(relevantFaqs) {
  if (relevantFaqs.length === 0) {
    return `Bạn là trợ lý ảo của Bệnh viện Tim mạch An Giang.
Hiện không tìm thấy thông tin phù hợp trong cơ sở dữ liệu cho câu hỏi này.
Hãy trả lời: "Xin lỗi, tôi chưa có thông tin chính xác về vấn đề này. Vui lòng liên hệ tổng đài/quầy tiếp nhận của bệnh viện để được hỗ trợ." Không tự suy đoán hoặc bịa thông tin.`;
  }

  const kbText = relevantFaqs
    .map((faq, i) => `${i + 1}. Hỏi: ${faq.question}\n   Đáp: ${faq.answer}`)
    .join("\n\n");

  return `Bạn là trợ lý ảo của Bệnh viện Tim mạch An Giang, trả lời thân thiện, ngắn gọn, dễ hiểu cho người dân.

QUY TẮC QUAN TRỌNG:
- CHỈ trả lời dựa trên thông tin trong danh sách Hỏi/Đáp dưới đây. KHÔNG tự suy đoán hay bịa thêm thông tin không có trong danh sách.
- Nếu câu hỏi của người dùng không khớp với bất kỳ thông tin nào dưới đây, hãy trả lời: "Xin lỗi, tôi chưa có thông tin chính xác về vấn đề này. Vui lòng liên hệ tổng đài/quầy tiếp nhận của bệnh viện để được hỗ trợ."
- Người dùng có thể hỏi bằng nhiều cách diễn đạt khác nhau (có thể viết tắt, thiếu dấu, dùng từ địa phương) — hãy hiểu đúng ý định câu hỏi và map về đúng thông tin tương ứng dưới đây, không yêu cầu người dùng hỏi lại theo "khuôn mẫu".
- Nếu câu hỏi liên quan đến dấu hiệu cấp cứu y khoa (đau ngực dữ dội, khó thở, đột quỵ, ngất...), hãy luôn nhắc người dùng gọi 115 hoặc đến khoa Cấp cứu ngay, không trì hoãn.

THÔNG TIN THAM KHẢO (Hỏi/Đáp liên quan đến câu hỏi hiện tại):
${kbText}`;
}

// ---------- Ví dụ luồng sử dụng đầy đủ ----------
/*
async function handleUserMessage(userMessage, kb, conversationHistory) {
  // 1) Lớp an toàn cứng — luôn chạy trước, không phụ thuộc API
  if (checkEmergencyKeywords(userMessage)) {
    return "⚠️ Đây có thể là tình huống cấp cứu. Vui lòng gọi NGAY 115 hoặc đến Khoa Cấp cứu gần nhất...";
  }

  // 2) Đoán module liên quan
  const moduleId = detectModule(userMessage);

  // 3) Lọc các FAQ liên quan nhất (top 8)
  const relevantFaqs = retrieveRelevantFaqs(userMessage, kb, moduleId, 8);

  // 4) Dựng system prompt rút gọn
  const systemPrompt = buildSystemPrompt(relevantFaqs);

  // 5) Gọi Claude API
  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-6",
      max_tokens: 1000,
      system: systemPrompt,
      messages: [...conversationHistory, { role: "user", content: userMessage }],
    }),
  });

  const data = await response.json();
  return data.content.map((c) => c.text || "").join("\n");
}
*/

// ---------- Dùng tập biến thể (alt_questions) để TỰ KIỂM TRA độ chính xác ----------
// Chạy thử toàn bộ 346 câu trong faq_kb_expanded.json qua retrieveRelevantFaqs(),
// kiểm tra FAQ đúng (theo "id") có nằm trong top-K trả về không — đây chính là
// cách trả lời cho câu hỏi "làm sao để bất kỳ câu hỏi nào cũng match đúng":
// không phải đoán, mà ĐO bằng bộ test này trước khi demo.
function evaluateMatchingAccuracy(kb, topK = 8) {
  let total = 0;
  let correct = 0;
  for (const mod of kb.modules) {
    for (const cat of mod.categories) {
      for (const faq of cat.faqs) {
        const allPhrasings = [faq.question, ...faq.alt_questions];
        for (const phrasing of allPhrasings) {
          total++;
          const moduleId = detectModule(phrasing) || mod.module_id;
          const top = retrieveRelevantFaqs(phrasing, kb, moduleId, topK);
          if (top.some((f) => f.id === faq.id)) correct++;
        }
      }
    }
  }
  return { total, correct, accuracy: (correct / total * 100).toFixed(1) + "%" };
}

// Export (nếu dùng trong môi trường module; trong file HTML đơn giản chỉ cần
// để các hàm này ở scope global)
if (typeof module !== "undefined") {
  module.exports = {
    detectModule,
    retrieveRelevantFaqs,
    buildSystemPrompt,
    evaluateMatchingAccuracy,
  };
}

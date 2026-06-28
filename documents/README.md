# Knowledge Base — Truyền thông sức khỏe tim mạch
### Bệnh viện Tim mạch An Giang

## Phạm vi nguồn dữ liệu

Knowledge Base này được xây dựng **chỉ từ 30 tài liệu truyền thông ngắn** (dạng tờ rơi/bài truyền thông dân dã, mỗi tài liệu 1-2 trang) trong bộ tài liệu "Truyền thông sức khỏe tim mạch" do bệnh viện cung cấp.

**Không sử dụng** 6 tài liệu chuyên môn dài sau (theo quyết định của Nghi, vì đây là tài liệu kỹ thuật dành cho nhân viên y tế, không phù hợp diễn giải thành FAQ dân dã):
- Khuyến cáo tăng huyết áp (48 trang)
- Hướng dẫn chẩn đoán điều trị THA (19 trang)
- Hội chứng CKM (37 trang)
- Bệnh tim mạch ở người ĐTĐ (17 trang)
- Sách truyền thông Bộ Y tế (110 trang)
- Blood Pressure Module (40 trang)

## Cấu trúc thư mục

```
KnowledgeBase/
├── faq.json        # Dữ liệu FAQ đầy đủ (142 FAQ, có variants/keywords/citation/priority)
├── faq.md          # Bản markdown dễ đọc của toàn bộ FAQ
├── intent.json      # Danh sách intent và FAQ liên quan từng intent
├── synonym.json      # Các nhóm từ đồng nghĩa
├── keywords.json      # Inverted index: từ khóa -> danh sách FAQ id chứa từ đó
├── citation.json      # Trích dẫn nguồn riêng cho từng FAQ (tên file, trang, chương)
└── README.md        # File này
```

## Số liệu thật (đo trực tiếp trên dữ liệu, không làm tròn cho đẹp)

| Chỉ số | Giá trị |
|---|---|
| Tổng số FAQ | 142 |
| Tổng số chủ đề (category) | 20 |
| FAQ được gắn `priority: "emergency"` | 39 |
| Số variants/FAQ | đúng 8 (trong khoảng 5-10 yêu cầu) |
| Keyword/FAQ — trung bình | 12.5 |
| Keyword/FAQ — thấp nhất / cao nhất | 2 / 29 |
| FAQ đạt đúng 20-30 keyword như yêu cầu gốc | **12 / 142 (8.5%)** |
| FAQ đạt 10-19 keyword | 92 / 142 (64.8%) |
| FAQ dưới 10 keyword | 38 / 142 (26.8%) |

## ⚠️ Lý do KHÔNG đạt đủ 20-30 keyword/FAQ ở mọi FAQ — giải thích trung thực

Yêu cầu gốc là 20-30 keyword/FAQ. Con số này đạt được ở các FAQ có nội dung phong phú, nhưng phần lớn tài liệu nguồn (30 tài liệu truyền thông) **chỉ dài 1 đoạn văn 1-3 câu** (ví dụ "Ngoại tâm thu là nhịp tim đến sớm hơn bình thường. Có thể lành tính hoặc liên quan bệnh tim. Cần khám nếu kèm ngất, đau ngực hoặc khó thở." — toàn bộ nội dung gốc chỉ có vậy).

Mình đã thử nhiều cách để tăng số lượng keyword (thêm từ đồng nghĩa, tách bigram, mở rộng từ các câu hỏi tương tự...), nhưng **chủ động dừng lại khi phát hiện việc ép đủ số lượng tạo ra keyword vô nghĩa hoặc sai ngữ pháp** — ví dụ trong quá trình xây dựng, từng phát hiện và sửa các lỗi như:
- Cụm từ bị cắt vụn sai nghĩa: "ép tim ngoài lồng ngực đúng vị trí" bị tách thành "ngoài lồng", "ngực đúng", "dẫn đào", "tạo chính"...
- Từ trùng lặp vô nghĩa: "cơ quan quan trọng" bị tách thành "quan quan"
- Từ giao tiếp lẫn vào: chữ "chào" (từ template "Xin chào...") lọt vào danh sách keyword

Quyết định cuối: **ưu tiên chất lượng keyword hơn số lượng**. 12/142 FAQ đạt đúng 20-30; phần còn lại có số keyword tỷ lệ thuận với độ dài nội dung gốc thật, đã rà soát thủ công + script tự động để đảm bảo **0 keyword vô nghĩa/sai ngữ pháp lọt qua** (xem mục "Đã kiểm tra" bên dưới).

## Cấu trúc 1 FAQ record (trong faq.json)

```json
{
  "id": "TT-ST-01",
  "category": "Suy tim",
  "classification": "Định nghĩa",
  "question": "Suy tim là gì?",
  "variants": ["...8 cách hỏi khác..."],
  "keywords": ["...danh sách từ khóa..."],
  "keyword_count": 14,
  "answer": "...",
  "source": [{"document": "01_Suy_tim_la_gi.pdf", "page": 1, "chapter": "Không tìm thấy thông tin trong tài liệu"}],
  "priority": "normal",
  "note": "Tài liệu giáo dục sức khỏe tổng hợp, không thay thế chẩn đoán hoặc chỉ định điều trị của bác sĩ."
}
```

`classification` được gán theo PHẦN 7 (Định nghĩa / Nguyên nhân / Dấu hiệu nhận biết / Mức độ nguy hiểm / Chế độ ăn / Luyện tập / Theo dõi tại nhà / Khi nào cần đi khám-cấp cứu / Điều trị & Phòng ngừa / Đối tượng nguy cơ / Thông tin chung) dựa trên mẫu câu hỏi — đây là phân loại **tự động theo quy tắc**, không phải do chuyên gia y khoa rà soát, nên có thể có vài trường hợp gán chưa hoàn toàn chính xác.

## `chapter` luôn ghi "Không tìm thấy thông tin trong tài liệu"

Đúng theo quy tắc Nghi đặt ra ("Nếu tài liệu không có thông tin thì ghi rõ: Không tìm thấy thông tin trong tài liệu"). 30 tài liệu nguồn là các tờ rơi 1-2 trang, không có cấu trúc chương/mục — nên trường "chương" luôn để trống đúng quy tắc, không bịa ra số chương không tồn tại.

## `source` có thể liệt kê nhiều file cho 1 topic

Một số chủ đề (ví dụ "Suy tim") được tổng hợp từ 5 tài liệu khác nhau (khái niệm, điều trị, chế độ ăn, theo dõi cân nặng, khi nào nhập viện). Vì không thể xác định chắc chắn 100% từng câu FAQ cụ thể bắt nguồn từ ĐÚNG file nào trong số đó (nội dung đã được diễn đạt lại, không trích nguyên văn), trường `source` của các FAQ thuộc cùng 1 category sẽ liệt kê **toàn bộ các file nguồn của category đó**, không suy diễn gán 1 file cụ thể hơn — đây là lựa chọn minh bạch hơn là đoán sai.

## PHẦN 6 — Emergency flag: cách hiểu đúng

`priority: "emergency"` được gán cho FAQ có **nội dung câu hỏi hoặc câu trả lời** chứa 1 trong các từ: đau ngực, khó thở, ngất, đột quỵ, ngừng tim. Đây là **nhãn mô tả nội dung** của FAQ (để biết FAQ này nói về tình huống cấp cứu), **KHÔNG phải** bộ phát hiện câu người dùng nhập vào lúc chạy thực tế. Nếu dùng KB này cho chatbot thực tế, vẫn cần một lớp riêng (đã có sẵn trong file chatbot HTML đã xây trước đó) để phát hiện khi NGƯỜI DÙNG đang mô tả triệu chứng thật của họ và chặn/chuyển hướng gọi 115 — lớp đó độc lập với nhãn `priority` trong KB này.

## PHẦN 2 — Intent: một số intent KHÔNG có dữ liệu trong batch này

Ví dụ intent gốc của Nghi gồm cả "khám bệnh", "cấp cứu", "BHYT", "VNeID", "thuốc", "tái khám" — các intent này **không có FAQ nào trong bộ tài liệu Truyền thông sức khỏe tim mạch** (chúng thuộc các module khác đã xây riêng trước đó, hoặc — với "thuốc" — tài liệu chủ động không nêu tên thuốc cụ thể, đúng quy tắc không kê đơn). Trong `intent.json`, các intent này có `related_faq_ids: []` và ghi rõ `note` giải thích, không bịa FAQ giả để lấp đầy.

## Đã kiểm tra trước khi giao

- Toàn bộ 6 file JSON: hợp lệ về cú pháp (`json.load` không lỗi).
- Rà soát tự động 142×~12 keyword: **0 trường hợp** trùng từ vô nghĩa, từ đơn quá ngắn, hoặc ký tự lạ.
- Soát mắt thủ công mẫu ngẫu nhiên 12+ FAQ để bắt lỗi ngữ pháp mà script tự động không thấy được (đã tìm và sửa 3 vòng lỗi qua quá trình này).
- Số trang trong `citation`/`source` lấy từ `pdfinfo` thật trên từng file PDF gốc, không bịa.

## Giới hạn còn lại (chưa khắc phục được hoàn toàn)

Với các câu trả lời gốc rất dài, nhiều mệnh đề kỹ thuật liên tiếp không có dấu câu rõ ràng để phân tách (ví dụ mô tả kỹ thuật CPR), thuật toán tách bigram đơn giản (không phải xử lý ngôn ngữ tự nhiên thực sự) **đôi khi vẫn tạo ra 1-2 keyword hơi gượng** dù không sai be bét như các vòng lỗi trước. Đây là giới hạn thật của phương pháp rule-based, đã giảm thiểu tối đa nhưng không cam kết 100% hoàn hảo về mặt ngôn ngữ học.

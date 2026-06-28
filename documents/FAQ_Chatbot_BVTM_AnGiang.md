# BỘ FAQ CHATBOT — BỆNH VIỆN TIM MẠCH AN GIANG

> Tài liệu này tổng hợp từ 3 bộ quy trình do bệnh viện cung cấp: *Hướng dẫn khám bệnh*, *Giải đáp BHYT*, *Hướng dẫn Sổ sức khỏe điện tử*.
> Mục đích: làm bộ FAQ nền (knowledge base) cho 4 module chatbot — (1) Hướng dẫn khám bệnh, (2) Tra cứu lịch hẹn, (3) BHYT, (4) Sổ sức khỏe điện tử.
> Các câu trả lời được viết theo văn phong thân thiện, ngắn gọn, dễ hiểu cho người dân — phù hợp đưa vào system prompt hoặc cơ sở dữ liệu RAG.

⚠️ **Ghi chú cần Nghi xác nhận trước khi public:**
- Giá khám bệnh áp dụng theo Quyết định 166/QĐ-BVTM (hiệu lực từ 01/6/2026) — nên gắn ngày cập nhật để dễ rà soát khi có quyết định mới.
- Mức hưởng BHYT trái tuyến 50% áp dụng từ 01/7/2026 — đúng ngay thời điểm hiện tại, cần kiểm tra lại nếu có Nghị định cập nhật.
- Mục "Hướng dẫn cài đặt VNeID" trong tài liệu gốc ghi địa chỉ "Trung tâm Giải quyết thủ tục hành chính tỉnh Cà Mau" — đây là văn bản dùng chung, Minh đã thay bằng hướng dẫn chung "địa phương nơi cư trú", Nghi nên xác nhận lại địa điểm thực tế ở An Giang nếu cần nêu cụ thể.
- Bảng giá chi tiết 535 dịch vụ kỹ thuật (Phụ lục 2–5) nằm dạng ảnh/scan trong file gốc, FAQ chỉ đưa giá khám bệnh tổng quát (Phụ lục 1); phần dịch vụ kỹ thuật chi tiết nên để chatbot hướng dẫn liên hệ quầy/website thay vì liệt kê hết.

---

## MODULE 1: HƯỚNG DẪN KHÁM BỆNH

### 1.1 Thông tin chung

**Q: Bệnh viện làm việc giờ nào?**
A: Bệnh viện khám bệnh ngoại trú từ thứ 2 đến thứ 6, từ 7h00 đến 17h00. Riêng thứ 7 chỉ làm việc buổi sáng. Vào ngày Lễ, Tết, bệnh viện không khám ngoại trú nhưng vẫn trực cấp cứu 24/24 giờ.

**Q: Bệnh viện có bao nhiêu phòng khám?**
A: Bệnh viện có 5 phòng khám ngoại trú (Phòng khám 1A, 2A, 3A, 4A, 5A), tất cả đều khám chuyên khoa Tim mạch. Bạn sẽ được hướng dẫn đến phòng khám phù hợp khi đến bệnh viện.

**Q: Bệnh viện có những khoa/chuyên khoa nào?**
A: Bệnh viện Tim mạch An Giang có 9 khoa chính:
1. Khoa Khám bệnh — khám ngoại trú, khám BHYT/dịch vụ, khám sức khỏe
2. Khoa Lão – Nội tiết — đái tháo đường, rối loạn mỡ máu, tuyến giáp, loãng xương
3. Khoa Cấp cứu & Đơn vị Đột quỵ — đau ngực cấp, nhồi máu cơ tim, đột quỵ, cấp cứu tim mạch 24/7
4. Khoa Hồi sức tích cực & Chống độc (HSTC&CĐ) — người bệnh nặng, sau phẫu thuật tim, sốc tim
5. Khoa Tim mạch Can thiệp — chụp mạch vành, đặt stent, nong mạch vành
6. Khoa Tim mạch Lão học — tăng huyết áp, suy tim, bệnh mạch vành ở người lớn tuổi
7. Khoa Phẫu thuật – Gây mê Hồi sức — phẫu thuật tim, hồi tỉnh sau mổ
8. Khoa Xét nghiệm — xét nghiệm máu, sinh hóa, huyết học, vi sinh
9. Khoa Chẩn đoán hình ảnh — X-quang, siêu âm, CT, điện tim

**Q: Sơ đồ khu khám bệnh ra sao, tôi nên đi đường nào?**
A: Khu Khám bệnh & Cận lâm sàng nằm mặt đường Nguyễn Du, gồm: khu đăng ký khám bệnh (có máy lấy số), các phòng khám 1A–4A, phòng khám ưu tiên 1A, phòng siêu âm 6A–9A, phòng X-quang 10A, phòng chụp CT 11A và phòng chụp C.T 128, phòng đo điện tim, phòng kỹ năng lấy mẫu, quầy thu phí, nhà thuốc cấp ngoại trú/nội trú, khu chờ khám bệnh và khu chờ nhận thuốc. Khoa Cấp cứu nằm sát cổng riêng, thuận tiện cho xe cấp cứu.

### 1.2 Đăng ký khám

**Q: Tôi muốn đăng ký khám thì làm thế nào?**
A: Bạn có thể đăng ký khám online qua 2 cách:
- **Qua ứng dụng YouMed**: đăng nhập app → chọn Bệnh viện Tim mạch An Giang → chọn chuyên khoa/bác sĩ → chọn ngày giờ khám → nhập hồ sơ → xác nhận đặt khám → nhận mã QR/phiếu khám.
- **Qua Website bệnh viện**: truy cập website → chọn "Đặt lịch khám" → các bước tiếp theo tương tự qua hệ thống YouMed.

Sau khi đặt lịch, bạn nên đến bệnh viện trước 15–30 phút, ra quầy tiếp nhận YouMed để làm thủ tục.

**Q: Tôi không đặt lịch trước, có thể đến khám trực tiếp không?**
A: Được. Bạn đến bệnh viện, lấy số thứ tự tại quầy tiếp nhận (nếu có), chuẩn bị giấy tờ cần thiết rồi đăng ký khám tại quầy.

**Q: Khám bệnh BHYT cần những giấy tờ gì?**
A: Bạn cần chuẩn bị:
- Thẻ BHYT còn giá trị (hoặc thông tin BHYT tích hợp trên VNeID)
- CCCD gắn chip hoặc giấy tờ tùy thân có ảnh
- Giấy chuyển tuyến (nếu thuộc trường hợp cần chuyển tuyến)
- Giấy hẹn tái khám (nếu có)
- Hồ sơ bệnh án, kết quả xét nghiệm, phim chụp cũ (nếu có)

Nếu đã đặt lịch qua YouMed, bạn chỉ cần xuất trình mã QR/phiếu hẹn cùng giấy tờ BHYT và CCCD để làm thủ tục nhanh hơn.

**Q: Quy trình khám BHYT diễn ra như thế nào?**
A: 1) Đến bệnh viện, lấy số thứ tự → 2) Đăng ký khám tại quầy tiếp nhận → 3) Nhân viên kiểm tra thông tin BHYT → 4) Đến phòng khám theo hướng dẫn → 5) Bác sĩ khám, có thể chỉ định xét nghiệm/X-quang/siêu âm → 6) Bác sĩ đọc kết quả, kết luận và kê đơn (hoặc chỉ định nhập viện) → 7) Thanh toán phần đồng chi trả nếu có → 8) Nhận thuốc tại nhà thuốc BHYT.

### 1.3 Cấp cứu

**Q: Trường hợp cấp cứu thì đến đâu, có hoạt động 24/24 không?**
A: Có. Khoa Cấp cứu hoạt động 24/24 giờ, kể cả ngày Lễ, Tết. Khi có dấu hiệu cấp cứu (ngưng thở, tím tái, suy hô hấp, mạch khó bắt...), bệnh nhân được tiếp nhận và chuyển thẳng vào khoa Cấp cứu để xử trí ngay. Khoa Cấp cứu nằm ở cổng riêng (cổng số 1) để thuận tiện cho xe cứu thương.

**Q: Trường hợp cấp cứu thì mức hưởng BHYT thế nào?**
A: Theo quy định, người tham gia BHYT được hưởng 100% mức hưởng khi khám, chữa bệnh tại bất kỳ cơ sở khám chữa bệnh nào trong trường hợp cấp cứu, không phân biệt đúng tuyến hay trái tuyến.

### 1.4 Xét nghiệm, chẩn đoán hình ảnh

**Q: Tôi cần làm xét nghiệm thì quy trình ra sao?**
A: Bác sĩ chỉ định xét nghiệm → bạn được lấy mẫu bệnh phẩm tại phòng xét nghiệm theo hướng dẫn của điều dưỡng → mẫu được chạy trên máy xét nghiệm → kết quả được cập nhật và trả về phần khám/khoa nội trú trên hệ thống, đồng thời hiển thị trên ứng dụng của bạn/bác sĩ.

**Q: Chụp X-quang/siêu âm/CT cần chuẩn bị gì?**
A: Tùy loại chỉ định, bạn sẽ được hướng dẫn cụ thể, ví dụ: siêu âm túi mật cần nhịn ăn trước; siêu âm hệ tiết niệu/bụng tổng quát cần nhịn tiểu để bàng quang căng. Nhân viên kỹ thuật sẽ hướng dẫn cụ thể khi bạn đến phòng chụp/siêu âm. Sau khi có kết quả, bạn sẽ được trả film/kết quả kèm hướng dẫn mang về nơi khám ban đầu hoặc khoa đang điều trị.

### 1.5 Viện phí

**Q: Giá khám bệnh hiện tại là bao nhiêu?**
*(Theo Quyết định số 166/QĐ-BVTM, hiệu lực từ 01/6/2026 — đơn vị: đồng)*

| Loại khám | Giá không thuộc BHYT thanh toán | Giá dịch vụ theo yêu cầu |
|---|---|---|
| Khám bệnh ngày làm việc | 45.000 | — |
| Khám ngoài giờ theo yêu cầu | 45.000 | 105.000 |
| Khám thứ 7, chủ nhật theo yêu cầu | 45.000 | 105.000 |
| Yêu cầu bác sĩ CKII khám | 45.000 | 110.000 |
| Yêu cầu bác sĩ CKI/Thạc sĩ/Bác sĩ điều trị khám | 45.000 | 95.000 |
| Hội chẩn ca bệnh khó (chuyên gia/ca) | 200.000 | — |

Lưu ý: Nếu khám nhiều chuyên khoa trong cùng một lần đến khám, từ lần khám thứ 2 chỉ tính 30% mức giá một lần khám, và tổng chi phí khám tối đa không quá 2 lần mức giá một lần khám.

Đối với các dịch vụ kỹ thuật và xét nghiệm cụ thể (505 loại dịch vụ), vui lòng liên hệ quầy thu phí hoặc tra cứu trên website bệnh viện để biết giá chi tiết.

**Q: Thanh toán viện phí ở đâu, như thế nào?**
A: Đối với khám ngoại trú: nhân viên thu ngân duyệt đơn thuốc BHYT (nếu có), cho bạn ký bảng kê BHYT, thu phần chi phí dịch vụ/đồng chi trả (nếu có) và xuất hóa đơn. Đối với điều trị nội trú: sau khi hoàn tất điều trị, bạn ra quầy thu ngân thanh toán viện phí nội trú, nhận hóa đơn và bảng kê chi phí.

### 1.6 Khám dịch vụ

**Q: Bệnh viện có khám dịch vụ không?**
A: Có. Ngoài khám BHYT theo giờ làm việc thông thường, bệnh viện có hình thức khám dịch vụ (khám theo yêu cầu) dành cho người muốn: khám ngoài giờ hành chính, khám thứ 7/chủ nhật, hoặc chọn đích danh bác sĩ khám (bác sĩ CKII, hoặc bác sĩ CKI/Thạc sĩ/Bác sĩ điều trị).

**Q: Khám dịch vụ khác khám BHYT thông thường thế nào?**
A: Khám BHYT là khám trong giờ làm việc theo phân công thông thường của bệnh viện, được quỹ BHYT thanh toán theo mức hưởng. Khám dịch vụ (theo yêu cầu) là hình thức bạn trả thêm phần phí dịch vụ để được khám ngoài giờ, khám thứ 7/chủ nhật, hoặc chỉ định đích danh bác sĩ mong muốn khám cho mình.

**Q: Giá khám dịch vụ là bao nhiêu?**
A: Theo Quyết định số 166/QĐ-BVTM (hiệu lực từ 01/6/2026), tổng chi phí khám dịch vụ gồm phần khám cơ bản (45.000đ) cộng phần phí dịch vụ theo yêu cầu:
- Khám ngoài giờ hoặc thứ 7/chủ nhật theo yêu cầu: tổng **150.000đ** (45.000đ + 105.000đ phí dịch vụ)
- Yêu cầu bác sĩ CKII khám: tổng **155.000đ** (45.000đ + 110.000đ phí dịch vụ)
- Yêu cầu bác sĩ CKI/Thạc sĩ/Bác sĩ điều trị khám: tổng **140.000đ** (45.000đ + 95.000đ phí dịch vụ)

**Q: Làm sao để đăng ký khám dịch vụ?**
A: Bạn đăng ký khám theo cách thông thường (qua ứng dụng YouMed, website bệnh viện, hoặc trực tiếp tại quầy tiếp nhận), và cho nhân viên tiếp nhận biết bạn muốn khám dịch vụ/khám theo yêu cầu (ví dụ: chọn bác sĩ cụ thể, hoặc khám ngoài giờ/thứ 7-chủ nhật) để được sắp xếp và tính phí theo bảng giá dịch vụ.

> ⚠️ Lưu ý cho Nghi: bước "đăng ký khám dịch vụ" mình mô tả ở trên là suy luận hợp lý từ quy trình đăng ký chung (chưa có tài liệu riêng mô tả quy trình đăng ký khám dịch vụ tách biệt) — nên xác nhận lại với bệnh viện xem có bước/kênh đăng ký riêng cho khám dịch vụ không trước khi đưa vào sản phẩm chính thức.

---

## MODULE 2: TRA CỨU LỊCH HẸN KHÁM

> Module này chủ yếu dùng dữ liệu động (lịch hẹn thực tế của từng bệnh nhân), không phải FAQ tĩnh. Dưới đây là các câu hỏi hướng dẫn liên quan.

**Q: Làm sao để biết lịch hẹn khám của tôi?**
A: Nếu bạn đặt lịch qua ứng dụng YouMed, lịch hẹn sẽ hiển thị trong mục lịch sử đặt khám của ứng dụng kèm mã QR. Nếu có giấy hẹn tái khám do bác sĩ cấp, vui lòng giữ giấy hẹn này khi đến khám lại.

**Q: Tôi muốn đổi/hủy lịch hẹn thì làm sao?**
A: Bạn có thể vào ứng dụng YouMed hoặc website bệnh viện, chọn lịch hẹn đã đặt để đổi giờ/hủy. Nếu cần hỗ trợ thêm, vui lòng liên hệ tổng đài/quầy tiếp nhận của bệnh viện.

**Q: Tôi đến muộn so với giờ hẹn thì có sao không?**
A: Bạn nên đến trước giờ hẹn 15–30 phút để làm thủ tục. Nếu đến muộn, vui lòng liên hệ quầy tiếp nhận YouMed để được hỗ trợ sắp xếp lại thứ tự khám.

---

## MODULE 3: BẢO HIỂM Y TẾ (BHYT)

### 3.1 Giấy tờ, thủ tục

**Q: Khi khám BHYT cần mang giấy tờ gì?**
A: Theo quy định hiện hành (Nghị định 75/2023/NĐ-CP sửa đổi Nghị định 146/2018/NĐ-CP):
- Thẻ BHYT có ảnh **hoặc** CCCD (kể cả khi thẻ BHYT chưa có ảnh, miễn xuất trình CCCD/giấy tờ tùy thân có ảnh khác).
- Trẻ em dưới 6 tuổi: chỉ cần xuất trình thẻ BHYT; nếu chưa có thẻ, dùng bản sao giấy chứng sinh/giấy khai sinh.
- Trường hợp đang chờ cấp lại/đổi thẻ: xuất trình giấy hẹn cấp lại/đổi thẻ do cơ quan BHXH cấp kèm giấy tờ chứng minh nhân thân.
- Trường hợp chuyển tuyến: cần giấy chuyển tuyến theo mẫu quy định.
- Trường hợp cấp cứu: được khám ở bất kỳ cơ sở nào, xuất trình giấy tờ trước khi ra viện.

**Q: Tôi có thể dùng CCCD thay thẻ BHYT khi đi khám không?**
A: Được. Theo Nghị định 75/2023/NĐ-CP (có hiệu lực từ 03/12/2023), người tham gia BHYT có thể xuất trình CCCD thay cho thẻ BHYT khi khám chữa bệnh. Bệnh viện sẽ tự sao chụp giấy tờ cần thiết, bạn không phải tự sao chụp hoặc trả phí cho việc này.

**Q: Tôi có thể dùng VNeID/VssID để xuất trình BHYT không?**
A: Được. Bạn có thể xuất trình thông tin BHYT đã tích hợp trên ứng dụng VNeID hoặc VssID thay cho thẻ giấy.

### 3.2 Mức hưởng

**Q: Mức hưởng BHYT khi khám đúng tuyến là bao nhiêu?**
A: Tùy đối tượng và nơi khám, mức hưởng dao động từ 80% đến 100% chi phí trong phạm vi BHYT. Một số trường hợp được hưởng 100% gồm: khám/chữa bệnh tại cơ sở cấp ban đầu, khám/chữa bệnh nội trú tại cấp cơ bản, trường hợp cấp cứu, bệnh hiếm/bệnh hiểm nghèo theo quy định của Bộ Y tế, và một số đối tượng ưu tiên (người có công, trẻ em dưới 6 tuổi, hộ nghèo ở vùng khó khăn...).

**Q: Khám trái tuyến thì BHYT chi trả bao nhiêu?**
A: Từ ngày 01/7/2026, khám chữa bệnh ngoại trú trái tuyến tại cơ sở cấp cơ bản hoặc cấp chuyên sâu (mà trước 01/01/2025 đã được xác định là tuyến tỉnh/trung ương) được quỹ BHYT thanh toán **50%** mức hưởng. Trước thời điểm này, một số trường hợp tương ứng chỉ được hưởng 0% (trừ các bệnh/nhóm bệnh thuộc danh mục đặc biệt theo Thông tư 01/2025/TT-BYT vẫn được 100%). Khi khám cấp cứu, luôn được hưởng 100% mức hưởng bất kể tuyến.

**Q: Khám BHYT dưới bao nhiêu tiền thì không phải đóng?**
A: Từ 01/7/2026, nếu chi phí một lần khám/chữa bệnh BHYT thấp hơn 15% mức lương cơ sở (hiện mức lương cơ sở là 2.530.000 đồng/tháng), tức **dưới 379.500 đồng**, bạn được BHYT thanh toán 100%, không phải tự trả thêm.

### 3.3 Chuyển tuyến

**Q: Khi nào tôi được chuyển tuyến lên bệnh viện cấp cao hơn?**
A: Bạn được chuyển tuyến lên khi: bệnh không phù hợp với năng lực chẩn đoán/điều trị của cơ sở hiện tại, hoặc cơ sở hiện tại không đủ điều kiện điều trị do yếu tố khách quan, hoặc bệnh viện tuyến trên liền kề không có kỹ thuật phù hợp nên phải chuyển vượt cấp. Trước khi chuyển, bạn sẽ được hội chẩn và có chỉ định chuyển tuyến từ bác sĩ.

**Q: Tôi muốn tự yêu cầu chuyển tuyến mà không đủ điều kiện theo quy định thì được không?**
A: Được. Nếu bạn (hoặc người đại diện hợp pháp) vẫn muốn chuyển tuyến dù không đáp ứng điều kiện chuyên môn, bệnh viện vẫn giải quyết để bảo đảm quyền lựa chọn nơi khám của bạn. Tuy nhiên, bệnh viện sẽ thông báo trước cho bạn biết về mức hưởng BHYT sẽ thay đổi (giảm) khi khám không đúng tuyến.

**Q: Giấy chuyển tuyến có giá trị bao lâu?**
A: Giấy chuyển tuyến có giá trị sử dụng đến hết ngày 31 tháng 12 của năm cấp. Nếu đến hết ngày 31/12 mà đợt điều trị chưa kết thúc, bạn vẫn được tiếp tục sử dụng giấy chuyển tuyến đó cho đến hết đợt điều trị.

---

## MODULE 4: SỔ SỨC KHỎE ĐIỆN TỬ (TRÊN VNeID)

### 4.1 Cài đặt và đăng ký VNeID

**Q: Làm sao để cài đặt và đăng ký tài khoản VNeID?**
A: 
1. Tải ứng dụng "VNeID" từ CH Play (Android) hoặc App Store (iOS).
2. Mở ứng dụng, chọn đăng ký tài khoản: nhập số định danh cá nhân và số điện thoại.
3. Quét mã QR trên CCCD gắn chip để hệ thống tự điền thông tin (hoặc nhập tay nếu không quét được).
4. Xác thực OTP gửi về điện thoại, sau đó đặt mật khẩu để hoàn tất đăng ký.
5. Đăng nhập bằng số định danh cá nhân và mật khẩu.

**Q: Tài khoản định danh mức 1 và mức 2 khác nhau thế nào, cần đăng ký sao?**
A: 
- **Mức 1**: đăng ký ngay trên app — quét QR CCCD, chụp ảnh chân dung theo hướng dẫn, xác nhận thông tin.
- **Mức 2**: cần chuẩn bị CCCD gắn chip và các giấy tờ muốn tích hợp (thẻ BHYT, giấy phép lái xe...), sau đó đến trực tiếp cơ quan Công an tại địa phương để được phê duyệt và cấp tài khoản mức 2. Sau khi hồ sơ "Đạt", bạn sẽ nhận SMS thông báo.

Lưu ý: Để sử dụng đầy đủ tính năng Sổ sức khỏe điện tử (xem lịch sử khám, tích hợp BHYT...), bạn cần tài khoản VNeID mức độ 2.

### 4.2 Tích hợp thẻ BHYT và xem Sổ sức khỏe điện tử

**Q: Làm sao để tích hợp thẻ BHYT vào VNeID?**
A: Đăng nhập VNeID mức 2 → chọn "Ví giấy tờ" → "Tích hợp giấy tờ" → "Tạo mới yêu cầu" → chọn "Thẻ bảo hiểm y tế" → chọn đơn vị cấp thẻ (BHXH Việt Nam/BHXH Công an nhân dân) → nhập đúng số thẻ BHYT (10 hoặc 15 ký tự) → tích chọn xác nhận thông tin đúng → ấn "Gửi yêu cầu".

Lưu ý: mỗi ngày chỉ được gửi tối đa 3 yêu cầu tích hợp thẻ BHYT; nếu vượt quá sẽ phải thử lại vào ngày sau.

**Q: Làm sao để xem Sổ sức khỏe điện tử trên VNeID?**
A: Từ trang chủ tài khoản mức 2 → chọn nhóm "Hồ sơ sức khỏe" → chọn "Sổ sức khỏe điện tử" → nhập passcode xác thực. Sau khi vào, bạn có thể:
- Ấn "Cập nhật dữ liệu" để lấy thông tin mới nhất.
- Tìm theo năm để xem lịch sử khám chữa bệnh của năm đó.
- Chọn vào từng lần khám để xem chi tiết: thông tin đợt khám, chẩn đoán xác định khi ra viện, kết quả cận lâm sàng, thuốc đã điều trị/đơn đã kê, tóm tắt hồ sơ bệnh án.

### 4.3 Sử dụng khi đi khám bệnh

**Q: Tôi có thể dùng Sổ sức khỏe điện tử VNeID thay sổ khám giấy không?**
A: Được. Khi đi khám chữa bệnh, nếu đã có Sổ sức khỏe điện tử VNeID, bạn có thể xuất trình trực tiếp trên ứng dụng thay cho sổ khám giấy. Các thông tin trên VNeID (thông tin cá nhân, thẻ BHYT, lịch sử khám chữa bệnh, phiếu hẹn khám lại, giấy chuyển tuyến) có giá trị pháp lý như bản giấy.

**Q: Kết quả khám của tôi có tự động cập nhật vào Sổ sức khỏe điện tử không?**
A: Có. Sau khi khám/điều trị, thông tin được bác sĩ và nhân viên y tế ghi nhận trên hệ thống của bệnh viện, sau đó liên thông lên Cổng tiếp nhận dữ liệu giám định BHYT và hiển thị lại trên Sổ sức khỏe điện tử VNeID của bạn để dùng cho các lần khám tiếp theo.

**Q: Thông tin sức khỏe của tôi trên VNeID có được bảo mật không?**
A: Có. Thông tin sức khỏe cá nhân được bảo mật như các thông tin khác trên VNeID. Chỉ bác sĩ/nhân viên y tế trực tiếp khám chữa bệnh cho bạn mới được truy cập thông tin trong quá trình điều trị. Bộ Y tế là đơn vị kiểm soát dữ liệu Sổ sức khỏe điện tử; mọi việc chia sẻ dữ liệu phải được Bộ Y tế đồng ý. Người giám hộ/người đại diện hợp pháp có thể quản lý Sổ sức khỏe điện tử cho người phụ thuộc (trẻ em, người già, người khuyết tật...).

**Q: Nên làm gì để bảo vệ thông tin cá nhân trên Sổ sức khỏe điện tử?**
A: Bạn nên đăng xuất khỏi tài khoản VNeID trước khi đổi thiết bị hoặc cho người khác dùng chung điện thoại, để tránh lộ thông tin sức khỏe cá nhân.

---

## GHI CHÚ KỸ THUẬT CHO VIỆC TÍCH HỢP

- Bộ FAQ này phù hợp dùng làm "knowledge base" nhúng trong system prompt (RAG-style) cho 4 module chatbot.
- Khuyến nghị: với các câu hỏi liên quan đến **cấp cứu, dấu hiệu nguy hiểm** (ngưng thở, đau ngực dữ dội, đột quỵ...), lớp an toàn cứng (hardcoded safety layer) cần chặn và hướng người dùng gọi 115 **trước khi** gọi API — đúng như kiến trúc hiện tại.
- Các câu hỏi về **giá dịch vụ kỹ thuật chi tiết** (535 dịch vụ) không nên đưa hết vào FAQ tĩnh vì quá dài; nên để chatbot trả lời nhóm dịch vụ chính (khám bệnh) và hướng dẫn liên hệ quầy/website cho phần chi tiết.
- Nên gắn **ngày cập nhật quy định** (ví dụ: mức hưởng BHYT trái tuyến 50% từ 01/7/2026) để dễ kiểm tra/cập nhật định kỳ, vì các văn bản pháp luật về BHYT thường thay đổi theo thời gian.

/**
 * Extended Authentic TOPIK II Past-Exam Bank (116 additional questions · Kỳ 35 -> Kỳ 96)
 * Combined with topik-exam.js (88 questions) = 204 authentic TOPIK II questions across ALL 3 BOOKS:
 *   - Book 01 Grammar: +24 (total 72 = 6/lesson x 12)
 *   - Book 02 Vocab:   +20 (total 60 = 6/unit x 10)
 *   - Book 03 Writing: +72 (total 72 = 6/lesson x 12)
 */
window.TOPIK_EXAM_EXTRA = [
  // =========================================================================
  // BOOK 01 GRAMMAR EXTRA (+24 QUESTIONS · 2/LESSON FOR bai-01..bai-12)
  // =========================================================================
  {
    id: 'ex-g01-5', book: 'grammar', lessonId: 'bai-01',
    examRef: 'TOPIK II · Kỳ 91 · Đọc Câu 1', type: 'Câu 1–2 · Điền ngữ pháp', level: 'Cấp 3–4',
    pattern: 'Bất quy tắc ㄷ (듣다→들어서) & Ngoại lệ 받다/믿다',
    stem: '라디오에서 흘러나오는 잔잔한 음악을 (          ) 마음이 한결 편안해졌다.',
    translation: 'Vì nghe bản nhạc êm dịu phát ra từ radio nên lòng tôi nhẹ nhõm hẳn.',
    opts: ['들어서', '듣어서', '들라서', '듣아서'], ans: 0,
    whyRight: '듣다 thuộc bất quy tắc ㄷ: khi gặp nguyên âm -어 thì ㄷ đổi thành ㄹ → 들어서.',
    whyWrong: '② 듣어서 quên biến đổi ㄷ→ㄹ; ③ 들라서 nhầm với bất quy tắc 르; ④ 듣아서 sai cả ㄷ lẫn hòa âm nguyên âm.',
    studyTip: 'Nhớ 4 động từ ㄷ bất quy tắc hay thi: 듣다(nghe), 걷다(đi bộ), 묻다(hỏi), 싣다(chất hàng).'
  },
  {
    id: 'ex-g01-6', book: 'grammar', lessonId: 'bai-01',
    examRef: 'TOPIK II · Kỳ 83 · Đọc Câu 2', type: 'Câu 1–2 · Điền ngữ pháp', level: 'Cấp 3–4',
    pattern: 'Bất quy tắc 르 (다르다→달라서) vs 따르다→따라서',
    stem: '쌍둥이인데도 두 사람은 성격이 완전히 (          ) 자주 의견이 충돌한다.',
    translation: 'Dù là sinh đôi nhưng hai người tính cách hoàn toàn khác nhau nên hay bất đồng ý kiến.',
    opts: ['달라서', '다르아서', '달러서', '다라서'], ans: 0,
    whyRight: '다르다 là bất quy tắc 르: xóa ㅡ, nhân đôi ㄹ sang âm tiết trước và chọn 아 (vì nguyên âm trước là ㅏ) → 달라서.',
    whyWrong: '② 다르아서 sai hình thái; ③ 달러서 sai hòa âm (ㅏ phải đi với ㅏ); ④ 다라서 quên nhân đôi ㄹ.',
    studyTip: 'Mẹo 르 불규칙: 다(ㅏ)→달라서, 모(ㅗ)→몰라서 | 부(ㅜ)→불러서, 기(ㅣ)→길러서.'
  },
  {
    id: 'ex-g02-5', book: 'grammar', lessonId: 'bai-02',
    examRef: 'TOPIK II · Kỳ 91 · Đọc Câu 1', type: 'Câu 1–2 · Điền ngữ pháp', level: 'Cấp 3–4',
    pattern: '-(으)ㄴ 적이 있다 (Kinh nghiệm quá khứ)',
    stem: '나는 오래전에 가족들과 함께 설악산을 (          ).',
    translation: 'Rất lâu trước đây tôi đã từng leo núi Seoraksan cùng gia đình.',
    opts: ['등산한 적이 있다', '등산할 것 같다', '등산해도 된다', '등산하고 싶다'], ans: 0,
    whyRight: 'Có trạng từ quá khứ "오래전에" (lâu trước đây) diễn tả trải nghiệm đã từng có → -(으)ㄴ 적이 있다 (đề thật Kỳ 91!).',
    whyWrong: '② phỏng đoán tương lai; ③ sự cho phép; ④ mong muốn hiện tại — đều không khớp 오래전에.',
    studyTip: 'Thấy "오래전에 / 전에 / 예전에" ở Câu 1–2 → kiểm tra ngay -(으)ㄴ 적이 있다 / -아/어 본 적이 있다.'
  },
  {
    id: 'ex-g02-6', book: 'grammar', lessonId: 'bai-02',
    examRef: 'TOPIK II · Kỳ 64 · Đọc Câu 4', type: 'Câu 3–4 · Đồng nghĩa', level: 'Cấp 4–5',
    pattern: '-(으)ㄹ 리가 없다 ≈ 절대 ~지 않을 것이다',
    stem: '평소 약속 시간을 칼같이 지키는 지수 씨가 이유 없이 <u>늦을 리가 없다</u>.',
    translation: 'Jisoo vốn luôn đúng giờ như dao cắt nên không đời nào lại trễ mà không có lý do.',
    opts: ['절대 늦지 않았을 것이다', '늦을지도 모른다', '늦은 모양이다', '늦을 수밖에 없다'], ans: 0,
    whyRight: '-(으)ㄹ 리가 없다 phủ định khả năng cực mạnh ("không đời nào / tuyệt đối không thể") ≈ 절대 ~지 않을 것이다.',
    whyWrong: '② biết đâu trễ; ③ có vẻ đã trễ; ④ đành phải trễ — đều ngược hẳn nghĩa.',
    studyTip: 'Cặp phủ định tuyệt đối Câu 3–4: -(으)ㄹ 리가 없다 ↔ 절대로 ~지 않다 / 그럴 가능성이 전혀 없다.'
  },
  {
    id: 'ex-g03-5', book: 'grammar', lessonId: 'bai-03',
    examRef: 'TOPIK II · Kỳ 91 · Đọc Câu 4', type: 'Câu 3–4 · Đồng nghĩa', level: 'Cấp 5',
    pattern: '-(으)ㄴ 셈이다 ≈ -(으)ㄴ 거나 마찬가지이다',
    stem: '지난 3년 동안 영화를 겨우 한 편 봤으니 <u>거의 안 본 셈이다</u>.',
    translation: 'Trong suốt 3 năm qua chỉ xem đúng 1 bộ phim nên coi như hầu như không xem.',
    opts: ['안 본 거나 마찬가지이다', '안 본 척했다', '안 볼 수밖에 없었다', '안 보기 나름이다'], ans: 0,
    whyRight: '-(으)ㄴ/는 셈이다 (coi như là, tính ra thì cũng như) đồng nghĩa trực tiếp với -(으)ㄴ 거나 마찬가지이다 (đề thật Kỳ 91!).',
    whyWrong: '② giả vờ; ③ đành phải; ④ tùy thuộc vào.',
    studyTip: 'Thuộc cặp đồng nghĩa vàng Kỳ 91: -(으)ㄴ 셈이다 ↔ -(으)ㄴ 거나 마찬가지이다 ↔ -(으)ㄴ 것과 다름없다.'
  },
  {
    id: 'ex-g03-6', book: 'grammar', lessonId: 'bai-03',
    examRef: 'TOPIK II · Kỳ 60 · Đọc Câu 2', type: 'Câu 1–2 · Điền ngữ pháp', level: 'Cấp 4–5',
    pattern: '-고도 (Đã làm A vậy mà vẫn B)',
    stem: '분명히 회의 일정을 미리 안내받(          ) 깜빡 잊어버려 참석하지 못했다.',
    translation: 'Rõ ràng đã được thông báo trước lịch họp rồi vậy mà vẫn quên khuấy không tham dự được.',
    opts: ['고도', '더라도', '는 반면에', '기 위해서'], ans: 0,
    whyRight: '-고도 gắn sau động từ diễn tả hành động A đã xảy ra rõ ràng nhưng vế B (cùng chủ ngữ) lại đi ngược kỳ vọng.',
    whyWrong: '② -더라도 là giả định chưa xảy ra; ③ đối chiếu 2 đối tượng; ④ mục đích.',
    studyTip: 'Phân biệt: -고도 (chỉ Động từ, S1=S2) | -(으)ㄴ/는데도 (dùng cả V/A và khác chủ ngữ OK).'
  },
  {
    id: 'ex-g04-5', book: 'grammar', lessonId: 'bai-04',
    examRef: 'TOPIK II · Kỳ 52 · Đọc Câu 2', type: 'Câu 1–2 · Điền ngữ pháp', level: 'Cấp 4',
    pattern: '-길래 (Thấy S1 ≠ tôi nên tôi làm)',
    stem: '시장에 갔더니 싱싱한 딸기를 싸게 (          ) 두 상자나 사 왔다.',
    translation: 'Ra chợ thấy họ bán dâu tây tươi giá rẻ nên tôi đã mua hẳn hai hộp về.',
    opts: ['팔길래', '팔느라고', '판 탓에', '팔도록'], ans: 0,
    whyRight: '-길래 diễn tả người nói nhìn thấy tình huống bên ngoài (S1 = người bán ≠ tôi) làm căn cứ cho hành động của mình ở vế 2 (tôi mua).',
    whyWrong: '② -느라고 phải S1=S2 và hậu quả xấu; ③ 탓에 đổ lỗi tiêu cực; ④ mục đích.',
    studyTip: 'Thấy "đi ngang / ra chợ thấy A đẹp/rẻ → tôi mua" → 100% chọn -길래!'
  },
  {
    id: 'ex-g04-6', book: 'grammar', lessonId: 'bai-04',
    examRef: 'TOPIK II · Kỳ 83 · Đọc Câu 16', type: 'Câu 16–18 · Mạch văn', level: 'Cấp 4–5',
    pattern: '-(으)므로 (Bởi vì — Văn viết học thuật)',
    stem: '실내 공기가 건조하면 호흡기 질환에 걸리기 (          ) 가습기를 사용해 적정 습도를 유지하는 것이 좋다.',
    translation: 'Bởi vì không khí trong phòng khô dễ mắc bệnh hô hấp nên tốt hơn là dùng máy tạo ẩm duy trì độ ẩm thích hợp.',
    opts: ['쉬우므로', '쉽느라고', '쉽길래', '쉬운 덕분에'], ans: 0,
    whyRight: '-(으)므로 là liên kết nguyên nhân trang trọng của văn viết khoa học/thông báo (쉽다 → 쉬우므로 vì bất quy tắc ㅂ!).',
    whyWrong: '② -느라고 cấm tính từ; ③ -길래 khẩu ngữ; ④ 덕분에 mang nghĩa tích cực.',
    studyTip: 'Chú ý bất quy tắc ㅂ với -(으)므로: 쉽다→쉬우므로, 어렵다→어려우므로, 즐겁다→즐거우므로.'
  },
  {
    id: 'ex-g05-5', book: 'grammar', lessonId: 'bai-05',
    examRef: 'TOPIK II · Kỳ 47 · Đọc Câu 1', type: 'Câu 1–2 · Điền ngữ pháp', level: 'Cấp 4',
    pattern: '-기만 하면 (Hễ cứ... là...)',
    stem: '그 친구는 시험 기간만 (          ) 갑자기 방 청소를 시작하는 버릇이 있다.',
    translation: 'Người bạn đó có tật hễ cứ tới kỳ thi là bỗng dưng bắt đầu dọn phòng.',
    opts: ['되기만 하면', '되더라도', '되는 바람에', '되느라고'], ans: 0,
    whyRight: '-기만 하면 diễn tả điều kiện lặp đi lặp lại ("hễ cứ đến kỳ thi là y như rằng làm hành động B").',
    whyWrong: '② cho dù; ③ vì bất ngờ quá khứ; ④ mải làm.',
    studyTip: 'Thấy "버릇이 있다 / 항상 / 꼭" kèm điều kiện lặp lại → chọn -기만 하면.'
  },
  {
    id: 'ex-g05-6', book: 'grammar', lessonId: 'bai-05',
    examRef: 'TOPIK II · Kỳ 64 · Đọc Câu 3', type: 'Câu 3–4 · Đồng nghĩa', level: 'Cấp 4–5',
    pattern: '-(ㄴ/는)다면 (Giả định khó xảy ra)',
    stem: '만약 내가 타임머신을 타고 과거로 <u>돌아갈 수 있다면</u> 후회 없는 선택을 할 것이다.',
    translation: 'Nếu giả sử tôi có thể ngồi cỗ máy thời gian quay về quá khứ thì tôi sẽ chọn lựa không hối tiếc.',
    opts: ['돌아간다고 가정하면', '돌아간 덕분에', '돌아가는 도중에', '돌아가기 마련이므로'], ans: 0,
    whyRight: '만약 ~-(ㄴ/는)다면 biểu thị giả định phi thực tế/khó xảy ra ≈ ~다고 가정하면 (nếu giả sử rằng).',
    whyWrong: '② nhờ quay về; ③ đang quay về giữa chừng; ④ đương nhiên quay về.',
    studyTip: 'Cặp nhận diện nhanh: 만약 ... -(ㄴ/는)다면 ↔ 가정하면 (giả định).'
  },
  {
    id: 'ex-g06-5', book: 'grammar', lessonId: 'bai-06',
    examRef: 'TOPIK II · Kỳ 91 · Đọc Câu 3', type: 'Câu 3–4 · Đồng nghĩa', level: 'Cấp 4–5',
    pattern: '-고자 ≈ -기 위해서 (Mục đích trang trọng)',
    stem: '어려운 이웃을 <u>돕고자</u> 매년 겨울마다 연탄 나눔 봉사 활동에 참여하고 있다.',
    translation: 'Nhằm giúp đỡ những người hàng xóm khó khăn, mỗi mùa đông tôi đều tham gia thiện nguyện tặng than tổ ong.',
    opts: ['돕기 위해서', '돕는 대신에', '돕기 무섭게', '돕는 바람에'], ans: 0,
    whyRight: '-고자 là dạng văn viết trang trọng của mục đích, đồng nghĩa trực tiếp với -기 위해서 (đề thật Kỳ 91!).',
    whyWrong: '② thay vì giúp; ③ vừa giúp xong liền; ④ vì bất ngờ giúp.',
    studyTip: 'Cặp mục đích hay ra Câu 3–4 & Câu 54: -고자 ↔ -기 위해서 ↔ -(으)려고.'
  },
  {
    id: 'ex-g06-6', book: 'grammar', lessonId: 'bai-06',
    examRef: 'TOPIK II · Kỳ 52 · Đọc Câu 2', type: 'Câu 1–2 · Điền ngữ pháp', level: 'Cấp 4',
    pattern: '-아/어지다 (Tính từ) vs -게 되다 (Động từ)',
    stem: '교통망이 확충되면서 지방 도시로의 이동이 예전보다 훨씬 (          ).',
    translation: 'Nhờ mạng lưới giao thông mở rộng mà việc di chuyển tới các đô thị địa phương trở nên thuận tiện hơn xưa nhiều.',
    opts: ['편리해졌다', '편리하게 되었다', '편리하곤 했다', '편리할 뻔했다'], ans: 0,
    whyRight: '편리하다 là TÍNH TỪ → diễn tả sự thay đổi trạng thái chuẩn tự nhiên nhất dùng -아/어지다 (편리해졌다).',
    whyWrong: '② -게 되다 dùng cho ĐỘNG TỪ (không ưu tiên gắn tính từ khi đã có -아/어지다); ③ thói quen; ④ suýt nữa.',
    studyTip: 'Phân rạch ròi: Tính từ biến đổi → -아/어지다 (따뜻해지다, 편리해지다) | Động từ biến đổi → -게 되다 (살게 되다, 알게 되다).'
  },
  {
    id: 'ex-g07-5', book: 'grammar', lessonId: 'bai-07',
    examRef: 'TOPIK II · Kỳ 91 · Đọc Câu 2', type: 'Câu 1–2 · Điền ngữ pháp', level: 'Cấp 3–4',
    pattern: '-(으)ㄴ 지 vs -고 나서 (Thời gian sau hành động)',
    stem: '새집으로 (          ) 오래된 가구를 모두 처분하고 새로 샀다.',
    translation: 'Sau khi chuyển sang nhà mới, tôi đã thanh lý hết đồ cũ và mua mới.',
    opts: ['이사하고 나서', '이사한 지', '이사하거든', '이사하려면'], ans: 0,
    whyRight: '-고 나서 diễn tả hoàn tất hành động 1 (chuyển nhà) rồi mới làm hành động 2 (mua đồ mới).',
    whyWrong: '② -(으)ㄴ 지 bắt buộc có khoảng thời gian phía sau (vd: 이사한 지 3년이 되었다); ③ điều kiện+mệnh lệnh; ④ mục đích.',
    studyTip: 'Bẫy TOPIK II: Thấy -(으)ㄴ 지 mà phía sau KHÔNG có con số thời gian (며칠, 3년...) → loại ngay!'
  },
  {
    id: 'ex-g07-6', book: 'grammar', lessonId: 'bai-07',
    examRef: 'TOPIK II · Kỳ 64 · Đọc Câu 3', type: 'Câu 3–4 · Đồng nghĩa', level: 'Cấp 4–5',
    pattern: '-자마자 ≈ -기 무섭게 (Ngay lập tức)',
    stem: '퇴근 종이 울리자마자 직원들이 일제히 사무실을 빠져나갔다. (Tìm cụm thay thế <u>울리자마자</u>)',
    translation: 'Chuông tan làm vừa reo lên là nhân viên đồng loạt rời văn phòng.',
    opts: ['울리기 무섭게', '울리는 도중에', '울린 채로', '울릴 뻔해서'], ans: 0,
    whyRight: '-기 무섭게 / -기가 무섭게 là dạng nâng cao (Cấp 5) đồng nghĩa với -자마자 ("ngay tức khắc sau khi...").',
    whyWrong: '② đang reo giữa chừng; ③ giữ trạng thái; ④ suýt nữa reo.',
    studyTip: 'Cặp tức thì Cấp 4→5: -자마자 ↔ -기 무섭게 ↔ -기가 무섭게.'
  },
  {
    id: 'ex-g08-5', book: 'grammar', lessonId: 'bai-08',
    examRef: 'TOPIK II · Kỳ 47 · Đọc Câu 2', type: 'Câu 1–2 · Điền ngữ pháp', level: 'Cấp 4',
    pattern: 'Trích dẫn câu hỏi -(으/느)냐고 묻다',
    stem: '면접관이 나에게 우리 회사에 지원한 동기가 (          ) 물었다.',
    translation: 'Người phỏng vấn hỏi tôi rằng động cơ ứng tuyển vào công ty chúng tôi là gì.',
    opts: ['무엇이냐고', '무엇이라고', '무엇이자고', '무엇이래요'], ans: 0,
    whyRight: 'Câu gốc là câu hỏi danh từ ("동기가 무엇입니까?") → trích dẫn câu hỏi với Danh từ là -(이)냐고 (무엇이냐고 물었다).',
    whyWrong: '② trích dẫn trần thuật/mệnh lệnh; ③ rủ rê; ④ rút gọn mệnh lệnh.',
    studyTip: 'Trích dẫn câu hỏi trước 물었다/궁금해했다: V(-느냐고/-냐고) · A(-(으)냐고/-냐고) · N(-(이)냐고).'
  },
  {
    id: 'ex-g08-6', book: 'grammar', lessonId: 'bai-08',
    examRef: 'TOPIK II · Kỳ 60 · Đọc Câu 4', type: 'Câu 3–4 · Đồng nghĩa', level: 'Cấp 4',
    pattern: 'Trích dẫn rút gọn -대요 vs -래요',
    stem: '안내 방송에서 열차가 10분 정도 <u>연착된대요</u>.',
    translation: 'Loa thông báo nói rằng tàu sẽ đến trễ khoảng 10 phút đấy.',
    opts: ['연착된다고 해요', '연착되라고 해요', '연착되자고 해요', '연착되냐고 해요'], ans: 0,
    whyRight: '-ㄴ대요 là dạng rút gọn của câu trần thuật -ㄴ다고 해요 (truyền đạt lại thông tin nghe được).',
    whyWrong: '② mệnh lệnh (-래요); ③ rủ rê (-재요); ④ câu hỏi (-냬요).',
    studyTip: 'Luôn kiểm tra 1 nguyên âm duy nhất: 대(다고) · 래(라고) · 재(자고) · 냬(냐고).'
  },
  {
    id: 'ex-g09-5', book: 'grammar', lessonId: 'bai-09',
    examRef: 'TOPIK II · Kỳ 52 · Đọc Câu 2', type: 'Câu 1–2 · Điền ngữ pháp', level: 'Cấp 4',
    pattern: 'Sai khiến trực tiếp (입히다 / 신기다 / 재우다)',
    stem: '바깥 날씨가 쌀쌀해서 외출하기 전에 아이에게 두꺼운 외투를 (          ).',
    translation: 'Vì trời ngoài se lạnh nên trước khi ra ngoài tôi đã mặc áo khoác dày cho con.',
    opts: ['입혔다', '입었다', '입어졌다', '입고 있었다'], ans: 0,
    whyRight: 'Hành động người lớn trực tiếp mặc áo cho đứa trẻ ("아이에게 외투를") → dùng sai khiến 입히다 (입혔다).',
    whyWrong: '② tự mình mặc; ③ sai hình thái; ④ đang mặc.',
    studyTip: 'Nhóm sai khiến chăm sóc trẻ hay thi: 먹이다 (cho ăn), 입히다 (mặc cho), 신기다 (đi giày cho), 재우다 (ru ngủ).'
  },
  {
    id: 'ex-g09-6', book: 'grammar', lessonId: 'bai-09',
    examRef: 'TOPIK II · Kỳ 83 · Đọc Câu 1', type: 'Câu 1–2 · Điền ngữ pháp', level: 'Cấp 4–5',
    pattern: 'Bị động cảm giác (보이다 / 들리다)',
    stem: '안개가 걷히고 나니 멀리 있는 한라산 정상이 선명하게 (          ).',
    translation: 'Sau khi sương mù tan đi, đỉnh núi Hallasan ở phía xa hiện ra rõ nét trước mắt.',
    opts: ['보였다', '보았다', '보여졌다', '보게 했다'], ans: 0,
    whyRight: 'Chủ ngữ là "정상이" (đỉnh núi — vật tự đập vào mắt) → dùng bị động 보이다 (보였다).',
    whyWrong: '② 보았다 là chủ động (đòi tân ngữ 정상을); ③ 보여졌다 là lỗi BỊ ĐỘNG KÉP (이중 피동)!; ④ sai khiến.',
    studyTip: 'Không bao giờ viết 보여지다 / 들려지다 — bản thân 보이다 / 들리다 đã là bị động rồi!'
  },
  {
    id: 'ex-g10-5', book: 'grammar', lessonId: 'bai-10',
    examRef: 'TOPIK II · Kỳ 60 · Đọc Câu 3', type: 'Câu 3–4 · Đồng nghĩa', level: 'Cấp 4–5',
    pattern: '-기 나름이다 (Tùy thuộc vào cách làm)',
    stem: '같은 도구라도 어떻게 <u>사용하기 나름이다</u>.',
    translation: 'Dù cùng một công cụ nhưng kết quả tùy thuộc vào cách sử dụng nó.',
    opts: ['사용하느냐에 따라 다르다', '사용할 수밖에 없다', '사용하는 척한다', '사용할 뻔했다'], ans: 0,
    whyRight: '-기 나름이다 (tùy vào việc...) đồng nghĩa trực tiếp với -느냐에 따라 다르다 (khác nhau tùy thuộc vào...).',
    whyWrong: '② đành phải dùng; ③ giả vờ dùng; ④ suýt nữa dùng.',
    studyTip: 'Cặp đồng nghĩa tủ Cấp 5: -기 나름이다 ↔ -느냐에 따라 달라진다.'
  },
  {
    id: 'ex-g10-6', book: 'grammar', lessonId: 'bai-10',
    examRef: 'TOPIK II · Kỳ 83 · Đọc Câu 2', type: 'Câu 1–2 · Điền ngữ pháp', level: 'Cấp 4',
    pattern: '-(으)ㄴ/는 척하다 (Giả vờ)',
    stem: '지하철에서 아는 사람을 만났지만 너무 피곤해서 못 본 (          ) 지나쳤다.',
    translation: 'Gặp người quen trên tàu điện nhưng mệt quá nên tôi giả vờ không thấy rồi đi lướt qua.',
    opts: ['척하고', '편이고', '셈이고', '정도로'], ans: 0,
    whyRight: '못 본 척하다 (giả vờ như không nhìn thấy) khớp hoàn toàn với hành động "지나쳤다" (đi lướt qua).',
    whyWrong: '② thuộc diện; ③ coi như là; ④ đến mức.',
    studyTip: 'Chia định ngữ trước 척하다: Quá khứ -(으)ㄴ 척 (못 본 척), Hiện tại V -는 척 (자는 척), Tính từ -(으)ㄴ 척 (아픈 척).'
  },
  {
    id: 'ex-g11-5', book: 'grammar', lessonId: 'bai-11',
    examRef: 'TOPIK II · Kỳ 64 · Đọc Câu 2', type: 'Câu 1–2 · Điền ngữ pháp', level: 'Cấp 4–5',
    pattern: '-다니 (Ngạc nhiên / Không tin nổi)',
    stem: '평소 건강하던 친구가 갑자기 수술을 받게 (          ) 정말 믿기지 않는다.',
    translation: 'Thật không thể tin nổi việc người bạn vốn khỏe mạnh bỗng dưng phải phẫu thuật.',
    opts: ['되었다니', '되거든요', '되더라도', '되느라고'], ans: 0,
    whyRight: '-(ㄴ/는)다니 diễn tả sự ngạc nhiên, sốc hoặc khó tin trước sự thật vừa nghe thấy (thường đi với 믿기지 않는다, 놀랍다).',
    whyWrong: '② giải thích lý do; ③ nhượng bộ; ④ nguyên nhân.',
    studyTip: 'Thấy cuối câu "믿기지 않는다 / 정말 놀랍다 / 벌써..." → kiểm tra ngay -(ㄴ/는)다니!'
  },
  {
    id: 'ex-g11-6', book: 'grammar', lessonId: 'bai-11',
    examRef: 'TOPIK II · Kỳ 47 · Đọc Câu 1', type: 'Câu 1–2 · Điền ngữ pháp', level: 'Cấp 4',
    pattern: '-았/었던 (Quá khứ đã chấm dứt hẳn)',
    stem: '지난달에 출장으로 잠깐 (          ) 부산에 이번 휴가 때 다시 가고 싶다.',
    translation: 'Kỳ nghỉ này tôi muốn quay lại Busan nơi tháng trước tôi từng ghé công tác ngắn ngày.',
    opts: ['다녀왔던', '다녀올', '다녀오는', '다녀오던'], ans: 0,
    whyRight: 'Chuyến công tác tháng trước đã kết thúc hoàn toàn 1 lần (잠깐 = ngắn, 1 lần) → dùng quá khứ hoàn tất -았/었던 (다녀왔던).',
    whyWrong: '② tương lai; ③ hiện tại; ④ -던 thiên về thói quen lặp lại hoặc việc dang dở chưa xong.',
    studyTip: 'So sánh vàng: 어릴 때 자주 가던 곳 (hồi nhỏ hay đi nhiều lần) ≠ 작년에 한 번 갔었던/갔던 곳 (năm ngoái đi 1 lần đã xong).'
  },
  {
    id: 'ex-g12-5', book: 'grammar', lessonId: 'bai-12',
    examRef: 'TOPIK II · Kỳ 83 · Viết Câu 52', type: 'Câu 51–52 · Văn viết', level: 'Cấp 4–5',
    pattern: 'Văn viết: ~는 데 도움이 되다 / 기여하다',
    stem: '규칙적인 독서 습관은 어휘력을 넓히는 데 큰 도움이 (          ).',
    translation: 'Thói quen đọc sách điều độ giúp ích rất lớn trong việc mở rộng vốn từ vựng.',
    opts: ['된다', '됩니다', '돼요', '될걸요'], ans: 0,
    whyRight: 'Câu 52, 53, 54 dùng văn viết học thuật 평서형: 되다 → 된다.',
    whyWrong: '② dùng cho Câu 51; ③④ văn nói cấm tuyệt đối ở Câu 52–54.',
    studyTip: 'Cụm Cấp 5–6 thay cho 도움이 된다: 기여한다 (đóng góp), 이바지한다 (cống hiến), 역할을 한다 (đóng vai trò).'
  },
  {
    id: 'ex-g12-6', book: 'grammar', lessonId: 'bai-12',
    examRef: 'TOPIK II · Kỳ 91 · Đọc Câu 18', type: 'Câu 16–18 · Mạch văn', level: 'Cấp 5–6',
    pattern: 'Văn viết liên kết: 따라서 / 더 나아가',
    stem: '외국어 학습은 의사소통 능력을 높여 준다. (          ) 다른 나라의 문화와 가치관을 폭넓게 이해하는 계기가 되기도 한다.',
    translation: 'Học ngoại ngữ nâng cao năng lực giao tiếp. Xa hơn nữa, nó còn trở thành cơ hội hiểu sâu rộng văn hóa và giá trị quan nước khác.',
    opts: ['더 나아가', '이에 반해', '그럼에도', '왜냐하면'], ans: 0,
    whyRight: 'Câu 2 mở rộng lợi ích từ tầng kỹ năng giao tiếp lên tầng văn hóa cao hơn → dùng "더 나아가" (xa hơn nữa / nâng tầm thêm).',
    whyWrong: '② ngược lại; ③ bất chấp vậy; ④ bởi vì.',
    studyTip: 'Đặt "더 나아가" ở câu 3 trong thân bài Câu 54 giúp lập luận chuyển từ lợi ích cá nhân sang lợi ích xã hội cực kỳ thuyết phục!'
  },

  // =========================================================================
  // BOOK 02 VOCAB EXTRA (+20 QUESTIONS · 2/UNIT FOR vocab-01..vocab-10)
  // =========================================================================
  {
    id: 'ex-v01-5', book: 'vocab', lessonId: 'vocab-01',
    examRef: 'TOPIK II · Kỳ 64 · Đọc Câu 2', type: 'Câu 1–2 · Từ vựng & Collocation', level: 'Cấp 4',
    pattern: '꼼꼼하다 (Tỉ mỉ) ↔ 덜렁거리다 (Hậu đậu)',
    stem: '지민 씨는 성격이 매우 (          ) 작은 실수 하나도 놓치지 않고 꼼꼼히 확인한다.',
    translation: 'Jimin tính cách rất tỉ mỉ nên không bỏ sót dù chỉ một lỗi nhỏ và kiểm tra rất kỹ.',
    opts: ['세심해서', '성급해서', '소심해서', '우울해서'], ans: 0,
    whyRight: '세심하다 (tỉ mỉ, chu đáo cẩn thận) đồng nghĩa với 꼼꼼하다, khớp hành động không bỏ sót lỗi nhỏ.',
    whyWrong: '② vội vàng hấp tấp; ③ nhút nhát rụt rè; ④ u sầu trầm cảm.',
    studyTip: 'Bộ tính từ tính cách hay thi: 세심하다/꼼꼼하다 (tỉ mỉ) · 원만하다 (hòa đồng) · 성실하다 (chăm chỉ).'
  },
  {
    id: 'ex-v01-6', book: 'vocab', lessonId: 'vocab-01',
    examRef: 'TOPIK II · Kỳ 91 · Đọc Câu 3', type: 'Câu 3–4 · Đồng nghĩa', level: 'Cấp 4',
    pattern: '안도하다 ≈ 한시름 놓다 (Nhẹ nhõm)',
    stem: '긴급 수술이 무사히 끝났다는 의사의 말을 듣고 가족들은 그제야 <u>안도했다</u>.',
    translation: 'Nghe bác sĩ báo ca phẫu thuật khẩn cấp thành công, gia đình lúc đó mới thở phào nhẹ nhõm.',
    opts: ['마음을 놓았다', '당황했다', '후회했다', '실망했다'], ans: 0,
    whyRight: '안도하다 (cảm thấy yên tâm nhẹ nhõm) đồng nghĩa trực tiếp với 마음을 놓다 / 안심하다.',
    whyWrong: '② bối rối; ③ hối hận; ④ thất vọng.',
    studyTip: 'Nhớ cụm cảm xúc: 안도하다 = 안심하다 = 마음을 놓다 (nhẹ nhõm yên tâm).'
  },
  {
    id: 'ex-v02-5', book: 'vocab', lessonId: 'vocab-02',
    examRef: 'TOPIK II · Kỳ 78 · Đọc Câu 1', type: 'Câu 1–2 · Từ vựng & Collocation', level: 'Cấp 4',
    pattern: '중고 거래 (Giao dịch đồ cũ) · 실용적 (Thực dụng)',
    stem: '고물가 시대에 필요한 물건을 저렴하게 구하려는 소비자가 늘면서 (          ) 거래 시장이 급성장했다.',
    translation: 'Trong thời buổi vật giá cao, khi người tiêu dùng tìm mua đồ giá rẻ tăng lên, thị trường giao dịch đồ cũ đã tăng trưởng nhanh.',
    opts: ['중고', '과다', '무단', '허위'], ans: 0,
    whyRight: '중고 거래 (mua bán đồ cũ/secondhand) là chủ đề kinh tế – sinh hoạt rất nóng trong TOPIK II (Kỳ 78!).',
    whyWrong: '② quá mức; ③ trái phép; ④ sai lệch/giả mạo.',
    studyTip: 'Từ khóa sinh hoạt thời sự: 고물가 (vật giá cao) · 중고 거래 (đồ cũ) · 가성비 (tỷ lệ giá/chất lượng).'
  },
  {
    id: 'ex-v02-6', book: 'vocab', lessonId: 'vocab-02',
    examRef: 'TOPIK II · Kỳ 52 · Đọc Câu 3', type: 'Câu 3–4 · Đồng nghĩa', level: 'Cấp 4',
    pattern: '자제하다 ≈ 삼가다 (Kiềm chế/Hạn chế)',
    stem: '건강을 위해 늦은 밤에는 기름진 야식 섭취를 <u>자제하는</u> 것이 좋다.',
    translation: 'Vì sức khỏe, nên hạn chế ăn đồ ăn đêm nhiều dầu mỡ vào tối muộn.',
    opts: ['줄이고 삼가는', '적극 권장하는', '계속 유지하는', '미리 주문하는'], ans: 0,
    whyRight: '자제하다 (tự tiết chế, hạn chế) đồng nghĩa với 삼가다 / 줄이다.',
    whyWrong: '② tích cực khuyến khích; ③ duy trì liên tục; ④ đặt trước.',
    studyTip: 'Dùng 자제하다 / 삼가다 cực chuẩn cho cả Đọc Câu 3–4 lẫn Viết Câu 51–54!'
  },
  {
    id: 'ex-v03-5', book: 'vocab', lessonId: 'vocab-03',
    examRef: 'TOPIK II · Kỳ 91 · Đọc Câu 2', type: 'Câu 1–2 · Từ vựng & Collocation', level: 'Cấp 4–5',
    pattern: '이직하다 (Chuyển việc) · 경력을 쌓다',
    stem: '최근 젊은 직장인들 사이에서는 평생직장보다 더 나은 조건을 찾아 (          ) 경향이 뚜렷하다.',
    translation: 'Gần đây trong giới nhân viên trẻ, xu hướng tìm điều kiện tốt hơn để nhảy việc thay vì gắn bó 1 công ty suốt đời rất rõ nét.',
    opts: ['이직하는', '입학하는', '퇴원하는', '귀국하는'], ans: 0,
    whyRight: '이직하다 (chuyển việc / nhảy việc) là từ khóa trọng tâm của đề thi thật Kỳ 91!',
    whyWrong: '② nhập học; ③ xuất viện; ④ về nước.',
    studyTip: 'Phân biệt bộ 3 công sở: 취업하다 (xin việc mới) · 이직하다 (nhảy việc) · 퇴직하다 (nghỉ hưu/nghỉ việc).'
  },
  {
    id: 'ex-v03-6', book: 'vocab', lessonId: 'vocab-03',
    examRef: 'TOPIK II · Kỳ 83 · Đọc Câu 16', type: 'Câu 16–18 · Mạch văn', level: 'Cấp 5',
    pattern: '창의력 (Tính sáng tạo) · 주입식 교육 (Giáo dục nhồi nhét)',
    stem: '단순히 정답만 외우는 주입식 교육에서 벗어나 학생 스스로 질문하고 탐구하는 (          ) 교육이 필요하다.',
    translation: 'Cần thoát khỏi giáo dục nhồi nhét chỉ thuộc đáp án để hướng tới giáo dục sáng tạo nơi học sinh tự đặt câu hỏi và khám phá.',
    opts: ['창의적인', '획일적인', '형식적인', '단편적인'], ans: 0,
    whyRight: 'Đối lập với 주입식 (nhồi nhét) là 창의적 (sáng tạo) — chủ đề trực tiếp của Đề Kỳ 83!',
    whyWrong: '② rập khuôn đồng nhất; ③ hình thức; ④ phiến diện.',
    studyTip: 'Cặp từ giáo dục Câu 54: 주입식 교육 (nhồi nhét) ↔ 창의적·자기주도적 교육 (sáng tạo, tự chủ).'
  },
  {
    id: 'ex-v04-5', book: 'vocab', lessonId: 'vocab-04',
    examRef: 'TOPIK II · Kỳ 76 · Đọc Câu 2', type: 'Câu 1–2 · Từ vựng & Collocation', level: 'Cấp 4–5',
    pattern: '인건비를 절감하다 (Cắt giảm chi phí nhân công)',
    stem: '무인 주문기 도입은 매장 운영 효율을 높이고 (          ) 절감하는 데 크게 기여했다.',
    translation: 'Áp dụng máy gọi món tự động đã góp phần nâng cao hiệu quả vận hành và cắt giảm chi phí nhân công.',
    opts: ['인건비를', '물가 상승을', '소득 격차를', '실업률을'], ans: 0,
    whyRight: '인건비를 절감하다 (tiết kiệm/cắt giảm chi phí nhân công) là cụm chuyên dụng cho chủ đề tự động hóa & 무인 매장 (Kỳ 76).',
    whyWrong: '② tăng vật giá; ③ khoảng cách thu nhập; ④ tỷ lệ thất nghiệp.',
    studyTip: 'Động từ đi với chi phí: 비용을 절감하다 / 줄이다 (cắt giảm chi phí) ↔ 비용이 증가하다.'
  },
  {
    id: 'ex-v04-6', book: 'vocab', lessonId: 'vocab-04',
    examRef: 'TOPIK II · Kỳ 64 · Đọc Câu 4', type: 'Câu 3–4 · Đồng nghĩa', level: 'Cấp 5',
    pattern: '보편화되다 ≈ 일반화되다 (Trở nên phổ biến rộng rãi)',
    stem: '간편 결제 서비스가 <u>보편화되면서</u> 현금을 들고 다니는 사람이 크게 줄었다.',
    translation: 'Cùng với sự phổ cập rộng rãi của dịch vụ thanh toán tiện lợi, số người mang tiền mặt giảm mạnh.',
    opts: ['널리 일반화되면서', '점차 사라지면서', '엄격히 제한되면서', '갑자기 중단되면서'], ans: 0,
    whyRight: '보편화되다 (phổ biến hóa rộng khắp) đồng nghĩa với 널리 일반화되다 / 대중화되다.',
    whyWrong: '② dần biến mất; ③ bị hạn chế nghiêm ngặt; ④ bị gián đoạn.',
    studyTip: 'Cặp nâng điểm Câu 53–54: 보편화되다 = 대중화되다 = 일반화되다 (trở nên phổ biến đại trà).'
  },
  {
    id: 'ex-v05-5', book: 'vocab', lessonId: 'vocab-05',
    examRef: 'TOPIK II · Kỳ 77 · Đọc Câu 17', type: 'Câu 16–18 · Mạch văn', level: 'Cấp 4–5',
    pattern: '만성 피로 / 정신 건강 (Sức khỏe tinh thần)',
    stem: '육체적인 질병뿐만 아니라 우울감이나 번아웃 같은 (          ) 건강 문제에 대한 사회적 관심도 높아지고 있다.',
    translation: 'Không chỉ bệnh thể chất mà sự quan tâm xã hội tới vấn đề sức khỏe tinh thần như trầm cảm hay kiệt sức cũng đang tăng.',
    opts: ['정신', '재정', '환경', '교통'], ans: 0,
    whyRight: 'Đối xứng với "육체적" (thể chất) và gắn với 우울감 (trầm cảm), 번아웃 (kiệt sức) → 정신 건강 (sức khỏe tinh thần).',
    whyWrong: '② tài chính; ③ môi trường; ④ giao thông.',
    studyTip: 'Cặp đối xứng y tế Câu 54: 육체적 건강 (thể chất) ↔ 정신적 건강 (tinh thần).'
  },
  {
    id: 'ex-v05-6', book: 'vocab', lessonId: 'vocab-05',
    examRef: 'TOPIK II · Kỳ 96 · Đọc Câu 1', type: 'Câu 1–2 · Từ vựng & Collocation', level: 'Cấp 4–5',
    pattern: '집중력이 저하되다 (Suy giảm tập trung)',
    stem: '수면 부족과 스마트폰 과의존이 겹치면 뇌의 피로가 쌓여 (          ) 크게 저하된다.',
    translation: 'Khi thiếu ngủ và lệ thuộc smartphone chồng chất, não mệt mỏi tích tụ khiến khả năng tập trung suy giảm mạnh.',
    opts: ['집중력이', '오염도가', '실업률이', '물가가'], ans: 0,
    whyRight: '집중력이 저하되다 / 떨어지다 (suy giảm sự tập trung) — từ khóa trực tiếp của Đề Kỳ 96!',
    whyWrong: '② mức ô nhiễm; ③ tỷ lệ thất nghiệp; ④ vật giá.',
    studyTip: 'Cặp động từ với 능력/집중력: 향상되다/높아지다 (nâng cao) ↔ 저하되다/떨어지다 (suy giảm).'
  },
  {
    id: 'ex-v06-5', book: 'vocab', lessonId: 'vocab-06',
    examRef: 'TOPIK II · Kỳ 74 · Đọc Câu 2', type: 'Câu 1–2 · Từ vựng & Collocation', level: 'Cấp 4–5',
    pattern: '녹지 공간 (Không gian xanh) · 열섬 현상',
    stem: '도심 속에 공원과 같은 (          ) 공간을 늘리면 여름철 기온을 낮추고 시민들에게 휴식처를 제공할 수 있다.',
    translation: 'Tăng không gian xanh như công viên giữa lòng đô thị giúp giảm nhiệt mùa hè và tạo nơi nghỉ ngơi cho cư dân.',
    opts: ['녹지', '상업', '주차', '저장'], ans: 0,
    whyRight: '녹지 공간 (không gian cây xanh) là chủ đề Đề Kỳ 74 gắn liền với công viên đô thị và giảm nhiệt.',
    whyWrong: '② thương mại; ③ bãi đỗ xe; ④ kho lưu trữ.',
    studyTip: 'Gốc Hán: 녹(綠 = xanh lá) + 지(地 = đất) = 녹지 공간 (không gian xanh đô thị).'
  },
  {
    id: 'ex-v06-6', book: 'vocab', lessonId: 'vocab-06',
    examRef: 'TOPIK II · Kỳ 83 · Đọc Câu 3', type: 'Câu 3–4 · Đồng nghĩa', level: 'Cấp 5',
    pattern: '고갈되다 ≈ 바닥나다 (Cạn kiệt)',
    stem: '화석 연료가 머지않아 <u>고갈될</u> 것이라는 우려가 커지면서 재생 에너지 개발이 시급해졌다.',
    translation: 'Khi lo ngại nhiên liệu hóa thạch sắp cạn kiệt gia tăng, việc phát triển năng lượng tái tạo trở nên cấp bách.',
    opts: ['모두 소진되어 바닥날', '풍부하게 늘어날', '새롭게 발견될', '안전하게 보존될'], ans: 0,
    whyRight: '고갈되다 (khô cạn, cạn kiệt tài nguyên) đồng nghĩa với 모두 소진되어 바닥나다.',
    whyWrong: '② tăng dồi dào; ③ được phát hiện mới; ④ được bảo tồn an toàn.',
    studyTip: 'Nhớ cụm: 자원이 고갈되다 (tài nguyên cạn kiệt) → 순환 경제 (kinh tế tuần hoàn) & 재활용 (tái chế).'
  },
  {
    id: 'ex-v07-5', book: 'vocab', lessonId: 'vocab-07',
    examRef: 'TOPIK II · Kỳ 80 · Đọc Câu 16', type: 'Câu 16–18 · Mạch văn', level: 'Cấp 4–5',
    pattern: '공존하다 (Cùng chung sống hài hòa)',
    stem: '다양한 국적과 배경을 가진 사람들이 서로의 문화를 존중하며 조화롭게 (          ) 사회를 만들어야 한다.',
    translation: 'Cần xây dựng một xã hội nơi những người có quốc tịch và xuất thân đa dạng tôn trọng văn hóa của nhau và cùng chung sống hài hòa.',
    opts: ['공존하는', '고립되는', '대립하는', '배척하는'], ans: 0,
    whyRight: '공존하다 (cùng tồn tại / chung sống hòa hợp) là từ khóa chuẩn cho chủ đề xã hội đa văn hóa (Kỳ 80!).',
    whyWrong: '② bị cô lập; ③ đối đầu; ④ bài xích tẩy chay.',
    studyTip: 'Gốc Hán: 공(共 = cùng) + 존(存 = tồn tại) = 공존하다 (cùng chung sống).'
  },
  {
    id: 'ex-v07-6', book: 'vocab', lessonId: 'vocab-07',
    examRef: 'TOPIK II · Kỳ 48 · Đọc Câu 2', type: 'Câu 1–2 · Từ vựng & Collocation', level: 'Cấp 4–5',
    pattern: '정체성 (Bản sắc) · 고유한 가치',
    stem: '전통문화를 지키고 발전시키는 일은 한 민족의 역사적 (          ) 유지하는 데 매우 중요하다.',
    translation: 'Gìn giữ và phát triển văn hóa truyền thống rất quan trọng để duy trì bản sắc lịch sử của một dân tộc.',
    opts: ['정체성을', '익명성을', '효율성을', '편리성을'], ans: 0,
    whyRight: '정체성 (bản sắc, căn tính) đi liền với văn hóa truyền thống và lịch sử dân tộc (Kỳ 48 & 59!).',
    whyWrong: '② tính ẩn danh (SNS); ③ tính hiệu suất; ④ tính tiện lợi.',
    studyTip: 'Phân biệt bộ hậu tố -성(性): 정체성 (bản sắc) · 익명성 (ẩn danh) · 다양성 (đa dạng) · 효율성 (hiệu suất).'
  },
  {
    id: 'ex-v08-5', book: 'vocab', lessonId: 'vocab-08',
    examRef: 'TOPIK II · Kỳ 58 · Đọc Câu 1', type: 'Câu 1–2 · Từ vựng & Collocation', level: 'Cấp 4–5',
    pattern: '익명성 (Tính ẩn danh trên mạng)',
    stem: '인터넷 공간의 (          ) 악용해 타인에게 상처를 주는 악성 댓글 문제가 심각해지고 있다.',
    translation: 'Vấn đề bình luận ác ý gây tổn thương người khác bằng cách lợi dụng tính ẩn danh trên mạng ngày càng nghiêm trọng.',
    opts: ['익명성을', '투명성을', '공정성을', '정확성을'], ans: 0,
    whyRight: '익명성 (tính ẩn danh) là nguyên nhân gốc dẫn đến 악성 댓글 (bình luận ác ý — Kỳ 52 & 58!).',
    whyWrong: '② tính minh bạch; ③ tính công bằng; ④ tính chính xác.',
    studyTip: 'Cụm IT hay ra Câu 54: 익명성을 악용하다 (lợi dụng ẩn danh) · 악성 댓글 (bình luận ác ý).'
  },
  {
    id: 'ex-v08-6', book: 'vocab', lessonId: 'vocab-08',
    examRef: 'TOPIK II · Kỳ 76 · Đọc Câu 17', type: 'Câu 16–18 · Mạch văn', level: 'Cấp 5',
    pattern: '자동화 / 대체하다 (Thay thế)',
    stem: '인공지능과 로봇 기술의 발달로 단순하고 반복적인 업무는 점차 기계가 인간을 (          ) 추세이다.',
    translation: 'Nhờ sự phát triển của AI và robot, máy móc đang có xu hướng dần thay thế con người trong các công việc đơn giản lặp lại.',
    opts: ['대체하는', '격려하는', '상담하는', '초대하는'], ans: 0,
    whyRight: '기계가 인간을 대체하다 (máy móc thay thế con người) là cụm tủ trong bài đọc & viết về AI (Kỳ 76!).',
    whyWrong: '② khích lệ; ③ tư vấn; ④ mời gọi.',
    studyTip: 'Gốc Hán: 대(代 = thay) + 체(替 = thế) = 대체하다 (thay thế).'
  },
  {
    id: 'ex-v09-5', book: 'vocab', lessonId: 'vocab-09',
    examRef: 'TOPIK II · Kỳ 67 · Đọc Câu 2', type: 'Câu 1–2 · Từ vựng & Collocation', level: 'Cấp 4–5',
    pattern: '인구 집중 (Tập trung dân số) · 균형 발전',
    stem: '대도시로 일자리와 인구가 과도하게 몰리는 (          ) 현상을 해소하려면 지방 균형 발전이 시급하다.',
    translation: 'Để giải tỏa hiện tượng tập trung dân số quá mức về đô thị lớn, phát triển cân bằng địa phương là điều cấp bách.',
    opts: ['집중', '분산', '감소', '이동'], ans: 0,
    whyRight: '인구 집중 현상 (hiện tượng tập trung dân số) khớp với "과도하게 몰리는" (đổ dồn quá mức — Kỳ 67!).',
    whyWrong: '② phân tán (trái nghĩa!); ③ suy giảm; ④ di chuyển chung.',
    studyTip: 'Cặp đô thị học: 집중 (tập trung) ↔ 분산 (phân tán) | 지방 균형 발전 (phát triển cân bằng vùng miền).'
  },
  {
    id: 'ex-v09-6', book: 'vocab', lessonId: 'vocab-09',
    examRef: 'TOPIK II · Kỳ 85 · Đọc Câu 18', type: 'Câu 16–18 · Mạch văn', level: 'Cấp 5',
    pattern: '세대 갈등 (Mâu thuẫn thế hệ) · 소통',
    stem: '가치관과 생활 방식의 차이로 발생하는 (          ) 갈등을 줄이려면 서로의 입장을 이해하려는 대화가 필요하다.',
    translation: 'Để giảm mâu thuẫn thế hệ phát sinh từ khác biệt giá trị quan và lối sống, cần đối thoại nhằm thấu hiểu lập trường của nhau.',
    opts: ['세대', '물가', '기후', '예산'], ans: 0,
    whyRight: '세대 갈등 (mâu thuẫn thế hệ) gắn trực tiếp với khác biệt lối sống/giá trị quan (Đề Kỳ 85!).',
    whyWrong: '② vật giá; ③ khí hậu; ④ ngân sách.',
    studyTip: 'Cụm thời sự hay ra Câu 54: 세대 갈등 (mâu thuẫn thế hệ) · 갈등을 해소하다 (hóa giải mâu thuẫn).'
  },
  {
    id: 'ex-v10-5', book: 'vocab', lessonId: 'vocab-10',
    examRef: 'TOPIK II · Kỳ 47 · Đọc Câu 4', type: 'Câu 3–4 · Đồng nghĩa', level: 'Cấp 4–5',
    pattern: 'Thành ngữ: 입이 무겁다 (Kín miệng) ↔ 입이 가볍다',
    stem: '수진 씨는 워낙 <u>입이 무거워서</u> 남의 비밀을 절대 다른 사람에게 말하지 않는다.',
    translation: 'Sujin vốn rất kín miệng nên tuyệt đối không bao giờ tiết lộ bí mật của người khác.',
    opts: ['비밀을 잘 지켜서', '말을 너무 빨리 해서', '목소리가 매우 커서', '음식을 잘 안 먹어서'], ans: 0,
    whyRight: '입이 무겁다 (nghĩa đen: miệng nặng) = kín miệng, biết giữ bí mật (비밀을 잘 지키다).',
    whyWrong: '② nói nhanh; ③ giọng to; ④ ít ăn (bẫy nghĩa đen!).',
    studyTip: 'Cặp trái nghĩa thành ngữ: 입이 무겁다 (kín miệng) ↔ 입이 가볍다 (nhẹ mồm, hay buôn chuyện).'
  },
  {
    id: 'ex-v10-6', book: 'vocab', lessonId: 'vocab-10',
    examRef: 'TOPIK II · Kỳ 83 · Đọc Câu 2', type: 'Câu 1–2 · Từ vựng & Collocation', level: 'Cấp 4–5',
    pattern: 'Phó từ: 결코 ~지 않다 (Tuyệt đối không)',
    stem: '진정한 신뢰는 하루아침에 (          ) 쉽게 얻어지는 것이 아니라 오랜 시간의 노력이 필요하다.',
    translation: 'Niềm tin đích thực tuyệt đối không dễ có được trong một sớm một chiều mà cần nỗ lực thời gian dài.',
    opts: ['결코', '마치', '과연', '다행히'], ans: 0,
    whyRight: 'Phó từ "결코" (tuyệt đối không) luôn bắt cặp cố định với phủ định ở cuối câu ("얻어지는 것이 아니라").',
    whyWrong: '② 마치 (như thể); ③ 과연 (quả nhiên); ④ 다행히 (may mắn thay).',
    studyTip: 'Thấy phủ định "-지 않다 / 아니다" ở cuối câu cần phó từ nhấn mạnh → chọn ngay 결코 / 절대로!'
  },

  // =========================================================================
  // BOOK 03 WRITING DIAGNOSTICS (+72 QUESTIONS · 6/LESSON FOR writing-01..12)
  // =========================================================================

  // --- WRITING 01: CÂU 51 NỀN TẢNG & 5 DẠNG CÔNG VỤ ---
  {
    id: 'ex-w01-1', book: 'writing', lessonId: 'writing-01',
    examRef: 'TOPIK II · Kỳ 52 · Viết Câu 51', type: 'Câu 51–52 · Thực dụng & Văn viết', level: 'Cấp 3–4',
    pattern: 'Luật dấu chấm hỏi (   )? ở Câu 51',
    stem: '수강 신청을 취소하면 수강료를 전액 환불받을 수 (          )?',
    translation: 'Nếu hủy đăng ký khóa học thì có thể được hoàn lại toàn bộ học phí không ạ?',
    opts: ['있습니까', '있습니다', '있어요', '있는가'], ans: 0,
    whyRight: 'Câu 51 kết thúc bằng dấu hỏi chấm (?) → BẮT BUỘC dùng đuôi nghi vấn trang trọng -습니까 (있습니까?).',
    whyWrong: '② câu trần thuật sai dấu (?); ③ văn nói; ④ văn viết Câu 54 (không dùng ở Câu 51).',
    studyTip: 'Thấy (   )? ở Câu 51 → phản xạ 0.5 giây viết đuôi -습니까 / -ㅂ니까!'
  },
  {
    id: 'ex-w01-2', book: 'writing', lessonId: 'writing-01',
    examRef: 'TOPIK II · Kỳ 60 · Viết Câu 51', type: 'Câu 51–52 · Thực dụng & Văn viết', level: 'Cấp 3–4',
    pattern: 'Luật ô trống KHÔNG có dấu câu (giữa câu)',
    stem: '행사 당일에 궁금한 사항이 (          ) 안내 데스크로 문의해 주시기 바랍니다.',
    translation: 'Vào ngày tổ chức sự kiện nếu có điều thắc mắc xin vui lòng hỏi tại quầy hướng dẫn.',
    opts: ['있으시면', '있습니다', '있습니까', '있다'], ans: 0,
    whyRight: 'Sau ngoặc KHÔNG có dấu chấm hay dấu hỏi → đây là giữa câu, phải viết đuôi nối điều kiện -(으)시면!',
    whyWrong: '②③④ đều là đuôi kết thúc câu → đặt giữa câu là SAI ngữ pháp nặng!',
    studyTip: 'Luật vàng trang 15 sách gốc: Không có dấu cuối ngoặc → CẤM viết -습니다/-습니까!'
  },
  {
    id: 'ex-w01-3', book: 'writing', lessonId: 'writing-01',
    examRef: 'TOPIK II · Kỳ 47 · Viết Câu 51', type: 'Câu 51–52 · Thực dụng & Văn viết', level: 'Cấp 3–4',
    pattern: 'Cấm đoán lịch sự: 삼가 주시기 바랍니다',
    stem: '다른 관람객에게 방해가 되지 않도록 전시장 안에서는 사진 촬영을 (          ).',
    translation: 'Để không làm phiền khách tham quan khác, xin vui lòng hạn chế chụp ảnh trong phòng triển lãm.',
    opts: ['삼가 주시기 바랍니다', '촬영하시기 바랍니다', '할 수 있습니다', '삼가야 한다'], ans: 0,
    whyRight: 'Ngữ cảnh ngăn làm phiền (방해가 되지 않도록) → cấm đoán lịch sự chuẩn Câu 51 là "삼가 주시기 바랍니다" (hoặc 하지 마시기 바랍니다).',
    whyWrong: '② ngược nghĩa (khuyên chụp ảnh); ③ cho phép chụp; ④ sai văn phong (-다 của Câu 52).',
    studyTip: 'Cụm cấm đoán điểm tối đa Câu 51: N을/를 삼가 주시기 바랍니다 · V-지 마시기 바랍니다.'
  },
  {
    id: 'ex-w01-4', book: 'writing', lessonId: 'writing-01',
    examRef: 'TOPIK II · Kỳ 64 · Viết Câu 51', type: 'Câu 51–52 · Thực dụng & Văn viết', level: 'Cấp 3–4',
    pattern: 'Xin lượng thứ: 양해 부탁드립니다',
    stem: '시설 보수 공사로 인해 이용에 불편을 드려 죄송합니다. 주민 여러분의 많은 (          ).',
    translation: 'Xin lỗi vì sửa chữa cơ sở gây bất tiện khi sử dụng. Mong nhận được nhiều sự thông cảm của cư dân.',
    opts: ['양해 부탁드립니다', '참여 부탁드립니다', '축하드립니다', '추천합니다'], ans: 0,
    whyRight: 'Sau câu "불편을 드려 죄송합니다" trong thông báo sửa chữa luôn đi kèm cụm vàng "양해 부탁드립니다 / 양해해 주시기 바랍니다".',
    whyWrong: '② mời tham gia (cho sự kiện vui); ③ chúc mừng; ④ giới thiệu.',
    studyTip: 'Học thuộc cặp dính liền: 불편을 드려 죄송합니다 + 많은 양해 부탁드립니다.'
  },
  {
    id: 'ex-w01-5', book: 'writing', lessonId: 'writing-01',
    examRef: 'TOPIK II · Kỳ 83 · Viết Câu 51', type: 'Câu 51–52 · Thực dụng & Văn viết', level: 'Cấp 4',
    pattern: 'Thay đổi & Hoãn: 변경되었습니다 / 연기되었습니다',
    stem: '갑작스러운 폭우로 인해 이번 주 토요일에 예정되었던 야외 행사가 다음 주로 (          ).',
    translation: 'Do mưa lớn đột ngột nên sự kiện ngoài trời dự kiến thứ Bảy tuần này đã được hoãn sang tuần sau.',
    opts: ['연기되었습니다', '연기했습니다', '연기한다', '개최되었습니다'], ans: 0,
    whyRight: 'Chủ ngữ là "행사가" (sự kiện — vật vô tri) + chuyển sang tuần sau ("다음 주로") → bị động 연기되었습니다 (được hoãn).',
    whyWrong: '② chủ động thiếu tân ngữ; ③ văn viết -다 sai văn phong 51; ④ 개최 (được tổ chức — sai nghĩa vì bị hoãn).',
    studyTip: 'Kiểm tra chủ ngữ ở Câu 51: 행사가/일정이 + 변경되었습니다 (đổi) · 연기되었습니다 (hoãn) · 취소되었습니다 (hủy).'
  },
  {
    id: 'ex-w01-6', book: 'writing', lessonId: 'writing-01',
    examRef: 'TOPIK II · Kỳ 91 · Viết Câu 51', type: 'Câu 51–52 · Thực dụng & Văn viết', level: 'Cấp 3–4',
    pattern: 'Thông báo tuyển dụng/mở đăng ký',
    stem: '한국어 말하기 대회에 관심 있는 외국인 유학생이라면 누구나 무료로 (          ).',
    translation: 'Nếu là du học sinh nước ngoài quan tâm cuộc thi nói tiếng Hàn thì bất kỳ ai cũng có thể đăng ký miễn phí.',
    opts: ['신청할 수 있습니다', '신청할 수 있다', '신청할 수 있어요', '신청하십니까'], ans: 0,
    whyRight: 'Có "누구나 무료로" (bất kỳ ai miễn phí) + dấu chấm cuối câu (.) → "신청할 수 있습니다 / 참가할 수 있습니다".',
    whyWrong: '② văn viết -다; ③ văn nói -어요; ④ câu hỏi sai dấu chấm.',
    studyTip: 'Gặp "누구나" ở Câu 51 → 90% điền "참여할 수 있습니다 / 신청할 수 있습니다 / 이용할 수 있습니다".'
  },

  // --- WRITING 02: CÂU 51 5 DẠNG GIAO TIẾP ỨNG XỬ ---
  {
    id: 'ex-w02-1', book: 'writing', lessonId: 'writing-02',
    examRef: 'TOPIK II · Kỳ 52 · Viết Câu 51', type: 'Câu 51–52 · Thực dụng & Văn viết', level: 'Cấp 4',
    pattern: 'Nhờ vả lịch sự: V-아/어 주시면 감사하겠습니다',
    stem: '바쁘시겠지만 작성한 추천서 초안을 한 번만 (          ).',
    translation: 'Dù thầy bận rộn nhưng nếu thầy xem qua giúp em bản nháp thư giới thiệu một lần thì em vô cùng cảm ơn.',
    opts: ['확인해 주시면 감사하겠습니다', '확인해야 한다', '확인해 주세요', '확인할까요'], ans: 0,
    whyRight: 'Email nhờ vả giáo sư/đồng nghiệp trang trọng nhất chuẩn Câu 51 là "V-아/어 주시면 감사하겠습니다".',
    whyWrong: '② văn viết ra lệnh; ③ thân mật -세요; ④ khẩu ngữ.',
    studyTip: 'Câu nhờ vả "vạn năng" Câu 51: 확인해 주시면 감사하겠습니다 · 답변해 주시면 감사하겠습니다.'
  },
  {
    id: 'ex-w02-2', book: 'writing', lessonId: 'writing-02',
    examRef: 'TOPIK II · Kỳ 60 · Viết Câu 51', type: 'Câu 51–52 · Thực dụng & Văn viết', level: 'Cấp 4',
    pattern: 'Từ chối khéo giữa câu (-고 싶지만)',
    stem: '저도 이번 동창회에 꼭 (          ) 그날 피치 못할 가족 행사가 있어서 참석하기 어렵습니다.',
    translation: 'Tôi cũng rất muốn tham dự buổi họp lớp lần này nhưng hôm đó có việc gia đình bất khả kháng nên khó đi được.',
    opts: ['참석하고 싶지만', '참석하고 싶습니다', '참석했기 때문에', '참석해야 한다'], ans: 0,
    whyRight: 'Không có dấu chấm sau ngoặc + vế sau nói "khó tham dự" → cần đuôi nối tương phản bày tỏ thiện chí "참석하고 싶지만 / 가고 싶지만".',
    whyWrong: '② đuôi kết câu đặt giữa câu sai; ③ vì đã tham dự (sai logic); ④ văn viết.',
    studyTip: 'Khuôn từ chối khéo: 꼭 가고 싶지만 / 참석하고 싶지만 + lý do + 어렵게 되었습니다.'
  },
  {
    id: 'ex-w02-3', book: 'writing', lessonId: 'writing-02',
    examRef: 'TOPIK II · Kỳ 47 · Viết Câu 51', type: 'Câu 51–52 · Thực dụng & Văn viết', level: 'Cấp 3–4',
    pattern: 'Xin lỗi đột xuất: -게 되어 죄송합니다',
    stem: '갑작스러운 건강 문제로 내일 예정된 면담을 (          ).',
    translation: 'Vì vấn đề sức khỏe đột xuất nên tôi thành thật xin lỗi vì đành phải hủy buổi gặp dự kiến ngày mai.',
    opts: ['취소하게 되어 죄송합니다', '취소해서 감사합니다', '취소하고 축하드립니다', '취소할 것이다'], ans: 0,
    whyRight: '-게 되어 죄송합니다 thể hiện sự áy náy vì hoàn cảnh bất khả kháng phải hủy hẹn rất lịch sự và tự nhiên.',
    whyWrong: '② cảm ơn vì hủy (sai nghĩa); ③ chúc mừng; ④ văn viết.',
    studyTip: 'Cụm xin lỗi chuẩn email: 약속을 취소하게 되어 / 늦게 되어 정말 죄송합니다.'
  },
  {
    id: 'ex-w02-4', book: 'writing', lessonId: 'writing-02',
    examRef: 'TOPIK II · Kỳ 64 · Viết Câu 51', type: 'Câu 51–52 · Thực dụng & Văn viết', level: 'Cấp 4',
    pattern: 'Kiến nghị cải thiện: V-아/어 주시면 좋겠습니다',
    stem: '도서관 휴게실에 의자가 부족해서 불편합니다. 학생들을 위해 의자를 몇 개 더 (          ).',
    translation: 'Phòng nghỉ thư viện thiếu ghế nên bất tiện. Nếu đặt thêm vài chiếc ghế cho sinh viên thì tốt quá ạ.',
    opts: ['놓아 주시면 좋겠습니다', '놓아 주셨습니까', '놓으면 안 됩니다', '놓아야 한다'], ans: 0,
    whyRight: 'Hòm thư góp ý/kiến nghị (건의함) dùng "V-아/어 주시면 좋겠습니다 / 설치해 주시기 바랍니다" mềm mại và đúng văn phong.',
    whyWrong: '② câu hỏi sai dấu; ③ cấm đoán ngược nghĩa; ④ văn viết Câu 54.',
    studyTip: 'Cụm kiến nghị chuẩn: 설치해 주시면 좋겠습니다 · 교체해 주시면 좋겠습니다 · 연장해 주시면 좋겠습니다.'
  },
  {
    id: 'ex-w02-5', book: 'writing', lessonId: 'writing-02',
    examRef: 'TOPIK II · Kỳ 83 · Viết Câu 51', type: 'Câu 51–52 · Thực dụng & Văn viết', level: 'Cấp 3–4',
    pattern: 'Lời mời & Chúc mừng (초대합니다 / 축하드립니다)',
    stem: '그동안 열심히 준비한 졸업 전시회를 엽니다. 바쁘시겠지만 꼭 오셔서 자리를 빛내 (          ).',
    translation: 'Chúng tôi tổ chức triển lãm tốt nghiệp đã chuẩn bị công phu. Dù bận mong quý vị đến chung vui.',
    opts: ['주시면 감사하겠습니다', '주셔서 죄송합니다', '주지 마시기 바랍니다', '줄 것이다'], ans: 0,
    whyRight: 'Mở lời mời trang trọng: "오셔서 자리를 빛내 주시면 감사하겠습니다 / 주시기 바랍니다".',
    whyWrong: '② xin lỗi (sai ngữ cảnh); ③ cấm đến; ④ văn viết.',
    studyTip: 'Chú ý động từ đã in sẵn trước ngoặc ("빛내"): chỉ điền phần nối "주시면 감사하겠습니다" tránh lặp từ!'
  },
  {
    id: 'ex-w02-6', book: 'writing', lessonId: 'writing-02',
    examRef: 'TOPIK II · Kỳ 91 · Viết Câu 51', type: 'Câu 51–52 · Thực dụng & Văn viết', level: 'Cấp 4',
    pattern: 'Bẫy KHÔNG lặp từ in sẵn trước ngoặc',
    stem: '교환을 신청할 때 배송비는 제가 부담해야 (          )?',
    translation: 'Khi đăng ký đổi hàng thì tôi có phải chịu phí vận chuyển không ạ?',
    opts: ['합니까', '부담해야 합니까', '합니다', '하는가'], ans: 0,
    whyRight: 'Đề đã in sẵn "부담해야" ngay trước ngoặc + cuối câu có dấu (?) → CHỈ viết "합니까" (viết thừa "부담해야 합니까" sẽ bị lặp từ trừ điểm!).',
    whyWrong: '② lặp từ 부담해야; ③ câu trần thuật sai dấu ?; ④ văn viết.',
    studyTip: 'Trước khi đặt bút viết Câu 51, luôn đọc 2 từ sát mép trái và 2 từ sát mép phải của ngoặc ( )!'
  },

  // --- WRITING 03: CÂU 52 NỀN TẢNG & 4 MÔ HÌNH ĐẦU ---
  {
    id: 'ex-w03-1', book: 'writing', lessonId: 'writing-03',
    examRef: 'TOPIK II · Kỳ 52 · Viết Câu 52', type: 'Câu 51–52 · Thực dụng & Văn viết', level: 'Cấp 4',
    pattern: 'Đuôi văn viết Câu 52 cho Tính từ & 있다/없다',
    stem: 'Đáp án nào chia ĐÚNG đuôi văn viết hiện tại cho Câu 52?',
    opts: ['사람들은 저마다 다른 성격을 가지고 있다.', '사람들은 저마다 다른 성격을 가지고 있는다.', '사람들은 저마다 다른 성격을 가지고 있습니다.', '사람들은 저마다 다른 성격을 가지고 있어요.'], ans: 0,
    whyRight: '있다/없다 và Tính từ ở văn viết hiện tại GIỮ NGUYÊN -다 (있다, 크다, 많다), tuyệt đối KHÔNG thêm -는다!',
    whyWrong: '② 있는다 là lỗi sai hình thái cực phổ biến; ③ -습니다 dùng cho Câu 51; ④ văn nói.',
    studyTip: 'Khắc cốt ghi tâm: V(-는다/ㄴ다) · A & 있다/없다(-다)!'
  },
  {
    id: 'ex-w03-2', book: 'writing', lessonId: 'writing-03',
    examRef: 'TOPIK II · Kỳ 60 · Viết Câu 52', type: 'Câu 51–52 · Thực dụng & Văn viết', level: 'Cấp 4',
    pattern: 'Khóa đuôi 왜냐하면 ~ -기 때문이다',
    stem: '식사 직후에 바로 눕는 습관은 건강에 좋지 않다. 왜냐하면 위산이 역류하여 소화를 (          ).',
    translation: 'Thói quen nằm ngay sau khi ăn không tốt cho sức khỏe. Bởi vì axit dạ dày trào ngược cản trở tiêu hóa.',
    opts: ['방해하기 때문이다', '방해할 수 있다', '방해해야 한다', '방해하기 바랍니다'], ans: 0,
    whyRight: 'Đầu câu có từ khóa "왜냐하면" (bởi vì) → cuối câu BẮT BUỘC chốt bằng "-기 때문이다"!',
    whyWrong: '②③ thiếu -기 때문이다 nên gãy cặp với 왜냐하면; ④ văn phong Câu 51.',
    studyTip: 'Thấy "왜냐하면" ở Câu 52 → 100% chốt đuôi "-기 때문이다"!'
  },
  {
    id: 'ex-w03-3', book: 'writing', lessonId: 'writing-03',
    examRef: 'TOPIK II · Kỳ 47 · Viết Câu 52', type: 'Câu 51–52 · Thực dụng & Văn viết', level: 'Cấp 4',
    pattern: 'Mô hình Chuyển ngoặt (화제-전환-마무리)',
    stem: '커피에 들어 있는 카페인은 적당히 마시면 피로를 푸는 데 도움이 된다. 그러나 지나치게 많이 마시면 오히려 수면을 (          ).',
    translation: 'Caffeine trong cà phê uống vừa phải giúp giảm mệt. Tuy nhiên uống quá nhiều lại gây cản trở giấc ngủ.',
    opts: ['방해할 수 있다', '도울 수 있다', '향상시킬 수 있다', '방해하십시오'], ans: 0,
    whyRight: 'Sau "그러나 지나치게 ~ 오히려" (tuy nhiên quá mức trái lại...) phải đảo nghĩa từ "도움이 된다" thành nghĩa tiêu cực "방해할 수 있다 / 해칠 수 있다".',
    whyWrong: '②③ cùng chiều tích cực (sai logic 그러나); ④ mệnh lệnh Câu 51.',
    studyTip: 'Gặp cặp "적당히 (vừa phải) → (+) | 그러나 지나치게 (quá mức) → (−)" rất hay thi ở Câu 52!'
  },
  {
    id: 'ex-w03-4', book: 'writing', lessonId: 'writing-03',
    examRef: 'TOPIK II · Kỳ 64 · Viết Câu 52', type: 'Câu 51–52 · Thực dụng & Văn viết', level: 'Cấp 4',
    pattern: 'Lược bỏ ㄹ ở đuôi văn viết -ㄴ다 (만든다, 안다)',
    stem: '꿀벌은 꽃가루를 옮겨 식물이 열매를 맺도록 돕고 생태계를 건강하게 (          ).',
    translation: 'Ong mật thụ phấn giúp cây kết trái và làm cho hệ sinh thái trở nên khỏe mạnh.',
    opts: ['만든다', '만들는다', '만들다', '만듭니다'], ans: 0,
    whyRight: '만들다 là động từ có patchim ㄹ: khi gặp -ㄴ다 thì ㄹ rụng bắt buộc → 만든다!',
    whyWrong: '② 만들는다 quên bỏ ㄹ; ③ 만들다 là nguyên thể chưa chia; ④ -ㅂ니다 dùng cho Câu 51.',
    studyTip: 'Nhớ 4 động từ ㄹ hay gặp ở Câu 52–54: 만들다→만든다 · 알다→안다 · 살다→산다 · 열다→연다.'
  },
  {
    id: 'ex-w03-5', book: 'writing', lessonId: 'writing-03',
    examRef: 'TOPIK II · Kỳ 83 · Viết Câu 52', type: 'Câu 51–52 · Thực dụng & Văn viết', level: 'Cấp 4–5',
    pattern: 'Mô hình Ví dụ (화제-예시-마무리)',
    stem: '색깔은 사람의 심리에 큰 영향을 미친다. 예를 들어 파란색은 마음을 진정시키는 효과가 있고, 빨간색은 식욕을 돋우는 효과가 있다. 이처럼 색깔을 잘 활용하면 (          ).',
    translation: 'Màu sắc ảnh hưởng lớn đến tâm lý con người. Ví dụ xanh lam giúp dịu tâm trí, đỏ kích thích vị giác. Như vậy nếu vận dụng tốt màu sắc...',
    opts: ['일상생활에서 큰 도움을 얻을 수 있다', '색깔의 종류를 줄여야 한다', '빨간색을 피하는 것이 좋다', '심리에 아무 영향이 없다'], ans: 0,
    whyRight: 'Câu cuối bắt đầu bằng "이처럼" (như vậy) có nhiệm vụ tổng kết lại ích lợi của cả xanh và đỏ → "đem lại hiệu quả/lợi ích lớn trong đời sống".',
    whyWrong: '②③ chỉ phiến diện hoặc vô lý; ④ trái ngược hẳn câu chủ đề 1.',
    studyTip: 'Câu cuối bắt đầu bằng "이처럼 / 이와 같이" luôn tóm lược lại câu chủ đề đầu đoạn!'
  },
  {
    id: 'ex-w03-6', book: 'writing', lessonId: 'writing-03',
    examRef: 'TOPIK II · Kỳ 91 · Viết Câu 52', type: 'Câu 51–52 · Thực dụng & Văn viết', level: 'Cấp 4',
    pattern: 'Chốt lời khuyên học thuật sau 따라서 + -(으)려면',
    stem: '따라서 눈의 피로를 줄이려면 화면을 50분 본 뒤에 10분 정도는 반드시 (          ).',
    translation: 'Do đó để giảm mỏi mắt, sau khi nhìn màn hình 50 phút nhất định nên nghỉ ngơi khoảng 10 phút.',
    opts: ['휴식을 취해야 한다', '휴식을 취합시다', '휴식을 취해 주세요', '휴식을 취했기 때문이다'], ans: 0,
    whyRight: 'Đầu câu có "따라서 ~-(으)려면" (do đó để...) → chốt bằng nghĩa vụ/lời khuyên văn viết "-아야/어야 한다" hoặc "-는 것이 좋다".',
    whyWrong: '② thỉnh dụ văn nói; ③ mệnh lệnh Câu 51; ④ nêu nguyên nhân sai cấu trúc -(으)려면.',
    studyTip: 'Công thức khóa đuôi Câu 52: "~(으)려면 + ~아야/어야 한다 / ~는 것이 좋다".'
  },

  // --- WRITING 04: CÂU 52 3 MÔ HÌNH NÂNG CAO ---
  {
    id: 'ex-w04-1', book: 'writing', lessonId: 'writing-04',
    examRef: 'TOPIK II · Kỳ 52 · Viết Câu 52', type: 'Câu 51–52 · Thực dụng & Văn viết', level: 'Cấp 4–5',
    pattern: 'Mô hình Trích dẫn tục ngữ (~다는 뜻이다)',
    stem: '‘티끌 모아 태산’이라는 속담이 있다. 이는 아무리 작은 것이라도 꾸준히 모으면 나중에 큰 결과를 (          ).',
    translation: 'Có câu tục ngữ "Góp gió thành bão". Điều này có nghĩa là dù nhỏ bé đến đâu nếu tích góp đều đặn thì sau này sẽ tạo thành quả lớn.',
    opts: ['이룰 수 있다는 뜻이다', '이룰 수 없다', '이루어야 합니까', '이루고 싶다'], ans: 0,
    whyRight: 'Sau tục ngữ có chủ ngữ "이는" (điều này là...) → giải nghĩa bằng cấu trúc "V-(ㄴ/는)다는 뜻이다 / 의미한다".',
    whyWrong: '② ngược nghĩa tục ngữ; ③ câu hỏi; ④ mong muốn cá nhân.',
    studyTip: 'Gặp "\'~\'라는 속담/말이 있다. 이는 ..." ở Câu 52 → nhớ ngay đuôi "~다는 뜻이다 / ~다는 의미이다".'
  },
  {
    id: 'ex-w04-2', book: 'writing', lessonId: 'writing-04',
    examRef: 'TOPIK II · Kỳ 60 · Viết Câu 52', type: 'Câu 51–52 · Thực dụng & Văn viết', level: 'Cấp 4–5',
    pattern: 'Mô hình Ưu–Nhược điểm (장점 ↔ 단점)',
    stem: '재택근무는 출퇴근 시간을 아낄 수 있다는 장점이 있다. 반면에 동료들과의 소통이 줄어들어 소속감이 약해질 수 있다는 (          ).',
    translation: 'Làm việc tại nhà có ưu điểm tiết kiệm thời gian đi lại. Ngược lại cũng có nhược điểm là giảm giao tiếp đồng nghiệp khiến cảm giác gắn kết yếu đi.',
    opts: ['단점도 있다', '장점도 있다', '이유 때문이다', '효과가 크다'], ans: 0,
    whyRight: 'Đối xứng 100% với câu 1 ("~다는 장점이 있다") sau liên từ "반면에" → điền "단점도 있다 / 문제점도 있다"!',
    whyWrong: '② lặp 장점이 있다 sai chiều 반면에; ③④ sai logic tương phản.',
    studyTip: 'Kỹ thuật Soi gương Câu 52: thấy "~다는 장점이 있다. 반면에 ..." → 95% chốt bằng "단점도 있다"!'
  },
  {
    id: 'ex-w04-3', book: 'writing', lessonId: 'writing-04',
    examRef: 'TOPIK II · Kỳ 64 · Viết Câu 52', type: 'Câu 51–52 · Thực dụng & Văn viết', level: 'Cấp 4–5',
    pattern: 'Mô hình So sánh đối xứng 2 đối tượng',
    stem: '더운 지역에 사는 여우는 열을 잘 내보내기 위해 귀가 크다. 반면에 추운 북극에 사는 여우는 체온을 유지하기 위해 귀가 (          ).',
    translation: 'Cáo sống ở vùng nóng có tai to để tỏa nhiệt tốt. Ngược lại cáo sống ở Bắc Cực lạnh giá có tai nhỏ để giữ thân nhiệt.',
    opts: ['작다', '크다', '작는다', '작습니다'], ans: 0,
    whyRight: 'Đối xứng trực tiếp với "귀가 크다" (tai to) sau "반면에" → trái nghĩa là "작다" (tính từ văn viết giữ nguyên -다!).',
    whyWrong: '② không đảo nghĩa; ③ 작는다 sai hình thái (tính từ không gắn -는다); ④ -습니다 của Câu 51.',
    studyTip: 'Câu 52 dạng khoa học tự nhiên (động thực vật) luôn kiểm tra cặp trái nghĩa: 크다↔작다, 길다↔짧다, 넓다↔좁다!'
  },
  {
    id: 'ex-w04-4', book: 'writing', lessonId: 'writing-04',
    examRef: 'TOPIK II · Kỳ 83 · Viết Câu 52', type: 'Câu 51–52 · Thực dụng & Văn viết', level: 'Cấp 4–5',
    pattern: 'Trích dẫn nghiên cứu (연구 결과에 따르면)',
    stem: '최근 심리학 연구 결과에 따르면 감사의 말을 자주 표현하는 사람일수록 행복지수가 더 (          ).',
    translation: 'Theo kết quả nghiên cứu tâm lý gần đây, người càng hay nói lời cảm ơn thì chỉ số hạnh phúc càng cao.',
    opts: ['높다고 한다', '높으라고 한다', '높자고 한다', '높냐고 한다'], ans: 0,
    whyRight: 'Dẫn lời/kết quả nghiên cứu ("~에 따르면") dùng trích dẫn trần thuật "-(ㄴ/는)다고 한다" (tính từ 높다 → 높다고 한다).',
    whyWrong: '② mệnh lệnh; ③ rủ rê; ④ câu hỏi.',
    studyTip: 'Cụm dẫn nghiên cứu Câu 52: "연구 결과에 따르면 ~다고 한다 / ~는 것으로 나타났다".'
  },
  {
    id: 'ex-w04-5', book: 'writing', lessonId: 'writing-04',
    examRef: 'TOPIK II · Kỳ 76 · Viết Câu 52', type: 'Câu 51–52 · Thực dụng & Văn viết', level: 'Cấp 5',
    pattern: 'Chốt cân bằng cho mô hình Ưu–Nhược điểm',
    stem: '이처럼 새로운 기술에는 편리함과 위험성이 공존한다. 그러므로 기술의 장점은 살리고 단점은 (          ).',
    translation: 'Như vậy trong công nghệ mới cùng tồn tại sự tiện lợi và rủi ro. Do đó cần phát huy ưu điểm và khắc phục nhược điểm.',
    opts: ['보완해야 한다', '확대해야 한다', '무시해야 한다', '보완하십시오'], ans: 0,
    whyRight: 'Cặp động từ học thuật chuẩn mực: 장점은 살리다 (phát huy ưu điểm) ↔ 단점은 보완하다 / 줄이다 (bổ sung khắc phục nhược điểm).',
    whyWrong: '② phóng đại nhược điểm; ③ phớt lờ nhược điểm; ④ văn phong Câu 51.',
    studyTip: 'Học thuộc cụm đôi ăn điểm: "장점은 살리고 단점은 보완해야 한다"!'
  },
  {
    id: 'ex-w04-6', book: 'writing', lessonId: 'writing-04',
    examRef: 'TOPIK II · Kỳ 91 · Viết Câu 52', type: 'Câu 51–52 · Thực dụng & Văn viết', level: 'Cấp 5',
    pattern: 'Chốt nguyên nhân sự khác biệt (진화 / 적응)',
    stem: '이처럼 동물들이 서로 다른 색깔과 형태를 띠는 것은 각자의 서식 환경에 (          ).',
    translation: 'Như vậy việc các loài động vật mang màu sắc và hình dáng khác nhau là để thích nghi với môi trường sống riêng của chúng.',
    opts: ['적응하기 위한 것이다', '적응하지 않기 때문이다', '적응할 뻔했다', '적응하곤 한다'], ans: 0,
    whyRight: 'Cấu trúc giải thích mục đích tiến hóa chuẩn Câu 52: "~는 것은 ~기 위한 것이다" (việc A là nhằm mục đích B).',
    whyWrong: '② ngược nghĩa; ③ suýt nữa; ④ thói quen.',
    studyTip: 'Khung giải thích mục đích chuẩn học thuật: "A하는 것은 B하기 위한 것이다".'
  },

  // --- WRITING 05: CÂU 53 LUẬT 원고지 & 4 DẠNG BIỂU ĐỒ ---
  {
    id: 'ex-w05-1', book: 'writing', lessonId: 'writing-05',
    examRef: 'TOPIK II · Luật 원고지 Chuẩn NIIED', type: 'Câu 53–54 · Biểu đồ & Văn viết', level: 'Cấp 3–4',
    pattern: '12 Luật giấy ô vuông 원고지 (Tiêu đề & Số chữ)',
    stem: 'Phát biểu nào sau đây ĐÚNG về quy tắc viết bài Câu 53 trên giấy ô vuông (원고지)?',
    opts: ['Không viết tiêu đề, lùi 1 ô đầu đoạn, viết 1 đoạn liền 200–300 chữ.', 'Phải viết tiêu đề căn giữa dòng 1 rồi mới lùi 1 ô ở dòng 2.', 'Chia thành 4 đoạn rõ ràng và nêu cảm nghĩ cá nhân ở đoạn cuối.', 'Nếu dấu chấm (.) rơi vào ô đầu dòng mới thì cứ viết ở ô số 1.'], ans: 0,
    whyRight: 'Câu 53 ghi rõ "단, 글의 제목을 쓰지 마시오" → tuyệt đối không viết tiêu đề, lùi 1 ô đầu đoạn, viết 1 đoạn duy nhất 200–300 chữ và 0 ý kiến cá nhân!',
    whyWrong: '② viết tiêu đề bị trừ điểm; ③ Câu 53 chỉ viết 1 đoạn khách quan (không nêu cảm nghĩ); ④ dấu chấm không được đứng đầu dòng mới (ghép vào cuối dòng trên).',
    studyTip: 'Ghi nhớ 4 KHÔNG của Câu 53: Không tiêu đề · Không chia nhiều đoạn · Không ý kiến cá nhân · Không để dấu chấm đầu dòng!'
  },
  {
    id: 'ex-w05-2', book: 'writing', lessonId: 'writing-05',
    examRef: 'TOPIK II · Kỳ 60 · Viết Câu 53', type: 'Câu 53–54 · Biểu đồ & Văn viết', level: 'Cấp 4',
    pattern: 'Mô-đun Mở bài Khảo sát (조사 개요)',
    stem: '한국 교육원에서 고등학생을 (          ) 진로 희망에 대한 설문조사를 실시했다.',
    translation: 'Viện Giáo dục Hàn Quốc đã tiến hành khảo sát đối với học sinh THPT về nguyện vọng nghề nghiệp.',
    opts: ['대상으로', '대신에', '탓으로', '덕분에'], ans: 0,
    whyRight: 'Khuôn mở bài chuẩn 100% Câu 53: "[Cơ quan]에서 [Đối tượng]을/를 대상으로 [Chủ đề]에 대해 설문조사를 실시했다".',
    whyWrong: '② thay vì; ③ tại vì; ④ nhờ vào — đều sai cấu trúc khảo sát.',
    studyTip: 'Chỉ cần thuộc 1 dòng này là xong ngay 50 chữ Mở bài Câu 53 trong 20 giây!'
  },
  {
    id: 'ex-w05-3', book: 'writing', lessonId: 'writing-05',
    examRef: 'TOPIK II · Kỳ 64 · Viết Câu 53', type: 'Câu 53–54 · Biểu đồ & Văn viết', level: 'Cấp 4–5',
    pattern: 'Biểu đồ Tăng vọt (2배 이상 급증하다)',
    stem: '온라인 쇼핑 매출액은 2015년 54조 원에서 2018년 110조 원으로 3년 만에 2배 이상 (          ).',
    translation: 'Doanh thu mua sắm trực tuyến đã tăng vọt hơn 2 lần chỉ sau 3 năm từ 54 lên 110 nghìn tỷ won.',
    opts: ['급증한 것으로 나타났다', '소폭 감소한 것으로 나타났다', '그대로 유지되었다', '하락에 그쳤다'], ans: 0,
    whyRight: '54조 → 110조 là tăng hơn gấp đôi (>200%) → dùng "2배 이상 급증한 것으로 나타났다" cực kỳ chính xác và ăn điểm Cấp 5–6.',
    whyWrong: '② giảm nhẹ (sai số liệu); ③ giữ nguyên; ④ dừng ở mức giảm.',
    studyTip: 'Thấy số liệu tăng gấp đôi trở lên → luôn thêm cụm "2배 이상 급증했다 / 크게 증가했다"!'
  },
  {
    id: 'ex-w05-4', book: 'writing', lessonId: 'writing-05',
    examRef: 'TOPIK II · Kỳ 35 · Viết Câu 53', type: 'Câu 53–54 · Biểu đồ & Văn viết', level: 'Cấp 4',
    pattern: 'Biểu đồ Liệt kê thứ hạng (가장 높은 비중 ↔ 에 그쳤다)',
    stem: '선호 요인으로는 ‘가격’이 48%로 가장 높은 비중을 차지했고, ‘품질’(35%)이 그 뒤를 이었으며, ‘브랜드’는 7%에 (          ).',
    translation: 'Yếu tố ưa chuộng nhất là giá cả chiếm 48%, tiếp theo là chất lượng (35%), còn thương hiệu chỉ dừng ở mức 7%.',
    opts: ['그쳤다', '달했다', '급증했다', '돌파했다'], ans: 0,
    whyRight: 'Số liệu đứng cuối cùng và rất nhỏ (7%) → dùng "~에 그쳤다" hoặc "~에 불과했다" (chỉ dừng ở mức).',
    whyWrong: '② chạm mốc cao; ③ tăng vọt; ④ vượt qua — dùng cho số liệu lớn tăng mạnh.',
    studyTip: 'Bộ 3 xếp hạng ăn điểm: 1위(가장 높은 비중을 차지했다) → 2위(그 뒤를 이었다) → 꼴찌(에 그쳤다/불과했다).'
  },
  {
    id: 'ex-w05-5', book: 'writing', lessonId: 'writing-05',
    examRef: 'TOPIK II · Kỳ 83 · Viết Câu 53', type: 'Câu 53–54 · Biểu đồ & Văn viết', level: 'Cấp 4–5',
    pattern: 'Đối chiếu 2 đường trái chiều (반면에)',
    stem: '컴퓨터 이용 비중은 55%에서 38%로 감소한 (          ) 스마트폰 이용 비중은 45%에서 62%로 크게 상승했다.',
    translation: 'Trong khi tỷ trọng dùng máy tính giảm từ 55% xuống 38% thì ngược lại tỷ trọng dùng smartphone tăng mạnh từ 45% lên 62%.',
    opts: ['반면에', '덕분에', '탓에', '뿐만 아니라'], ans: 0,
    whyRight: 'Đường 1 giảm (감소한) và đường 2 tăng (상승했다) → liên kết tương phản chuẩn Câu 53 là "-(으)ㄴ 반면에".',
    whyWrong: '② nhờ vào; ③ tại vì; ④ cùng chiều không những mà còn.',
    studyTip: 'Mọi bài Câu 53 có 2 nhóm/2 đường đối lập đều phải xuất hiện từ khóa vàng "반면에"!'
  },
  {
    id: 'ex-w05-6', book: 'writing', lessonId: 'writing-05',
    examRef: 'TOPIK II · Luật 원고지 Số liệu', type: 'Câu 53–54 · Biểu đồ & Văn viết', level: 'Cấp 3–4',
    pattern: 'Cách viết số 2025년 và 72% trên giấy ô vuông',
    stem: 'Khi viết cụm "2025년 72%" lên giấy ô vuông 원고지 theo quy tắc chuẩn TOPIK, cách chia ô nào hợp lý nhất?',
    opts: ['Viết 2 chữ số chung 1 ô: [20][25][년][ ][72][%]', 'Viết mỗi chữ số 1 ô: [2][0][2][5][년][7][2][%]', 'Viết tất cả số và chữ chung 1 ô duy nhất', 'Phải viết bằng chữ Hàn 이천이십오년'], ans: 0,
    whyRight: 'Quy tắc chuẩn 원고지 tiếng Hàn: số có từ 2 chữ số trở lên viết 2 chữ số chung 1 ô ([20][25][년], [72][%]); số 1 chữ số viết 1 ô riêng.',
    whyWrong: '② tốn ô không chuẩn nguyên tắc báo chí Hàn; ③ sai quy tắc; ④ không cần đổi sang chữ Hàn.',
    studyTip: 'Nhớ mẹo: 2 số 1 ô ([20][25][년]), 1 số 1 ô ([5][만])!'
  },

  // --- WRITING 06: CÂU 53 7 MÔ-ĐUN HỘP THÔNG TIN ---
  {
    id: 'ex-w06-1', book: 'writing', lessonId: 'writing-06',
    examRef: 'TOPIK II · Sách gốc p. 92 · Câu 53', type: 'Câu 53–54 · Biểu đồ & Văn viết', level: 'Cấp 4–5',
    pattern: 'Chuyển cụm danh từ nguyên nhân → mệnh đề',
    stem: 'Hộp đề ghi: `[원인] - 대졸자의 취업난 심화`. Câu nào diễn đạt chuẩn văn viết Cấp 5–6 nhất?',
    opts: ['첫째, 대졸자의 취업난이 심화되었기 때문이다.', '첫째, 대졸자의 취업난 심화다.', '첫째, 대졸자의 취업난이 심화되었거든요.', '첫째, 대졸자의 취업난이 심화되어졌기 때문이다.'], ans: 0,
    whyRight: 'Mở rộng cụm danh từ "취업난 심화" thành mệnh đề bị động chuẩn "취업난이 심화되었기 때문이다" là chuẩn mực điểm tối đa!',
    whyWrong: '② quá cụt lủn; ③ văn nói -거든요; ④ lỗi bị động kép 심화되어지다 ❌.',
    studyTip: 'Chuyển nhanh danh từ Hán-Hàn trong đề: 심화 → 심화되다 · 확대 → 확대되다 · 증가 → 증가하다.'
  },
  {
    id: 'ex-w06-2', book: 'writing', lessonId: 'writing-06',
    examRef: 'TOPIK II · Sách gốc p. 92 · Câu 53', type: 'Câu 53–54 · Biểu đồ & Văn viết', level: 'Cấp 4–5',
    pattern: 'Mô-đun Triển vọng / Dự báo (전망)',
    stem: '이러한 추세가 계속된다면 앞으로도 대학 진학률은 계속 감소해 2030년에는 60%에 (          ).',
    translation: 'Nếu xu hướng này tiếp diễn thì dự báo tỷ lệ vào đại học sẽ tiếp tục giảm và năm 2030 chỉ còn 60%.',
    opts: ['그칠 것으로 전망된다', '그친 적이 있다', '그쳐야 한다', '그치기 때문이다'], ans: 0,
    whyRight: 'Khuôn vàng hộp Triển vọng (전망/예상): "-(으)ㄹ 것으로 전망된다 / 예상된다" (và giảm về mức 60% dùng 그칠 것으로).',
    whyWrong: '② kinh nghiệm quá khứ; ③ mệnh lệnh/nghĩa vụ; ④ nêu nguyên nhân.',
    studyTip: 'Thấy hộp đề ghi "[전망] 2030년..." → khóa ngay đuôi "-(으)ㄹ 것으로 전망된다"!'
  },
  {
    id: 'ex-w06-3', book: 'writing', lessonId: 'writing-06',
    examRef: 'TOPIK II · Kỳ 47 · Viết Câu 53', type: 'Câu 53–54 · Biểu đồ & Văn viết', level: 'Cấp 4–5',
    pattern: 'Mô-đun Hiệu quả kỳ vọng (효과)',
    stem: '외국인 유학생 유치를 통해 국내 대학의 국제 경쟁력을 강화할 수 있을 뿐만 아니라 글로벌 인재 확보에도 큰 효과가 (          ).',
    translation: 'Thông qua thu hút du học sinh nước ngoài không chỉ tăng sức cạnh tranh đại học trong nước mà còn kỳ vọng hiệu quả lớn trong thu hút nhân tài toàn cầu.',
    opts: ['기대된다', '우려된다', '지적된다', '중단된다'], ans: 0,
    whyRight: 'Hộp Hiệu quả (효과) mang sắc thái tích cực → đi cặp chuẩn với "효과가 기대된다 / 나타난다".',
    whyWrong: '② 우려되다 (lo ngại — tiêu cực); ③ 지적되다 (bị chỉ trích — nhược điểm); ④ bị gián đoạn.',
    studyTip: 'Phân biệt sắc thái 3 động từ Câu 53: 효과 → 기대된다 (+) | 문제/단점 → 지적된다/우려된다 (−) | 전망 → 전망된다.'
  },
  {
    id: 'ex-w06-4', book: 'writing', lessonId: 'writing-06',
    examRef: 'TOPIK II · Kỳ 76 · Viết Câu 53', type: 'Câu 53–54 · Biểu đồ & Văn viết', level: 'Cấp 4–5',
    pattern: 'Mô-đun Ưu điểm – Nhược điểm (장점/단점)',
    stem: '무인 매장의 장점으로는 인건비 절감을 (          ). 반면에 보안에 취약하다는 단점도 지적되고 있다.',
    translation: 'Về ưu điểm của cửa hàng không nhân viên có thể kể đến việc giảm chi phí nhân công. Ngược lại nhược điểm yếu bảo mật cũng đang bị chỉ ra.',
    opts: ['꼽을 수 있다', '우려할 수 있다', '감소할 수 있다', '포기할 수 있다'], ans: 0,
    whyRight: '"장점으로는 ~을/를 꼽을 수 있다" (hoặc 들 수 있다) là cấu trúc học thuật chuẩn mực nhất để liệt kê ưu điểm.',
    whyWrong: '② lo ngại; ③ giảm bớt; ④ từ bỏ.',
    studyTip: 'Động từ sang trọng thay cho 있다 khi liệt kê ở Câu 53: 꼽을 수 있다 · 들 수 있다.'
  },
  {
    id: 'ex-w06-5', book: 'writing', lessonId: 'writing-06',
    examRef: 'TOPIK II · Kỳ 46 · Viết Câu 53', type: 'Câu 53–54 · Biểu đồ & Văn viết', level: 'Cấp 4–5',
    pattern: 'Mô-đun Đối sách / Nhiệm vụ (대책/과제)',
    stem: 'Hộp đề ghi: `[대책] - 분리배출 교육 강화 / - 친환경 포장재 확대`. Câu mở đầu đối sách nào chuẩn nhất?',
    opts: ['이를 해결하기 위해서는 우선 분리배출 교육을 강화해야 한다.', '내가 보기에는 분리배출 교육을 강화하면 좋겠다.', '분리배출 교육을 강화합시다.', '분리배출 교육이 강화되었기 때문이다.'], ans: 0,
    whyRight: '"이를 해결하기 위해서는 우선 ~해야 한다. 또한 ~할 필요가 있다." chuẩn xác, khách quan cho hộp 대책/과제.',
    whyWrong: '② nêu ý kiến cá nhân (내가 보기에는 ❌ ở Câu 53); ③ văn nói -ㅂ시다; ④ nhầm sang nguyên nhân.',
    studyTip: 'Đề cho hộp [대책/방안/과제] → đổi mọi cụm danh từ sang đuôi "~해야 한다 / ~할 필요가 있다".'
  },
  {
    id: 'ex-w06-6', book: 'writing', lessonId: 'writing-06',
    examRef: 'TOPIK II · Kỳ 60 · Viết Câu 53', type: 'Câu 53–54 · Biểu đồ & Văn viết', level: 'Cấp 4–5',
    pattern: 'Gộp 2 nguyên nhân gọn gàng để không tràn 300 chữ',
    stem: '이러한 변화는 1인 가구의 증가와 배달 앱의 발달로 (          ) 분석된다.',
    translation: 'Sự thay đổi này được phân tích là do sự gia tăng của hộ gia đình 1 người và sự phát triển của ứng dụng giao đồ ăn.',
    opts: ['인한 것으로', '인할 뻔한 것으로', '인하길래', '인해서인지'], ans: 0,
    whyRight: 'Khi bài Câu 53 có nhiều dữ liệu và sợ tràn quá 300 chữ, gộp 2 nguyên nhân bằng "A와 B로 인한 것으로 분석된다" cực kỳ ngắn gọn và sang!',
    whyWrong: '② suýt nữa; ③ khẩu ngữ; ④ không trang trọng.',
    studyTip: 'Lưu sẵn câu cứu cánh khi sợ quá 300 chữ: "이는 A와 B로 인한 것으로 분석된다."'
  },

  // --- WRITING 07: CÂU 53 8 KHUÔN VÀNG 300 CHỮ ---
  {
    id: 'ex-w07-1', book: 'writing', lessonId: 'writing-07',
    examRef: 'TOPIK II · Kỳ 83 · Viết Câu 53', type: 'Câu 53–54 · Biểu đồ & Văn viết', level: 'Cấp 4–5',
    pattern: 'Dạng 현황-원인-전망 (Kỳ 83 Hộ 1 người)',
    stem: 'Trong đề Kỳ 83 (`1인 가구: 27%→38%`, `4인 가구: 28%→17%`, `원인: 결혼 연령 상승`, `전망: 2030년 42%`), thứ tự sắp xếp câu nào ĐÚNG chuẩn?',
    opts: ['Mở bài khảo sát → Biểu đồ 1인 가구 vs 4인 가구 → Nguyên nhân → Dự báo 2030', 'Dự báo 2030 → Ý kiến cá nhân → Biểu đồ → Nguyên nhân', 'Nguyên nhân → Tiêu đề bài viết → Biểu đồ → Kết luận cảm xúc', 'Chỉ viết phần Nguyên nhân và bỏ qua số liệu năm 2015'], ans: 0,
    whyRight: 'Trật tự vàng không đổi của mọi bài Câu 53: Mở bài khảo sát (조사 개요) → Hiện trạng biểu đồ (현황) → Nguyên nhân (원인) → Triển vọng (전망).',
    whyWrong: '②④ sai trật tự, thiếu số liệu hoặc lẫn ý kiến cá nhân; ③ viết tiêu đề bị trừ điểm.',
    studyTip: 'Theo đúng trình tự từ TRÁI sang PHẢI, từ TRÊN xuống DƯỚI của hình đề bài!'
  },
  {
    id: 'ex-w07-2', book: 'writing', lessonId: 'writing-07',
    examRef: 'TOPIK II · Kỳ 60 · Viết Câu 53', type: 'Câu 53–54 · Biểu đồ & Văn viết', level: 'Cấp 4–5',
    pattern: 'Từ khóa chuyển từ Biểu đồ 1 sang Biểu đồ 2',
    stem: '자전거 이용자 수가 2배 이상 증가했다. 이용 목적(          ) 여가용은 줄어든 반면에 출퇴근용은 크게 늘었다.',
    translation: 'Số người đi xe đạp tăng hơn 2 lần. Xét theo mục đích sử dụng thì nhóm giải trí giảm, ngược lại nhóm đi làm tăng mạnh.',
    opts: ['별로 살펴보면', '덕분에', '탓에', '에도 불구하고'], ans: 0,
    whyRight: 'Khi đề Câu 53 có 2 biểu đồ (vd: Tổng số lượng + Tỷ lệ theo mục đích/thiết bị), dùng "N별로 살펴보면" (xét theo từng...) chuyển ý cực mượt!',
    whyWrong: '② nhờ vào; ③ tại vì; ④ bất chấp.',
    studyTip: 'Cụm chuyển mượt khi đề có 2 biểu đồ: "연령별로 살펴보면" · "기기별로 살펴보면" · "목적별로 살펴보면".'
  },
  {
    id: 'ex-w07-3', book: 'writing', lessonId: 'writing-07',
    examRef: 'TOPIK II · Kỳ 64 · Viết Câu 53', type: 'Câu 53–54 · Biểu đồ & Văn viết', level: 'Cấp 4–5',
    pattern: 'Kiểm soát dung lượng 200–300 chữ',
    stem: 'Nếu sau khi viết xong nháp Câu 53 bạn đếm thấy mới được 170 chữ, cách mở rộng AN TOÀN nhất là gì?',
    opts: ['Thêm câu dẫn nguyên nhân chuẩn ("이러한 현상이 나타난 원인으로는 두 가지를 들 수 있다.") và mở rộng cụm danh từ thành mệnh đề.', 'Thêm 1 đoạn nêu ý kiến cá nhân ("나는 이 현상이 좋다고 생각한다.").', 'Viết thêm 1 câu tiêu đề dài ở đầu bài.', 'Lặp lại y nguyên số liệu đã viết ở câu trên.'], ans: 0,
    whyRight: 'Thêm câu chuyển tiếp học thuật và diễn giải đầy đủ cụm danh từ sang mệnh đề tăng ngay 50–80 chữ mà vẫn giữ 100% tính khách quan!',
    whyWrong: '② thêm ý kiến cá nhân sai yêu cầu đề; ③ cấm viết tiêu đề; ④ lặp lại thừa bị trừ điểm.',
    studyTip: 'Câu dẫn "이러한 현상이 나타난 원인으로는 두 가지를 들 수 있다." một mình đã cộng đẹp 33 chữ!'
  },
  {
    id: 'ex-w07-4', book: 'writing', lessonId: 'writing-07',
    examRef: 'TOPIK II · Kỳ 78 · Viết Câu 53', type: 'Câu 53–54 · Biểu đồ & Văn viết', level: 'Cấp 4–5',
    pattern: 'Mô tả mức tăng thập phân (2.5배 급증)',
    stem: '중고 거래 시장 규모는 2018년 10조 원에서 2023년 25조 원으로 5년 만에 (          ).',
    translation: 'Quy mô thị trường đồ cũ đã tăng vọt 2.5 lần chỉ sau 5 năm từ 10 lên 25 nghìn tỷ won.',
    opts: ['2.5배 급증했다', '절반으로 줄었다', '10% 소폭 감소했다', '변화가 없었다'], ans: 0,
    whyRight: '25 ÷ 10 = 2.5 lần → diễn đạt "2.5배 급증했다 / 2배 이상 크게 증가했다" chuẩn tuyệt đối.',
    whyWrong: '②③④ sai hoàn toàn phép tính số liệu.',
    studyTip: 'Luôn nhẩm nhanh phép chia số cuối / số đầu để dùng "약 2배 / 3배 / 절반(một nửa)" ăn điểm phân tích!'
  },
  {
    id: 'ex-w07-5', book: 'writing', lessonId: 'writing-07',
    examRef: 'TOPIK II · Kỳ 91 · Viết Câu 53', type: 'Câu 53–54 · Biểu đồ & Văn viết', level: 'Cấp 4–5',
    pattern: 'Thứ tự 1-2-3 ngắn gọn bằng 순으로 나타났다',
    stem: '이직 시 고려 요인으로는 ‘연봉’(46%), ‘근무 환경’(32%), ‘성장 가능성’(22%) (          ).',
    translation: 'Yếu tố cân nhắc khi nhảy việc lần lượt là lương (46%), môi trường làm việc (32%) và tiềm năng phát triển (22%).',
    opts: ['순으로 나타났다', '탓으로 나타났다', '대신에 나타났다', '뿐으로 나타났다'], ans: 0,
    whyRight: '"A(%), B(%), C(%) 순으로 나타났다" là cấu trúc liệt kê thứ hạng siêu gọn khi bài có nhiều hạng mục.',
    whyWrong: '②③④ sai ngữ pháp và nghĩa.',
    studyTip: 'Cấu trúc cứu giờ & cứu số chữ: "A(46%), B(32%), C(22%) 순으로 나타났다".'
  },
  {
    id: 'ex-w07-6', book: 'writing', lessonId: 'writing-07',
    examRef: 'TOPIK II · Tổng ôn Câu 53', type: 'Câu 53–54 · Biểu đồ & Văn viết', level: 'Cấp 4–5',
    pattern: 'Phát hiện câu vi phạm nguyên tắc Câu 53',
    stem: 'Câu nào sau đây KHÔNG NÊN viết trong bài Câu 53 vì vi phạm tính khách quan?',
    opts: ['필자는 이러한 현상이 매우 안타깝다고 생각한다.', '이러한 변화는 1인 가구 증가로 인한 것으로 분석된다.', '2030년에는 40%에 달할 것으로 전망된다.', '20대는 온라인을 선호한 반면에 60대는 오프라인을 선호했다.'], ans: 0,
    whyRight: 'Câu 53 là bài mô tả số liệu khách quan — tuyệt đối không đưa cảm xúc hay quan điểm chủ quan ("필자는 안타깝다고 생각한다")!',
    whyWrong: '②③④ đều là câu khuôn vàng chuẩn khách quan của Câu 53.',
    studyTip: 'Chỉ dành "필자는 ~다고 생각한다" cho Câu 54; Câu 53 luôn khách quan 100%!'
  },

  // --- WRITING 08: CÂU 54 CHUYỂN ĐỔI 문어체 & TỪ NỐI ---
  {
    id: 'ex-w08-1', book: 'writing', lessonId: 'writing-08',
    examRef: 'TOPIK II · Sách gốc p. 175 · Câu 54', type: 'Câu 53–54 · Biểu đồ & Văn viết', level: 'Cấp 4',
    pattern: 'Chuyển 구어체 → 문어체 (#1: ~합시다 / 여러분)',
    stem: 'Chuyển câu văn nói "우리 다 같이 환경을 보호합시다." sang văn viết học thuật chuẩn Câu 54:',
    opts: ['우리는 환경을 보호해야 한다.', '여러분, 환경을 보호하세요.', '우리 환경 보호해요.', '환경을 보호할게요.'], ans: 0,
    whyRight: 'Bỏ thỉnh dụ -합시다 và khẩu ngữ 다 같이 → đổi sang cấu trúc nghĩa vụ học thuật "우리는 환경을 보호해야 한다" (đúng trang 175 sách gốc!).',
    whyWrong: '② xưng hô 여러분 & mệnh lệnh; ③④ đuôi văn nói -해요/-ㄹ게요.',
    studyTip: 'Trong Câu 54: mọi câu kêu gọi "-합시다 / -하세요" đều đổi sang "-아야/어야 한다"!'
  },
  {
    id: 'ex-w08-2', book: 'writing', lessonId: 'writing-08',
    examRef: 'TOPIK II · Sách gốc p. 175 · Câu 54', type: 'Câu 53–54 · Biểu đồ & Văn viết', level: 'Cấp 4–5',
    pattern: 'Chuyển 구어체 → 문어체 (#13: 젤 / 건)',
    stem: 'Chuyển câu "인생에서 젤 중요한 건 건강입니다." sang văn viết chuẩn Câu 54:',
    opts: ['인생에서 가장 중요한 것은 건강이다.', '인생에서 젤 중요한 것은 건강이다.', '인생에서 가장 중요한 건 건강이다.', '인생에서 가장 중요한 것은 건강이에요.'], ans: 0,
    whyRight: 'Đổi 젤 → 가장, 건 → 것은, và 입니다 → 이다: "인생에서 가장 중요한 것은 건강이다."',
    whyWrong: '② còn từ khẩu ngữ 젤; ③ còn từ viết tắt 건; ④ đuôi văn nói 이에요.',
    studyTip: 'Luôn soát 4 từ viết tắt cấm kỵ ở Câu 54: 건(것은) · 게(것이) · 뭘(무엇을) · 젤(가장).'
  },
  {
    id: 'ex-w08-3', book: 'writing', lessonId: 'writing-08',
    examRef: 'TOPIK II · Sách gốc p. 175 · Câu 54', type: 'Câu 53–54 · Biểu đồ & Văn viết', level: 'Cấp 5',
    pattern: 'Chuyển 구어체 → 문어체 (#11: 아까 말했는데)',
    stem: 'Cụm văn viết học thuật nào thay thế ĐẸP NHẤT cho cụm khẩu ngữ "아까 말했는데" (như vừa nói lúc nãy)?',
    opts: ['앞서 언급했듯이', '방금 얘기했는데', '아까 전에 말했듯이', '좀 전에 말했거든요'], ans: 0,
    whyRight: '"앞서 언급했듯이" (như đã đề cập ở trên) là cụm từ Cấp 6 chuẩn sách gốc trang 175!',
    whyWrong: '②③④ đều là ngôn ngữ hội thoại (방금, 얘기, 아까, 거든요).',
    studyTip: 'Dùng "앞서 언급했듯이" ở đoạn Kết bài để liên kết lại Thân bài — giám khảo cộng điểm ngay!'
  },
  {
    id: 'ex-w08-4', book: 'writing', lessonId: 'writing-08',
    examRef: 'TOPIK II · Sách gốc p. 175 · Câu 54', type: 'Câu 53–54 · Biểu đồ & Văn viết', level: 'Cấp 4–5',
    pattern: 'Chuyển 구어체 → 문어체 (#17: -잖아요)',
    stem: 'Chuyển câu "소통이 중요하잖아요." sang văn viết học thuật Câu 54:',
    opts: ['소통이 중요하다는 것은 누구나 알고 있다.', '소통이 중요하거든요.', '소통이 진짜 중요해요.', '소통이 중요할걸요.'], ans: 0,
    whyRight: 'Cấm tuyệt đối -잖아요 trong bài nghị luận → nâng cấp thành "소통이 중요하다는 것은 누구나 알고 있다" (ai cũng biết rằng...).',
    whyWrong: '②③④ đều là đuôi hội thoại bị trừ điểm nặng.',
    studyTip: 'Mọi câu nhấn mạnh điều hiển nhiên: đổi "-잖아요" → "~다는 것은 누구나 알고 있다 / 주지의 사실이다".'
  },
  {
    id: 'ex-w08-5', book: 'writing', lessonId: 'writing-08',
    examRef: 'TOPIK II · Kỳ 64 · Viết Câu 54', type: 'Câu 53–54 · Biểu đồ & Văn viết', level: 'Cấp 5',
    pattern: 'Từ chỉ thị liên kết mạch văn (이러한 / 이는)',
    stem: '스마트폰 과의존으로 인해 청소년의 집중력이 떨어지고 있다. (          ) 문제를 해결하기 위해서는 가정과 학교의 지도가 필요하다.',
    translation: 'Do lệ thuộc smartphone mà sự tập trung của thanh thiếu niên đang giảm. Để giải quyết những vấn đề như vậy cần sự hướng dẫn từ gia đình và nhà trường.',
    opts: ['이러한', '저런', '무슨', '아무'], ans: 0,
    whyRight: '"이러한" (như vậy — dạng văn viết của 이런) móc nối chặt câu sau vào nội dung câu trước, giúp ăn trọn 12 điểm Cấu trúc!',
    whyWrong: '② khẩu ngữ; ③④ sai nghĩa liên kết.',
    studyTip: 'Cặp từ chỉ thị văn viết ăn điểm: 이런→이러한 · 그런→그러한 · 이것→이는 · 이렇게→이와 같이.'
  },
  {
    id: 'ex-w08-6', book: 'writing', lessonId: 'writing-08',
    examRef: 'TOPIK II · Sách gốc p. 175 · Câu 54', type: 'Câu 53–54 · Biểu đồ & Văn viết', level: 'Cấp 4–5',
    pattern: 'Chuyển 구어체 → 문어체 (#8 & #10: 근데 / 진짜)',
    stem: 'Chuyển câu "근데 단점도 진짜 많아요." sang câu văn viết học thuật chuẩn Câu 54:',
    opts: ['그러나 단점도 매우 많다.', '근데 단점도 아주 많다.', '그러나 단점도 진짜 많다.', '하지만 단점도 꽤 많아요.'], ans: 0,
    whyRight: 'Chuyển sạch cả 3 lỗi: 근데→그러나, 진짜→매우/아주, 많아요→많다!',
    whyWrong: '② còn 근데; ③ còn 진짜; ④ còn đuôi 많아요.',
    studyTip: 'Kiểm tra 3 từ cùng lúc: Liên từ (그러나) + Phó từ (매우) + Đuôi câu (-다)!'
  },

  // --- WRITING 09: CÂU 54 VIẾT 1 ĐOẠN VĂN (NHÓM 1–6) ---
  {
    id: 'ex-w09-1', book: 'writing', lessonId: 'writing-09',
    examRef: 'TOPIK II · Sách gốc p. 187 · Câu 54', type: 'Câu 53–54 · Biểu đồ & Văn viết', level: 'Cấp 4–5',
    pattern: 'Đoạn Vấn đề (문제점): 초래하다',
    stem: '지나친 경쟁은 개인의 스트레스를 높일 뿐만 아니라 사회 전체의 신뢰를 무너뜨리는 부정적인 결과를 (          ).',
    translation: 'Cạnh tranh quá mức không chỉ tăng căng thẳng cá nhân mà còn gây ra hậu quả tiêu cực làm sụp đổ niềm tin toàn xã hội.',
    opts: ['초래한다', '기대한다', '해소한다', '극복한다'], ans: 0,
    whyRight: '"부정적인 결과를 초래하다" (gây ra/dẫn tới hậu quả tiêu cực) là động từ học thuật đắt giá nhất khi chốt đoạn 문제점!',
    whyWrong: '② kỳ vọng (tích cực); ③ giải tỏa; ④ khắc phục.',
    studyTip: 'Thuộc cặp động từ Câu 54: 부정적 결과를 초래하다 (gây hậu quả xấu) ↔ 긍정적 효과를 가져오다 (mang hiệu quả tốt).'
  },
  {
    id: 'ex-w09-2', book: 'writing', lessonId: 'writing-09',
    examRef: 'TOPIK II · Kỳ 52 · Viết Câu 54', type: 'Câu 53–54 · Biểu đồ & Văn viết', level: 'Cấp 5',
    pattern: 'Đoạn Giải pháp 2 tầng (개인적 차원 + 사회적 차원)',
    stem: 'Để viết 1 đoạn Giải pháp (방안) đạt đủ 180–200 chữ và thuyết phục nhất ở Câu 54, cách triển khai nào tối ưu nhất?',
    opts: ['Chia 2 tầng rõ ràng: Tầng 1 (Cá nhân — 개인적 차원) + Tầng 2 (Chính phủ/Xã hội — 사회적·제도적 차원).', 'Chỉ viết 1 câu chung chung "모두 노력해야 한다" cho ngắn gọn.', 'Liệt kê 6 từ rời rạc không có câu giải thích.', 'Bỏ qua câu hỏi Giải pháp vì đã viết đủ 2 đoạn trước.'], ans: 0,
    whyRight: 'Chia giải pháp 2 tầng (Cá nhân + Xã hội/Nhà nước) giúp ý sâu sắc, không trùng lặp và dễ dàng đạt đúng 180–200 chữ!',
    whyWrong: '② quá ngắn & nông; ③ thiếu liên kết mạch văn; ④ bỏ sót 1 ý hỏi sẽ bị trừ nặng điểm Nội dung!',
    studyTip: 'Khung 2 tầng vạn năng: "먼저 개인적 차원에서는 ~해야 한다. 동시에 정부와 사회는 ~을/를 마련해야 한다."'
  },
  {
    id: 'ex-w09-3', book: 'writing', lessonId: 'writing-09',
    examRef: 'TOPIK II · Sách gốc p. 197 · Câu 54', type: 'Câu 53–54 · Biểu đồ & Văn viết', level: 'Cấp 5',
    pattern: 'Đoạn Điều kiện (조건): 전제되다 / ~하지 않는 한',
    stem: '지속 가능한 발전을 이루기 위해서는 무엇보다 시민들의 성숙한 의식이 (          ).',
    translation: 'Để đạt được sự phát triển bền vững, hơn hết ý thức trưởng thành của công dân phải được đặt làm tiền đề.',
    opts: ['전제되어야 한다', '포기되어야 한다', '방치되어야 한다', '악화되어야 한다'], ans: 0,
    whyRight: '"무엇보다 ~이/가 전제되어야 한다" (hơn hết ~ phải là điều kiện tiên quyết) là câu chủ đề cực sang cho đoạn Điều kiện (조건).',
    whyWrong: '② bị từ bỏ; ③ bị bỏ mặc; ④ bị làm xấu đi.',
    studyTip: 'Từ khóa Cấp 6 cho đoạn Điều kiện: 전제되다 (làm tiền đề) · 뒷받침되다 (được hậu thuẫn).'
  },
  {
    id: 'ex-w09-4', book: 'writing', lessonId: 'writing-09',
    examRef: 'TOPIK II · Kỳ 64 · Viết Câu 54', type: 'Câu 53–54 · Biểu đồ & Văn viết', level: 'Cấp 4–5',
    pattern: 'Đoạn Vai trò (역할): 환경을 조성하다',
    stem: '사회와 어른들은 청소년이 실패를 두려워하지 않고 마음껏 도전할 수 있는 안전한 환경을 (          ).',
    translation: 'Xã hội và người lớn có trách nhiệm tạo dựng môi trường an toàn để thanh thiếu niên thoải mái thử thách không sợ thất bại.',
    opts: ['조성할 책임이 있다', '파괴할 필요가 있다', '방해할 수 있다', '무시해야 한다'], ans: 0,
    whyRight: '"환경을 조성하다" (kiến tạo/xây dựng môi trường) + "책임이 있다" (có trách nhiệm) là collocation chuẩn cho đề Kỳ 64!',
    whyWrong: '② phá hủy; ③ cản trở; ④ phớt lờ.',
    studyTip: 'Collocation vàng cho mọi đề Vai trò của xã hội/nhà nước: "환경을 조성하다" (tạo dựng môi trường).'
  },
  {
    id: 'ex-w09-5', book: 'writing', lessonId: 'writing-09',
    examRef: 'TOPIK II · Sách gốc p. 193 · Câu 54', type: 'Câu 53–54 · Biểu đồ & Văn viết', level: 'Cấp 5',
    pattern: 'Câu chốt đoạn Giải pháp (~할 때 비로소)',
    stem: '이처럼 개인의 실천과 제도적 뒷받침이 함께 이루어질 때 (          ) 근본적인 해결이 가능하다.',
    translation: 'Như vậy khi thực hành cá nhân và hỗ trợ thể chế diễn ra song hành thì lúc ấy mới có thể giải quyết tận gốc.',
    opts: ['비로소', '하마터면', '설마', '과연'], ans: 0,
    whyRight: '"~(으)ㄹ 때 비로소 ~할 수 있다" (chỉ khi... thì mới thực sự...) là phó từ nâng cấp câu chốt đoạn lên tầm Cấp 6!',
    whyWrong: '② suýt nữa; ③ chẳng lẽ; ④ quả nhiên.',
    studyTip: 'Thuộc cặp nâng điểm Cấp 6: "~(으)ㄹ 때 비로소 ~" (khi đó mới thực sự...).'
  },
  {
    id: 'ex-w09-6', book: 'writing', lessonId: 'writing-09',
    examRef: 'TOPIK II · Sách gốc p. 183 · Câu 54', type: 'Câu 53–54 · Biểu đồ & Văn viết', level: 'Cấp 4–5',
    pattern: 'Cấu trúc 3 lớp chuẩn cho 1 đoạn văn 200 chữ',
    stem: 'Trật tự chuẩn của 1 đoạn thân bài 180–200 chữ (한 단락 쓰기) trong Câu 54 là gì?',
    opts: ['Câu chủ đề trả lời thẳng câu hỏi nhỏ → Giải thích & Dẫn chứng (2 ý) → Câu chốt đoạn', 'Đưa ví dụ rời rạc → Đặt câu hỏi ngược → Kết thúc đột ngột', 'Chỉ viết 1 câu ghép dài 200 chữ không có dấu chấm', 'Viết lại câu Mở bài của toàn bài'], ans: 0,
    whyRight: 'Mỗi đoạn thân bài gồm 3–4 câu theo đúng 3 lớp: Câu chủ đề (45자) → Giải thích/Dẫn chứng 2 ý (100자) → Chốt đoạn (45자).',
    whyWrong: '② thiếu câu chủ đề; ③ câu quá dài rất dễ sai ngữ pháp & mất điểm mạch văn; ④ lạc đề.',
    studyTip: 'Độ dài vàng mỗi câu trong Câu 54: 40–60 chữ (2–3 dòng 원고지) để tránh lỗi câu dài rườm rà!'
  },

  // --- WRITING 10: CÂU 54 5 DẠNG NÂNG CAO + MỞ/KẾT BÀI ---
  {
    id: 'ex-w10-1', book: 'writing', lessonId: 'writing-10',
    examRef: 'TOPIK II · Sách gốc p. 215 · Câu 54', type: 'Câu 53–54 · Biểu đồ & Văn viết', level: 'Cấp 4–5',
    pattern: 'Mở bài kiểu Định nghĩa từ khóa (단어 정의)',
    stem: 'Câu mở bài nào sau đây áp dụng ĐÚNG chiến thuật "Định nghĩa khái niệm" (p. 215 sách gốc)?',
    opts: ['‘나눔’이란 자신이 가진 것을 도움이 필요한 사람에게 베푸는 것을 말한다.', '나눔에 대해서 지금부터 써 보겠습니다.', '나눔이 왜 중요할까요? 오늘 한번 알아봅시다.', '제시된 문제와 같이 나눔은 중요합니다.'], ans: 0,
    whyRight: '"‘[N]’(이)란 ~하는 것을 말한다." là mẫu Mở bài định nghĩa trang trọng chuẩn trang 215 sách gốc!',
    whyWrong: '②③ văn nói/thuyết trình (-겠습니다, 알아봅시다); ④ chép đề & đuôi -습니다.',
    studyTip: 'Gặp chủ đề khái niệm trừu tượng (소통, 창의력, 나눔, 행복) → mở ngay bằng "\'N\'이란 ~하는 것을 말한다."'
  },
  {
    id: 'ex-w10-2', book: 'writing', lessonId: 'writing-10',
    examRef: 'TOPIK II · Kỳ 60 · Viết Câu 54', type: 'Câu 53–54 · Biểu đồ & Văn viết', level: 'Cấp 5–6',
    pattern: 'Lập luận Tán thành/Phản đối (Nhượng bộ → Phản bác)',
    stem: '(          ) 조기 교육이 학습 능력을 높인다는 주장에도 일리가 있다. 그러나 아이의 정서 발달을 해칠 수 있으므로 신중해야 한다.',
    translation: 'Dĩ nhiên lập luận rằng giáo dục sớm nâng cao năng lực học cũng có phần có lý. Tuy nhiên vì có thể hại phát triển cảm xúc trẻ nên cần thận trọng.',
    opts: ['물론', '따라서', '예를 들어', '결국'], ans: 0,
    whyRight: '"물론 ~라는 주장에도 일리가 있다. 그러나 ..." là cấu trúc nhượng bộ trước – phản bác sau cực kỳ thuyết phục ở đề 찬반 (Kỳ 60)!',
    whyWrong: '② do đó; ③ ví dụ; ④ cuối cùng.',
    studyTip: 'Khung Tán thành/Phản đối Cấp 6: "물론 [phe kia]에도 일리가 있다. 그러나 [lý do mình]..."'
  },
  {
    id: 'ex-w10-3', book: 'writing', lessonId: 'writing-10',
    examRef: 'TOPIK II · Kỳ 83 · Viết Câu 54', type: 'Câu 53–54 · Biểu đồ & Văn viết', level: 'Cấp 5',
    pattern: 'Đoạn Tầm quan trọng: Kỹ thuật phản chứng giả định',
    stem: '만약 현대 사회에 창의력이 (          ) 변화에 대응하지 못하고 정체될 것이므로 그 가치는 매우 크다.',
    translation: 'Nếu trong xã hội hiện đại không có sự sáng tạo thì sẽ không ứng phó được biến đổi và bị trì trệ, do đó giá trị của nó rất lớn.',
    opts: ['없다면', '있다면', '없었기 때문에', '없을 뿐더러'], ans: 0,
    whyRight: 'Kỹ thuật phản chứng ("만약 N이/가 없다면 ~게 될 것이다") chứng minh tầm quan trọng bằng cách chỉ ra hậu quả nếu thiếu N!',
    whyWrong: '② ngược nghĩa; ③ sai thì thực tế; ④ sai liên kết.',
    studyTip: 'Mỗi khi bí ý ở đoạn Tầm quan trọng (중요성), hãy đặt câu giả định ngược: "만약 N이/가 없다면..."!'
  },
  {
    id: 'ex-w10-4', book: 'writing', lessonId: 'writing-10',
    examRef: 'TOPIK II · Kỳ 47 · Viết Câu 54', type: 'Câu 53–54 · Biểu đồ & Văn viết', level: 'Cấp 5',
    pattern: 'Đoạn Tính 2 mặt (양면성): 긍정적 측면 ↔ 부정적 측면',
    stem: '칭찬은 상대방에게 자신감을 주는 긍정적인 측면이 있는 (          ) 지나치면 부담을 주는 부정적인 측면도 동시에 가지고 있다.',
    translation: 'Lời khen có mặt tích cực là trao sự tự tin, ngược lại cũng đồng thời có mặt tiêu cực gây áp lực nếu quá mức.',
    opts: ['반면에', '덕분에', '기 위해서', '도록'], ans: 0,
    whyRight: 'Kết nối 2 vế đối lập của đề Tính 2 mặt (양면성) luôn dùng "-(으)ㄴ/는 반면에".',
    whyWrong: '② nhờ vào; ③ để; ④ sao cho.',
    studyTip: 'Đề Tính 2 mặt (칭찬, 조기 교육, SNS, AI): dùng cặp "한편으로 (một mặt) ↔ 반면에 (mặt khác)".'
  },
  {
    id: 'ex-w10-5', book: 'writing', lessonId: 'writing-10',
    examRef: 'TOPIK II · Quy tắc chấm Mở bài Câu 54', type: 'Câu 53–54 · Biểu đồ & Văn viết', level: 'Cấp 4–5',
    pattern: 'Tránh lỗi chép nguyên văn đề bài',
    stem: 'Vì sao giám khảo TOPIK II trừ điểm hoặc KHÔNG tính số chữ khi thí sinh chép nguyên văn câu dẫn của đề vào Mở bài?',
    opts: ['Vì giám khảo đánh giá năng lực diễn đạt độc lập; phần chép nguyên đề bị trừ khỏi tổng số chữ tính điểm.', 'Vì câu dẫn của đề luôn sai ngữ pháp.', 'Vì Mở bài không được nhắc tới chủ đề của đề.', 'Vì Mở bài phải viết ít nhất 300 chữ.'], ans: 0,
    whyRight: 'Phần chép y nguyên đề bị gạch bỏ không tính số chữ, dễ khiến bài bị thiếu mốc 600 chữ và tụt điểm Ngôn ngữ. Luôn Paraphrase bằng từ đồng nghĩa!',
    whyWrong: '②③④ sai hoàn toàn (Mở bài chỉ cần ~90 chữ và phải bám sát chủ đề).',
    studyTip: 'Đổi ít nhất 2–3 từ khóa đề sang từ đồng nghĩa (vd: 중요하다 → 필수적이다, 많다 → 급증하다) ở Mở bài!'
  },
  {
    id: 'ex-w10-6', book: 'writing', lessonId: 'writing-10',
    examRef: 'TOPIK II · Sách gốc p. 217 · Câu 54', type: 'Câu 53–54 · Biểu đồ & Văn viết', level: 'Cấp 4–5',
    pattern: 'Câu Kết bài chuẩn mực (~해야 할 것이다)',
    stem: 'Câu Kết bài nào sau đây đạt chuẩn văn phong Cấp 5–6 nhất cho Câu 54?',
    opts: ['결국 개인의 올바른 인식과 사회적 지원이 병행될 때 더욱 건강한 사회로 나아갈 수 있을 것이다.', '여러분도 오늘부터 꼭 실천해 보시기 바랍니다!', '갑자기 생각났는데 교육 예산도 늘려야 한다고 본다.', '이상으로 저의 글을 마치겠습니다. 감사합니다.'], ans: 0,
    whyRight: 'Tóm gọn thông điệp 2 tầng + mở hướng tương lai bằng "-(으)ㄹ 것이다" là chuẩn Kết bài Cấp 6.',
    whyWrong: '② văn nói kêu gọi trực tiếp; ③ mở ý hoàn toàn mới ở kết bài (cấm kỵ!); ④ kiểu kết thúc bài thuyết trình (cấm ở Câu 54!).',
    studyTip: 'Tuyệt đối KHÔNG viết "이상으로 글을 마치겠습니다" hay "감사합니다" ở cuối Câu 54!'
  },

  // --- WRITING 11: CÂU 54 5 KHUÔN VÀNG 600–700 CHỮ ---
  {
    id: 'ex-w11-1', book: 'writing', lessonId: 'writing-11',
    examRef: 'TOPIK II · Kỳ 47 · Viết Câu 54', type: 'Câu 53–54 · Biểu đồ & Văn viết', level: 'Cấp 5',
    pattern: 'Dạng N의 양면성 (Lời khen — Kỳ 47)',
    stem: 'Trong bài nghị luận Kỳ 47 về Tính 2 mặt của lời khen (`칭찬`), luận điểm nào phù hợp nhất cho ý 3 ("Cách khen hiệu quả")?',
    opts: ['결과보다는 과정에서 보여 준 노력과 성실함을 구체적으로 칭찬해야 한다.', '칭찬은 나쁘므로 아예 하지 말아야 한다.', '사실과 달라도 무조건 크게 과장해서 칭찬해야 한다.', '돈이나 선물만 주면 칭찬은 필요 없다.'], ans: 0,
    whyRight: 'Khen cụ thể vào quá trình nỗ lực (과정 중심) và chân thành (진정성) giải quyết trực tiếp 2 nhược điểm đã nêu ở Thân 2!',
    whyWrong: '②③④ cực đoan và thiếu tính giáo dục/thuyết phục.',
    studyTip: 'Thân 3 (Giải pháp) luôn móc nối trả lời trực tiếp cho nhược điểm bạn vừa nêu ở Thân 2!'
  },
  {
    id: 'ex-w11-2', book: 'writing', lessonId: 'writing-11',
    examRef: 'TOPIK II · Kỳ 96 · Viết Câu 54', type: 'Câu 53–54 · Biểu đồ & Văn viết', level: 'Cấp 5–6',
    pattern: 'Dạng N의 문제점 (Suy giảm tập trung — Kỳ 96)',
    stem: '집중력이 저하되면 학습 효율이 떨어질 뿐만 아니라 긴 글을 깊이 읽는 (          ) 약화되는 부작용으로 이어진다.',
    translation: 'Khi sự tập trung suy giảm không chỉ làm giảm hiệu suất học mà còn dẫn tới tác hại suy yếu năng lực đọc hiểu sâu văn bản dài.',
    opts: ['문해력이', '경쟁력이', '구매력이', '체력이'], ans: 0,
    whyRight: '문해력 (năng lực đọc hiểu văn bản) là từ vựng thời sự Cấp 6 khớp hoàn hảo với "긴 글을 깊이 읽는" (Đề Kỳ 96!).',
    whyWrong: '② năng lực cạnh tranh; ③ sức mua; ④ thể lực.',
    studyTip: 'Ghi sổ từ vựng Cấp 6 thời đại số: 문해력 (đọc hiểu) · 멀티태스킹 (đa nhiệm) · 디지털 과의존 (lệ thuộc số).'
  },
  {
    id: 'ex-w11-3', book: 'writing', lessonId: 'writing-11',
    examRef: 'TOPIK II · Thang điểm NIIED Câu 54', type: 'Câu 53–54 · Biểu đồ & Văn viết', level: 'Cấp 4–5',
    pattern: 'Phân bổ độ dài 600–700 chữ chuẩn 4 đoạn',
    stem: 'Phân bổ độ dài 4 đoạn nào tối ưu nhất để đạt điểm tối đa mốc 600–700 chữ ở Câu 54?',
    opts: ['Mở bài ~90자 · Thân 1 ~180자 · Thân 2 ~180자 · Thân 3 + Kết ~200자 (Tổng ~650자)', 'Mở bài 250자 · Thân 1 250자 · Bỏ qua Thân 2–3 (Tổng 500자)', 'Viết 1 đoạn dài liền 650자 không xuống dòng', 'Viết mỗi đoạn 80자 (Tổng 320자)'], ans: 0,
    whyRight: 'Tỷ lệ 90 + 180 + 180 + 200 = 650 chữ nằm đúng tâm vùng 600–700자 và phân bổ cân đối cho cả 3 câu hỏi nhỏ!',
    whyWrong: '② bỏ sót ý hỏi mất nặng điểm Nội dung; ③ không chia đoạn mất điểm Cấu trúc; ④ dưới 400 chữ bị giới hạn điểm rất thấp.',
    studyTip: 'Đếm nhanh theo dòng giấy 원고지 (20 ô/dòng): 31–35 dòng = 620–700 chữ chuẩn vàng!'
  },
  {
    id: 'ex-w11-4', book: 'writing', lessonId: 'writing-11',
    examRef: 'TOPIK II · Kỳ 52 · Viết Câu 54', type: 'Câu 53–54 · Biểu đồ & Văn viết', level: 'Cấp 5',
    pattern: 'Dạng N의 중요성 (Giao tiếp — Kỳ 52)',
    stem: '상대방의 말을 끝까지 주의 깊게 듣는 (          ) 태도가 원활한 의사소통의 출발점이다.',
    translation: 'Thái độ lắng nghe chăm chú lời đối phương đến cùng là điểm xuất phát của giao tiếp suôn sẻ.',
    opts: ['경청의', '독단의', '무관심의', '비난의'], ans: 0,
    whyRight: '경청 (lắng nghe chăm chú — 傾聽) là từ vựng Hán-Hàn đắt giá nhất trong đề Giao tiếp Kỳ 52!',
    whyWrong: '② độc đoán; ③ thờ ơ; ④ chỉ trích.',
    studyTip: 'Gốc Hán: 경(傾 = nghiêng tai) + 청(聽 = nghe) = 경청 (lắng nghe sâu sắc).'
  },
  {
    id: 'ex-w11-5', book: 'writing', lessonId: 'writing-11',
    examRef: 'TOPIK II · Kỳ 64 · Viết Câu 54', type: 'Câu 53–54 · Biểu đồ & Văn viết', level: 'Cấp 5',
    pattern: 'Dạng N의 중요성 (Tuổi thanh thiếu niên — Kỳ 64)',
    stem: '청소년기는 자신의 가치관과 (          ) 형성하며 성인으로 나아가는 결정적인 시기이다.',
    translation: 'Tuổi thanh thiếu niên là giai đoạn mang tính quyết định khi hình thành giá trị quan và bản sắc cá nhân để bước vào tuổi trưởng thành.',
    opts: ['정체성을', '수익성을', '편의성을', '익명성을'], ans: 0,
    whyRight: '정체성을 형성하다 (hình thành bản sắc/nhân cách) là cụm chuẩn của đề Tuổi thanh thiếu niên (Kỳ 64!).',
    whyWrong: '② tính sinh lời; ③ tính tiện lợi; ④ tính ẩn danh.',
    studyTip: 'Cụm Cấp 6 cho giáo dục & tuổi trẻ: 가치관과 정체성을 형성하다 (hình thành giá trị quan & bản sắc).'
  },
  {
    id: 'ex-w11-6', book: 'writing', lessonId: 'writing-11',
    examRef: 'TOPIK II · Kỹ thuật Nâng điểm Ngôn ngữ (26đ)', type: 'Câu 53–54 · Biểu đồ & Văn viết', level: 'Cấp 5–6',
    pattern: 'Chống lặp từ bằng từ đồng nghĩa học thuật',
    stem: 'Nếu trong bài Câu 54 bạn đã dùng từ "중요하다" 2 lần, từ đồng nghĩa học thuật nào thay thế TỐT NHẤT ở lần thứ 3?',
    opts: ['필수적이다 / 핵심적인 역할을 한다', '진짜 좋다', '엄청 대단하다', '꽤 괜찮다'], ans: 0,
    whyRight: 'Luân phiên "중요하다 → 필수적이다 → 핵심적인 의미를 지닌다" giúp giám khảo đánh giá vốn từ Cấp 5–6 cực cao!',
    whyWrong: '②③④ toàn bộ là từ khẩu ngữ bị trừ điểm ngôn ngữ.',
    studyTip: 'Chuẩn bị sẵn bộ thay thế: 중요하다 ↔ 필수적이다 · 문제 ↔ 부작용 · 돕다 ↔ 기여하다.'
  },

  // --- WRITING 12: CHIẾN THUẬT 50 PHÚT & 5 ĐỀ THI THỬ FULL ---
  {
    id: 'ex-w12-1', book: 'writing', lessonId: 'writing-12',
    examRef: 'TOPIK II · Chiến thuật 50 Phút Phòng thi', type: 'Câu 53–54 · Biểu đồ & Văn viết', level: 'Cấp 4–5',
    pattern: 'Phân bổ thời gian chuẩn 50 phút',
    stem: 'Phân bổ thời gian 50 phút nào khoa học nhất để tối đa hóa tổng điểm Viết (100 điểm)?',
    opts: ['C51 (5p) · C52 (5p) · C53 (10p) · C54 (27p viết + 3p soát lỗi toàn bài)', 'C51 (15p) · C52 (15p) · C53 (10p) · C54 (10p)', 'Làm Câu 54 trước suốt 45 phút rồi bỏ trống C51–53', 'Viết nháp toàn bộ 1.000 chữ ra giấy nháp rồi mới chép lại'], ans: 0,
    whyRight: '5 + 5 + 10 + 30 phút khớp tỷ trọng điểm (10 + 10 + 30 + 50 = 100đ) và chừa 3 phút cuối cứu 5–8 điểm lỗi chính tả/văn nói!',
    whyWrong: '② mất 30 phút cho 20đ đầu sẽ hỏng C54; ③ bỏ C53 mất 30đ cực uổng; ④ chép lại không bao giờ kịp 50 phút!',
    studyTip: 'Chỉ lập dàn ý từ khóa (4 phút) chứ KHÔNG viết nháp cả bài Câu 54 rồi chép lại!'
  },
  {
    id: 'ex-w12-2', book: 'writing', lessonId: 'writing-12',
    examRef: 'TOPIK II · Đề Thi Thử Số 1 · Kỳ 83', type: 'Câu 53–54 · Biểu đồ & Văn viết', level: 'Cấp 5',
    pattern: 'Chốt dự báo vượt mốc (돌파할 것으로 전망된다)',
    stem: 'Đề Câu 53 ghi `[전망] 2030년 1인 가구 비율 42% 돌파 예상`. Viết lại câu chuẩn văn viết:',
    opts: ['이러한 추세가 이어진다면 2030년에는 1인 가구 비율이 42%를 돌파할 것으로 전망된다.', '2030년에는 1인 가구가 42%에 그칠 것이다.', '2030년에 1인 가구가 42%를 돌파했었다.', '2030년에는 1인 가구가 42%를 돌파합시다.'], ans: 0,
    whyRight: 'Vượt qua mốc tăng cao ("돌파 예상") → "42%를 돌파할 것으로 전망된다" chính xác 100%.',
    whyWrong: '② 그치다 dùng cho giảm/mức thấp; ③ sai thì quá khứ cho năm 2030; ④ văn nói.',
    studyTip: 'Phân biệt mốc dự báo: Tăng vượt mốc → 돌파할 것으로 | Chạm mốc → 달할 것으로 | Giảm chỉ còn → 그칠 것으로.'
  },
  {
    id: 'ex-w12-3', book: 'writing', lessonId: 'writing-12',
    examRef: 'TOPIK II · Đề Thi Thử Số 2 · Kỳ 60', type: 'Câu 51–52 · Thực dụng & Văn viết', level: 'Cấp 4–5',
    pattern: 'Tục ngữ Câu 52: 백지장도 맞들면 낫다',
    stem: '‘백지장도 맞들면 낫다’라는 속담은 아무리 쉬운 일이라도 혼자 하는 것보다 여럿이 힘을 합쳐 협력하면 훨씬 (          ).',
    translation: 'Tục ngữ "Một tờ giấy trắng cùng nâng vẫn nhẹ hơn" có nghĩa là dù việc dễ đến đâu nhưng nhiều người chung sức hợp tác vẫn dễ hơn nhiều so với làm một mình.',
    opts: ['쉽고 효율적이라는 뜻이다', '시간이 더 오래 걸린다는 뜻이다', '혼자 하는 것이 좋다는 뜻이다', '협력할 필요가 없다는 뜻이다'], ans: 0,
    whyRight: 'Ý nghĩa cốt lõi của 백지장도 맞들면 낫다 là đề cao tinh thần hợp tác (협력) giúp công việc dễ dàng, hiệu quả hơn.',
    whyWrong: '②③④ đều trái ngược hoàn toàn nghĩa câu tục ngữ.',
    studyTip: 'Tục ngữ này cũng dùng làm câu Mở bài Cấp 6 cực hay cho đề Câu 54 về Hợp tác (협력)!'
  },
  {
    id: 'ex-w12-4', book: 'writing', lessonId: 'writing-12',
    examRef: 'TOPIK II · Đề Thi Thử Số 4 · Kỳ 78', type: 'Câu 53–54 · Biểu đồ & Văn viết', level: 'Cấp 5',
    pattern: 'Chủ đề Kinh tế tuần hoàn (자원 재활용)',
    stem: '자원 고갈과 환경 오염을 막기 위해서는 한 번 쓰고 버리는 선형 경제에서 벗어나 자원을 다시 활용하는 (          ) 경제로 전환해야 한다.',
    translation: 'Để ngăn cạn kiệt tài nguyên và ô nhiễm, cần thoát khỏi kinh tế tuyến tính dùng 1 lần bỏ đi để chuyển sang kinh tế tuần hoàn tái sử dụng tài nguyên.',
    opts: ['순환', '과소비', '일회용', '파괴'], ans: 0,
    whyRight: '순환 경제 (kinh tế tuần hoàn) là khái niệm Cấp 6 chuẩn cho đề Tái chế & Đồ cũ (Kỳ 78!).',
    whyWrong: '② quá tiêu dùng; ③ dùng 1 lần; ④ phá hủy.',
    studyTip: 'Từ khóa đắt giá chủ đề Môi trường/Kinh tế: 순환 경제 (kinh tế tuần hoàn) · 탄소 중립 (trung hòa carbon).'
  },
  {
    id: 'ex-w12-5', book: 'writing', lessonId: 'writing-12',
    examRef: 'TOPIK II · Soát lỗi 3 Phút Cuối', type: 'Câu 53–54 · Biểu đồ & Văn viết', level: 'Cấp 4–5',
    pattern: 'Phát hiện câu sạch lỗi 100% trước khi nộp bài',
    stem: 'Trong 4 câu sau, câu nào SẠCH LỖI 100% chuẩn văn viết Câu 54 (không bị động kép, không văn nói, đủ tiểu từ)?',
    opts: ['개인의 실천뿐만 아니라 정부의 제도적 지원이 병행되어야 한다.', '개인의 실천뿐만 아니라 정부의 제도적 지원이 병행되어져야 한다.', '개인 실천뿐만 아니라 정부 제도적 지원 병행해야 해요.', '근데 개인의 실천과 정부의 지원이 병행되어야 한다.'], ans: 0,
    whyRight: 'Đủ tiểu từ (의, 이), bị động chuẩn (병행되다 — không lặp 어지다), đuôi văn viết (-야 한다) — chuẩn 100%!',
    whyWrong: '② lỗi bị động kép 병행되어지다 ❌; ③ thiếu tiểu từ & đuôi văn nói 해요 ❌; ④ từ khẩu ngữ 근데 ❌.',
    studyTip: 'Dành đúng 3 phút cuối rà 3 lỗi này: ① Đuôi văn nói ② Bị động kép ③ Từ viết tắt/khẩu ngữ.'
  },
  {
    id: 'ex-w12-6', book: 'writing', lessonId: 'writing-12',
    examRef: 'TOPIK II · Tổng kết 3 Cuốn', type: 'Câu 53–54 · Biểu đồ & Văn viết', level: 'Cấp 5–6',
    pattern: 'Kết hợp Ngữ pháp + Từ vựng + Khuôn Viết',
    stem: 'Câu nghị luận nào kết hợp NHUẦN NHUYỄN nhất cấu trúc trung-cao cấp (Cuốn 1), từ Hán-Hàn học thuật (Cuốn 2) và văn phong Câu 54 (Cuốn 3)?',
    opts: ['기술의 발달로 인해 생활이 편리해진 반면에 개인정보 유출과 같은 역기능도 심화되고 있다.', '기술이 좋아져서 생활이 진짜 편한데 개인정보 문제도 좀 있어요.', '기술 발달 때문에 편리해지느라고 개인정보 유출도 많아졌습니다.', '기술의 발달이 생활을 편리하게 만들는다. 그래서 조심합시다.'], ans: 0,
    whyRight: 'Kết hợp hoàn hảo -(으)로 인해 + -(으)ㄴ 반면에 (Cuốn 1), 개인정보 유출 · 역기능 · 심화되다 (Cuốn 2), và đuôi văn viết -고 있다 (Cuốn 3)!',
    whyWrong: '② văn nói 진짜/좀/있어요; ③ sai ngữ pháp -느라고 (không dùng cho nghĩa tích cực) & -습니다; ④ sai chia 만들는다 & -합시다.',
    studyTip: 'Bí quyết TOPIK Cấp 5–6 = Ngữ pháp Cuốn 1 + Từ Hán-Hàn Cuốn 2 + Khuôn văn viết Cuốn 3!'
  },
];

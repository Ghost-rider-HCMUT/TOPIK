/**
 * TOPIK II Authentic Past-Exam Practice Engine & Diagnostic Analytics
 * Covers 88 authentic TOPIK II exam questions (Kỳ 35 -> Kỳ 96 format:
 * Đọc Câu 1-2, Câu 3-4, Câu 16-18, Viết Câu 51-52, Collocation & Thành ngữ)
 * across 12 Grammar Lessons (bai-01..12) + 10 Vocab 30-Day Units (vocab-01..10),
 * plus Full Mock Exam Arena (exam.html) & Persistent Wrong-Answer Notebook.
 */
(function () {
  const STORAGE_HISTORY = 'topik_exam_history_v1';
  const STORAGE_WRONG = 'topik_exam_wrong_ids_v1';

  const EXAM_BANK = [
    // =========================================================================
    // PHẦN 1: NGỮ PHÁP TOPIK II (48 CÂU CHUẨN KỲ THI 35–96 · BÀI 01 -> BÀI 12)
    // =========================================================================

    // --- BÀI 01: BẤT QUY TẮC & ĐỊNH NGỮ ---
    {
      id: 'ex-g01-1', book: 'grammar', lessonId: 'bai-01',
      examRef: 'TOPIK II · Kỳ 47 · Đọc Câu 1', type: 'Câu 1–2 · Điền ngữ pháp', level: 'Cấp 3',
      pattern: 'Bất quy tắc ㅂ + -(으)ㄹ 것 같다',
      stem: '하늘에 구름이 많이 낀 걸 보니 곧 비가 오고 날씨가 (          ) 것 같다.',
      translation: 'Nhìn mây kéo đầy trời thế kia thì có vẻ sắp mưa và trời sẽ lạnh.',
      opts: ['춥을', '추울', '추운', '춥는'], ans: 1,
      whyRight: '춥다 thuộc bất quy tắc ㅂ: gặp nguyên âm -(으)ㄹ đổi ㅂ thành 우 rồi gắn ㄹ → 추울 것 같다 (phỏng đoán tương lai "sẽ lạnh").',
      whyWrong: '① 춥을 sai vì quên đổi ㅂ→우; ③ 추운 là thì hiện tại (không khớp "곧 sắp"); ④ 춥는 sai vì tính từ không gắn -는.',
      studyTip: 'Nhớ cụm phản xạ: 춥다→추울, 덥다→더울, 어렵다→어려울. Ngoại lệ giữ ㅂ chỉ có: 입다, 잡다, 좁다, 씹다.'
    },
    {
      id: 'ex-g01-2', book: 'grammar', lessonId: 'bai-01',
      examRef: 'TOPIK II · Kỳ 52 · Đọc Câu 2', type: 'Câu 1–2 · Điền ngữ pháp', level: 'Cấp 3',
      pattern: 'Lược bỏ ㄹ (ㄹ 탈락) + Định ngữ -는',
      stem: '요즘 사람들은 집에서 직접 (          ) 건강한 음식을 선호한다.',
      translation: 'Gần đây mọi người ưa chuộng món ăn lành mạnh tự làm tại nhà.',
      opts: ['만들는', '만드는', '만들던', '만드은'], ans: 1,
      whyRight: '만들다 có patchim ㄹ: khi gặp phụ âm ㄴ/ㅂ/ㅅ trong đuôi -는 thì ㄹ rụng bắt buộc → 만드는 (món đang/thường làm).',
      whyWrong: '① 만들는 giữ nguyên ㄹ nên sai; ③ 만들던 là quá khứ dang dở không khớp "요즘"; ④ 만드은 sai hình thái.',
      studyTip: 'Gặp động từ gốc ㄹ (살다, 알다, 만들다, 팔다) + ㄴ/ㅂ/ㅅ → luôn xóa ㄹ: 사는, 아는, 만드는, 파는.'
    },
    {
      id: 'ex-g01-3', book: 'grammar', lessonId: 'bai-01',
      examRef: 'TOPIK II · Kỳ 60 · Đọc Câu 1', type: 'Câu 1–2 · Điền ngữ pháp', level: 'Cấp 3–4',
      pattern: 'Bất quy tắc ㄷ / ㅅ / 르',
      stem: '약을 꾸준히 먹었더니 며칠 만에 감기가 말끔히 (          ).',
      translation: 'Vì uống thuốc đều đặn nên chỉ sau vài ngày bệnh cảm đã khỏi hẳn.',
      opts: ['나았어요', '났어요', '낫았어요', '나었어요'], ans: 0,
      whyRight: '낫다 (khỏi bệnh) là bất quy tắc ㅅ: gặp nguyên âm -아/어 thì rụng ㅅ nhưng KHÔNG gộp nguyên âm → 나아요 / 나았어요.',
      whyWrong: '② 났어요 là quá khứ của 나다 (xảy ra/mọc ra), bẫy rất hay nhầm trong TOPIK!; ③ 낫았어요 quên bỏ ㅅ; ④ sai hòa âm nguyên âm (ㅏ đi với 아).',
      studyTip: 'Phân biệt cặp vàng: 낫다 (khỏi bệnh) → 나았어요 ≠ 나다 (xảy ra) → 났어요.'
    },
    {
      id: 'ex-g01-4', book: 'grammar', lessonId: 'bai-01',
      examRef: 'TOPIK II · Kỳ 64 · Viết Câu 51', type: 'Câu 51–52 · Văn viết', level: 'Cấp 4',
      pattern: 'Định ngữ hiện tại với 있다/없다',
      stem: '이번 주말에 열리는 박람회에 관심이 (          ) 분은 누구나 무료로 입장할 수 있습니다.',
      translation: 'Bất kỳ ai quan tâm đến hội chợ tổ chức cuối tuần này đều có thể vào cửa miễn phí.',
      opts: ['있은', '있는', '있을', '있던'], ans: 1,
      whyRight: 'Dù mang nghĩa tính từ nhưng 있다/없다 (và các từ đuôi -있다/-없다 như 재미있다, 맛있다) luôn chia định ngữ hiện tại là -는 → 관심이 있는 분.',
      whyWrong: '① 있은 KHÔNG tồn tại trong tiếng Hàn; ③ 있을 là tương lai giả định không tự nhiên ở thông báo; ④ 있던 chỉ quá khứ.',
      studyTip: 'Mọi từ kết thúc bằng 있다/없다 ở định ngữ hiện tại đều gắn -는: 있는, 없는, 재미있는, 의미 있는.'
    },

    // --- BÀI 02: PHỎNG ĐOÁN (추측) ---
    {
      id: 'ex-g02-1', book: 'grammar', lessonId: 'bai-02',
      examRef: 'TOPIK II · Kỳ 35 · Đọc Câu 1', type: 'Câu 1–2 · Điền ngữ pháp', level: 'Cấp 3–4',
      pattern: '-나 보다 / -(으)ㄴ가 보다',
      stem: '창밖을 보니 사람들이 모두 두꺼운 외투를 입고 다니는 걸 보니 날씨가 꽤 (          ).',
      translation: 'Nhìn ra ngoài cửa sổ thấy ai cũng mặc áo khoác dày, chắc trời khá lạnh.',
      opts: ['추운가 보다', '춥나 보다', '추울 테니까', '추웠을 텐데'], ans: 0,
      whyRight: '추운가 보다 dùng cho TÍNH TỪ hiện tại (춥다 → 추운가 보다) để phỏng đoán dựa trên dấu hiệu mắt thấy ("mọi người mặc áo dày").',
      whyWrong: '② 춥나 보다 sai vì -나 보다 dùng cho động từ hoặc quá khứ (tính từ hiện tại chuẩn là -(으)ㄴ가 보다); ③ -테니까 đòi mệnh lệnh vế 2; ④ sai thì.',
      studyTip: 'Nhớ mẹo: Có dấu hiệu "-(으)ㄴ/는 걸 보니" → 90% đi với -나 보다 (V) / -(으)ㄴ가 보다 (A) / 모양이다.'
    },
    {
      id: 'ex-g02-2', book: 'grammar', lessonId: 'bai-02',
      examRef: 'TOPIK II · Kỳ 52 · Đọc Câu 3', type: 'Câu 3–4 · Đồng nghĩa', level: 'Cấp 4',
      pattern: '-(으)ㄴ/는 모양이다 ≈ -나 보다',
      stem: '방에 불이 꺼져 있는 걸 보니 동생이 벌써 <u>잠든 모양이다</u>.',
      translation: 'Thấy phòng tắt đèn rồi, có vẻ em tôi đã ngủ mất rồi.',
      opts: ['잠들 테니까', '잠들었나 보다', '잠들 수밖에 없다', '잠들기 마련이다'], ans: 1,
      whyRight: '-(으)ㄴ 모양이다 và -았/었나 보다 đều diễn tả phỏng đoán có căn cứ khách quan (nhìn thấy phòng tắt đèn).',
      whyWrong: '① ý chí/đề nghị; ③ đành phải; ④ quy luật tất yếu — hoàn toàn lệch sắc thái phỏng đoán.',
      studyTip: 'Cặp đồng nghĩa kinh điển Câu 3–4: -(으)ㄴ/는 모양이다 ↔ -나 보다 / -(으)ㄴ가 보다.'
    },
    {
      id: 'ex-g02-3', book: 'grammar', lessonId: 'bai-02',
      examRef: 'TOPIK II · Kỳ 60 · Đọc Câu 2', type: 'Câu 1–2 · Điền ngữ pháp', level: 'Cấp 4',
      pattern: '-(으)ㄹ 텐데',
      stem: '장시간 비행기를 타고 오느라 많이 (          ) 오늘은 푹 쉬도록 하세요.',
      translation: 'Đi máy bay đường dài chắc bạn mệt lắm rồi, hôm nay hãy nghỉ ngơi cho khỏe nhé.',
      opts: ['피곤할 텐데', '피곤할 테니까', '피곤하나 봐서', '피곤할 뻔해서'], ans: 0,
      whyRight: '-(으)ㄹ 텐데 phỏng đoán chắc chắn tình trạng của người nghe ("chắc mệt lắm") rồi mở nền đưa ra lời khuyên/quan tâm ở vế sau.',
      whyWrong: '② -테니까 thường diễn tả ý chí của người nói làm vế 1; ③ -나 봐서 không tự nhiên trước mệnh lệnh; ④ -ㄹ 뻔하다 nghĩa "suýt nữa".',
      studyTip: 'Thấy vế 1 phỏng đoán cảm giác người nghe + vế 2 khuyên nhủ/lo lắng → chọn ngay -(으)ㄹ 텐데.'
    },
    {
      id: 'ex-g02-4', book: 'grammar', lessonId: 'bai-02',
      examRef: 'TOPIK II · Kỳ 83 · Đọc Câu 4', type: 'Câu 3–4 · Đồng nghĩa', level: 'Cấp 4',
      pattern: '-(으)ㄹ지도 모르다 ≈ -(으)ㄹ 수도 있다',
      stem: '오후부터 태풍이 북상하면서 비행기 운항이 <u>취소될지도 모른다</u>.',
      translation: 'Từ chiều bão di chuyển lên phía Bắc nên chuyến bay biết đâu có thể bị hủy.',
      opts: ['취소될 수도 있다', '취소될 리가 없다', '취소될 뿐만 아니라', '취소될 뻔했다'], ans: 0,
      whyRight: '-(으)ㄹ지도 모르다 (biết đâu có thể) đồng nghĩa trực tiếp với -(으)ㄹ 수도 있다 (có khả năng xảy ra).',
      whyWrong: '② -ㄹ 리가 없다 (không đời nào — trái nghĩa!); ③ không những... mà còn; ④ suýt nữa (đã qua).',
      studyTip: 'Cặp đồng nghĩa hay thi: -(으)ㄹ지도 모르다 ↔ -(으)ㄹ 수도 있다 ↔ -(으)ㄹ 가능성이 있다.'
    },

    // --- BÀI 03: TƯƠNG PHẢN & NHƯỢNG BỘ ---
    {
      id: 'ex-g03-1', book: 'grammar', lessonId: 'bai-03',
      examRef: 'TOPIK II · Kỳ 41 · Đọc Câu 2', type: 'Câu 1–2 · Điền ngữ pháp', level: 'Cấp 4',
      pattern: '-더라도 (Nhượng bộ giả định)',
      stem: '아무리 바쁘고 시간이 (          ) 건강을 위해 하루 30분은 꼭 운동해야 한다.',
      translation: 'Cho dù bận rộn và không có thời gian đến mấy, vì sức khỏe vẫn phải tập thể dục 30 phút mỗi ngày.',
      opts: ['없더라도', '없는데도', '없는 반면에', '없길래'], ans: 0,
      whyRight: 'Phó từ "아무리" (dù đến mấy) + tình huống giả định chung luôn bắt cặp chuẩn với -더라도 (hoặc -아/어도).',
      whyWrong: '② -는데도 dùng cho sự thật cụ thể đã/đang diễn ra, không đi với 아무리; ③ -는 반면에 là đối chiếu 2 chủ thể; ④ -길래 là nguyên nhân.',
      studyTip: 'Thấy "아무리 ..." trong đề thi Đọc → loại ngay -는데도, khóa chặt -더라도 / -아/어도!'
    },
    {
      id: 'ex-g03-2', book: 'grammar', lessonId: 'bai-03',
      examRef: 'TOPIK II · Kỳ 52 · Đọc Câu 16', type: 'Câu 16–18 · Mạch văn', level: 'Cấp 4–5',
      pattern: '-(으)ㄴ/는 반면에',
      stem: '온라인 강의는 시간과 장소에 구애받지 않는다는 장점이 있다. (          ) 학습자의 의지가 약하면 집중하기 어렵다는 단점도 존재한다.',
      translation: 'Học trực tuyến có ưu điểm không bị giới hạn thời gian địa điểm. Ngược lại, cũng tồn tại nhược điểm khó tập trung nếu ý chí yếu.',
      opts: ['그에 반해', '그뿐만 아니라', '그 결과', '그 덕분에'], ans: 0,
      whyRight: 'Câu 1 nêu 장점 (ưu điểm), câu 2 nêu 단점 (nhược điểm) → cần từ nối đối lập "그에 반해 / 반면에" (ngược lại).',
      whyWrong: '② 그뿐만 아니라 (hơn nữa — phải cùng chiều); ③ 그 결과 (kết quả là); ④ 그 덕분에 (nhờ đó — tích cực).',
      studyTip: 'Cấu trúc vàng Câu 54 & Đọc 16–18: 장점(ưu) ↔ 반면에 / 그에 반해 ↔ 단점(nhược).'
    },
    {
      id: 'ex-g03-3', book: 'grammar', lessonId: 'bai-03',
      examRef: 'TOPIK II · Kỳ 64 · Đọc Câu 4', type: 'Câu 3–4 · Đồng nghĩa', level: 'Cấp 5–6',
      pattern: '-(으)ㅁ에도 불구하고 ≈ -(으)ㄴ/는데도',
      stem: '주변의 강한 <u>반대에도 불구하고</u> 그는 끝내 자신의 꿈을 포기하지 않았다.',
      translation: 'Bất chấp sự phản đối kịch liệt từ xung quanh, cuối cùng anh ấy vẫn không từ bỏ ước mơ.',
      opts: ['반대가 있었는데도', '반대가 있었기 때문에', '반대가 있을수록', '반대가 있었더라면'], ans: 0,
      whyRight: 'N + 에도 불구하고 (bất chấp...) là dạng văn viết trang trọng tương đương với -(으)ㄴ/는데도 (mặc dù sự thật là... nhưng vẫn).',
      whyWrong: '② vì (nguyên nhân); ③ càng... càng; ④ giá như (giả định trái thực tế).',
      studyTip: 'Khi làm Câu 54 muốn nâng điểm từ Cấp 4 lên Cấp 5–6, hãy nâng cấp -는데도 thành -(으)ㅁ에도 불구하고!'
    },
    {
      id: 'ex-g03-4', book: 'grammar', lessonId: 'bai-03',
      examRef: 'TOPIK II · Kỳ 83 · Đọc Câu 2', type: 'Câu 1–2 · Điền ngữ pháp', level: 'Cấp 4',
      pattern: '-기는 하지만',
      stem: '새로 나온 스마트폰은 기능이 매우 다양하(          ) 가격이 너무 비싸서 구매를 망설이고 있다.',
      translation: 'Chiếc smartphone mới ra tuy tính năng rất đa dạng nhưng giá quá đắt nên tôi đang do dự mua.',
      opts: ['기는 하지만', '느라고', '기만 하면', '도록'], ans: 0,
      whyRight: '-기는 하지만 thừa nhận vế 1 ("đúng là tính năng đa dạng") rồi lật sang mặt hạn chế vế 2 ("nhưng giá quá đắt").',
      whyWrong: '② -느라고 chỉ dùng cho động từ hành động; ③ hễ cứ... là; ④ sao cho/đến mức.',
      studyTip: 'Khi thấy "thừa nhận điểm cộng rồi nêu điểm trừ khiến do dự" → dùng -기는 하지만.'
    },

    // --- BÀI 04: NGUYÊN NHÂN & LÝ DO ---
    {
      id: 'ex-g04-1', book: 'grammar', lessonId: 'bai-04',
      examRef: 'TOPIK II · Kỳ 36 · Đọc Câu 1', type: 'Câu 1–2 · Điền ngữ pháp', level: 'Cấp 3–4',
      pattern: '-느라고 vs -는 바람에',
      stem: '어젯밤 늦게까지 시험 공부를 (          ) 아침에 알람 소리를 못 듣고 지각했다.',
      translation: 'Vì mải ôn thi đến tận khuya hôm qua nên sáng tôi không nghe thấy báo thức và bị trễ.',
      opts: ['하느라고', '했느라고', '하는 바람에', '한 덕분에'], ans: 0,
      whyRight: 'Hành động có chủ ý của cùng chủ ngữ (S1 = S2 = tôi) gây hậu quả tiêu cực (trễ) → -느라고. Tuyệt đối KHÔNG chia quá khứ trước -느라고!',
      whyWrong: '② 했느라고 là BẪY KINH ĐIỂN TOPIK (cấm 았/었 trước -느라고); ③ -는 바람에 dùng cho biến cố bất ngờ ngoài ý muốn; ④ 덕분에 chỉ dùng cho kết quả tốt.',
      studyTip: '3 Luật thép của -느라고: ① Chỉ Động từ ② S1 = S2 ③ CẤM 았/었 trước nó.'
    },
    {
      id: 'ex-g04-2', book: 'grammar', lessonId: 'bai-04',
      examRef: 'TOPIK II · Kỳ 47 · Đọc Câu 2', type: 'Câu 1–2 · Điền ngữ pháp', level: 'Cấp 4',
      pattern: '-는 바람에 (Biến cố bất ngờ)',
      stem: '출근길에 갑자기 지하철이 (          ) 중요한 회의에 늦고 말았다.',
      translation: 'Trên đường đi làm bỗng dưng tàu điện ngầm gặp sự cố nên tôi đã trễ mất cuộc họp quan trọng.',
      opts: ['고장 나는 바람에', '고장 나느라고', '고장 난 덕분에', '고장 나길래'], ans: 0,
      whyRight: 'Sự cố bất ngờ ("갑자기"), khác chủ ngữ (S1 = tàu điện ≠ S2 = tôi), kết quả tiêu cực ở quá khứ → -는 바람에.',
      whyWrong: '② -느라고 cấm khác chủ ngữ & không dùng cho sự cố ngoài ý muốn; ③ 덕분에 chỉ dùng kết quả tốt; ④ -길래 không dùng khi vế 2 là hậu quả bị động/lỡ mất.',
      studyTip: 'Nhận diện siêu nhanh: thấy "갑자기 + sự cố ngoài ý muốn + hậu quả xấu quá khứ" → -는 바람에!'
    },
    {
      id: 'ex-g04-3', book: 'grammar', lessonId: 'bai-04',
      examRef: 'TOPIK II · Kỳ 60 · Đọc Câu 3', type: 'Câu 3–4 · Đồng nghĩa', level: 'Cấp 4',
      pattern: '-(으)ㄴ/는 탓에 ≈ -기 때문에 (-)',
      stem: '올해는 가뭄이 오래 <u>지속된 탓에</u> 농산물 가격이 크게 올랐다.',
      translation: 'Năm nay tại hạn hán kéo dài nên giá nông sản đã tăng mạnh.',
      opts: ['지속되었기 때문에', '지속된 덕분에', '지속되는 반면에', '지속될 뿐더러'], ans: 0,
      whyRight: '-(으)ㄴ 탓에 diễn tả nguyên nhân tiêu cực/đổ lỗi, đồng nghĩa về mặt nhân quả với -았/었기 때문에.',
      whyWrong: '② 덕분에 là tích cực (sai sắc thái khi giá tăng do hạn hán); ③ ngược lại; ④ không những mà còn.',
      studyTip: 'So sánh cặp đôi: Kết quả TỐT → 덕분에 | Kết quả XẤU (đổ lỗi) → 탓에.'
    },
    {
      id: 'ex-g04-4', book: 'grammar', lessonId: 'bai-04',
      examRef: 'TOPIK II · Kỳ 64 · Viết Câu 52', type: 'Câu 51–52 · Văn viết', level: 'Cấp 4–5',
      pattern: '-(으)로 인해 (Văn viết trang trọng)',
      stem: '최근 급격한 기후 변화(          ) 전 세계 곳곳에서 이상 기온 현상이 나타나고 있다.',
      translation: 'Gần đây do biến đổi khí hậu đột ngột nên hiện tượng thời tiết cực đoan đang xuất hiện khắp thế giới.',
      opts: ['로 인해', '길래', '느라고', ' 덕분에'], ans: 0,
      whyRight: 'N + (으)로 인해 là cấu trúc nguyên nhân học thuật chuẩn mực của báo chí và bài viết TOPIK II Câu 52–54.',
      whyWrong: '② -길래 là văn nói hội thoại & gắn sau V/A; ③ -느라고 gắn sau V; ④ 덕분에 mang nghĩa biết ơn tích cực.',
      studyTip: 'Ghi nhớ khuôn Câu 53–54: "Danh từ + (으)로 인해 + kết quả khách quan".'
    },

    // --- BÀI 05: ĐIỀU KIỆN, GIẢ ĐỊNH & MỞ RỘNG ---
    {
      id: 'ex-g05-1', book: 'grammar', lessonId: 'bai-05',
      examRef: 'TOPIK II · Kỳ 41 · Đọc Câu 1', type: 'Câu 1–2 · Điền ngữ pháp', level: 'Cấp 3–4',
      pattern: '-(으)ㄹ 뿐만 아니라',
      stem: '독서는 지식을 쌓는 데 도움이 (          ) 사고력과 공감 능력도 길러 준다.',
      translation: 'Đọc sách không chỉ giúp tích lũy kiến thức mà còn rèn luyện tư duy và khả năng đồng cảm.',
      opts: ['될 뿐만 아니라', '되는 반면에', '되더라도', '되느라고'], ans: 0,
      whyRight: '2 vế cùng liệt kê lợi ích của đọc sách + vế 2 có trợ từ "도" (cũng) → -(으)ㄹ 뿐만 아니라.',
      whyWrong: '② ngược lại (trái chiều); ③ cho dù; ④ mải làm (tiêu cực).',
      studyTip: 'Dấu hiệu nhận biết vàng: Vế 1 (+) + Vế 2 (+ và có 도) → -(으)ㄹ 뿐만 아니라.'
    },
    {
      id: 'ex-g05-2', book: 'grammar', lessonId: 'bai-05',
      examRef: 'TOPIK II · Kỳ 52 · Đọc Câu 4', type: 'Câu 3–4 · Đồng nghĩa', level: 'Cấp 4–5',
      pattern: '-(으)ㄹ 수밖에 없다 ≈ 다른 방법이 없다',
      stem: '폭설로 도로가 완전히 통제되어 일정을 <u>연기할 수밖에 없었다</u>.',
      translation: 'Vì tuyết rơi dày khiến đường bị phong tỏa hoàn toàn nên đành phải hoãn lịch trình.',
      opts: ['연기하는 것 외에 방법이 없었다', '연기할 리가 없었다', '연기할 뻔했다', '연기할 필요가 없었다'], ans: 0,
      whyRight: '-(으)ㄹ 수밖에 없다 (đành phải) đồng nghĩa hoàn toàn với "không còn cách nào khác ngoài việc..." (외에 방법이 없다).',
      whyWrong: '② không đời nào hoãn; ③ suýt nữa hoãn; ④ không cần hoãn.',
      studyTip: 'Trong Câu 3–4, thấy "밖에 없다" hãy quét ngay đáp án chứa "다른 방법이 없다 / 어쩔 수 없이".'
    },
    {
      id: 'ex-g05-3', book: 'grammar', lessonId: 'bai-05',
      examRef: 'TOPIK II · Kỳ 60 · Đọc Câu 2', type: 'Câu 1–2 · Điền ngữ pháp', level: 'Cấp 4',
      pattern: '-거든 (Điều kiện nối câu)',
      stem: '혹시 행사 당일에 변동 사항이 (          ) 즉시 담당자에게 연락해 주시기 바랍니다.',
      translation: 'Nếu lỡ có thay đổi nào vào ngày tổ chức sự kiện thì xin vui lòng liên hệ ngay cho người phụ trách.',
      opts: ['생기거든', '생기거든요', '생기는 바람에', '생기곤'], ans: 0,
      whyRight: '-거든 đứng giữa câu diễn tả điều kiện giả định và BẮT BUỘC đi với vế 2 là mệnh lệnh/đề nghị ("연락해 주시기 바랍니다").',
      whyWrong: '② -거든요 là đuôi kết thúc câu giải thích lý do; ③ vì bất ngờ (quá khứ); ④ thường hay.',
      studyTip: 'Phân biệt cực kỹ: -거든 (giữa câu = Nếu... thì hãy...) ≠ -거든요 (cuối câu = Bởi vì... đấy).'
    },
    {
      id: 'ex-g05-4', book: 'grammar', lessonId: 'bai-05',
      examRef: 'TOPIK II · Kỳ 91 · Đọc Câu 17', type: 'Câu 16–18 · Mạch văn', level: 'Cấp 5',
      pattern: '-(으)ㄴ/는 한',
      stem: '근본적인 원인을 해결하지 (          ) 비슷한 사회 문제는 앞으로도 계속 반복될 것이다.',
      translation: 'Chừng nào chưa giải quyết nguyên nhân gốc rễ thì các vấn đề xã hội tương tự vẫn sẽ tiếp tục lặp lại.',
      opts: ['않는 한', '않기만 하면', '않는 반면에', '않고서야'], ans: 0,
      whyRight: '-(으)ㄴ/는 한 (chừng nào mà / miễn là) kết hợp phủ định "하지 않는 한" mang nghĩa "trừ khi / chừng nào chưa giải quyết thì...".',
      whyWrong: '② chỉ cần không làm là lặp lại (lệch sắc thái điều kiện giới hạn); ③ ngược lại; ④ không đúng cấu trúc.',
      studyTip: 'Cụm ăn điểm tuyệt đối ở Câu 54: "~하지 않는 한 ~할 것이다" (Chừng nào chưa... thì vẫn sẽ...).'
    },

    // --- BÀI 06: MỤC ĐÍCH, BIẾN ĐỔI & QUY LUẬT ---
    {
      id: 'ex-g06-1', book: 'grammar', lessonId: 'bai-06',
      examRef: 'TOPIK II · Kỳ 37 · Đọc Câu 1', type: 'Câu 1–2 · Điền ngữ pháp', level: 'Cấp 3–4',
      pattern: '-도록 vs -(으)려고',
      stem: '외국인 관광객도 쉽게 길을 찾을 수 (          ) 표지판을 다국어로 교체했다.',
      translation: 'Để du khách nước ngoài cũng có thể tìm đường dễ dàng, họ đã thay biển chỉ dẫn bằng đa ngôn ngữ.',
      opts: ['있도록', '있으려고', '있느라고', '있곤'], ans: 0,
      whyRight: 'Chủ ngữ vế 1 (du khách nước ngoài) ≠ chủ ngữ vế 2 (chính quyền/họ) → bắt buộc dùng -도록 (sao cho), KHÔNG dùng -(으)려고.',
      whyWrong: '② -(으)려고 đòi S1 = S2 và không gắn sau 있-; ③ nguyên nhân tiêu cực; ④ thói quen.',
      studyTip: 'Quy tắc vàng: Thấy "-지 않도록 / 수 있도록" hoặc S1 ≠ S2 → luôn chọn -도록!'
    },
    {
      id: 'ex-g06-2', book: 'grammar', lessonId: 'bai-06',
      examRef: 'TOPIK II · Kỳ 52 · Đọc Câu 3', type: 'Câu 3–4 · Đồng nghĩa', level: 'Cấp 4–5',
      pattern: '-기 마련이다 ≈ 당연하다',
      stem: '누구나 처음 해 보는 일 앞에서는 실수를 <u>하기 마련이다</u>.',
      translation: 'Bất kỳ ai trước việc lần đầu tiên làm cũng đương nhiên sẽ mắc sai lầm.',
      opts: ['하는 것이 당연하다', '할 수 있을 리 없다', '하지 않을 수 있다', '하는 척한다'], ans: 0,
      whyRight: '-기 마련이다 (ắt hẳn / đương nhiên là quy luật) đồng nghĩa chuẩn xác với "하는 것이 당연하다".',
      whyWrong: '② không thể nào làm; ③ có thể không làm; ④ giả vờ làm.',
      studyTip: 'Gặp "-기 마련이다" trong Câu 3–4 → tìm ngay đáp án có "당연하다 / 자연스럽다".'
    },
    {
      id: 'ex-g06-3', book: 'grammar', lessonId: 'bai-06',
      examRef: 'TOPIK II · Kỳ 64 · Đọc Câu 2', type: 'Câu 1–2 · Điền ngữ pháp', level: 'Cấp 3–4',
      pattern: '-게 되다 (Biến đổi khách quan)',
      stem: '우연히 참가한 봉사 활동을 계기로 환경 보호에 깊은 관심을 (          ).',
      translation: 'Lấy hoạt động tình nguyện tình cờ tham gia làm bước ngoặt, tôi đã trở nên quan tâm sâu sắc đến bảo vệ môi trường.',
      opts: ['갖게 되었다', '갖고 말았다', '갖는 편이다', '갖곤 한다'], ans: 0,
      whyRight: '-게 되다 diễn tả sự chuyển biến trạng thái một cách tự nhiên/khách quan nhờ một cơ duyên ("계기로").',
      whyWrong: '② -고 말았다 mang sắc thái tiếc nuối; ③ thuộc diện/tương đối; ④ thói quen lặp lại.',
      studyTip: 'Cụm đi liền của đề Đọc/Viết: "N을/를 계기로 + V-게 되었다" (Nhờ bước ngoặt... mà đã trở nên...).'
    },
    {
      id: 'ex-g06-4', book: 'grammar', lessonId: 'bai-06',
      examRef: 'TOPIK II · Kỳ 83 · Đọc Câu 3', type: 'Câu 3–4 · Đồng nghĩa', level: 'Cấp 4',
      pattern: '-곤 하다 (Thói quen lặp lại)',
      stem: '예전에는 스트레스가 쌓일 때마다 한강 변을 혼자 <u>걷곤 했다</u>.',
      translation: 'Trước kia mỗi khi căng thẳng tích tụ tôi vẫn thường đi bộ một mình dọc bờ sông Hàn.',
      opts: ['자주 걸었다', '한 번 걸어 봤다', '걸을 뻔했다', '걸을 수밖에 없었다'], ans: 0,
      whyRight: '-곤 했다 diễn tả hành động lặp đi lặp lại nhiều lần như thói quen trong quá khứ ≈ 자주 걸었다.',
      whyWrong: '② chỉ 1 lần (trái bản chất lặp lại của -곤 하다); ③ suýt nữa; ④ đành phải.',
      studyTip: 'Lưu ý bẫy: -곤 하다 TUYỆT ĐỐI không dùng với sự việc xảy ra đúng 1 lần (như kết hôn, sinh ra, tốt nghiệp).'
    },

    // --- BÀI 07: THỜI GIAN, TIẾN TRÌNH & TRẠNG THÁI ---
    {
      id: 'ex-g07-1', book: 'grammar', lessonId: 'bai-07',
      examRef: 'TOPIK II · Kỳ 35 · Đọc Câu 2', type: 'Câu 1–2 · Điền ngữ pháp', level: 'Cấp 3–4',
      pattern: '-(으)ㄴ 채로 (Giữ nguyên trạng thái)',
      stem: '너무 피곤해서 집에 들어오자마자 화장도 지우지 (          ) 잠이 들어 버렸다.',
      translation: 'Vì quá mệt nên vừa về đến nhà tôi đã ngủ thiếp đi trong trạng thái còn chưa tẩy trang.',
      opts: ['않은 채로', '않는 길에', '않자마자', '않는 도중에'], ans: 0,
      whyRight: '-(으)ㄴ 채로 diễn tả việc giữ nguyên trạng thái trước đó ("chưa tẩy trang") trong lúc thực hiện hành động sau ("ngủ thiếp đi").',
      whyWrong: '② -는 길에 chỉ đi với động từ di chuyển; ③ ngay sau khi không...; ④ đang giữa chừng.',
      studyTip: 'Bộ đôi hay thi: 신발을 신은 채로 (vẫn đi giày), 불을 켠 채로 (vẫn bật đèn), 안경을 쓴 채로 (vẫn đeo kính).'
    },
    {
      id: 'ex-g07-2', book: 'grammar', lessonId: 'bai-07',
      examRef: 'TOPIK II · Kỳ 47 · Đọc Câu 1', type: 'Câu 1–2 · Điền ngữ pháp', level: 'Cấp 3–4',
      pattern: '-다가 vs -았/었다가',
      stem: '도서관에 (          ) 지갑을 놓고 온 것이 생각나서 집으로 되돌아왔다.',
      translation: 'Đang trên đường đến thư viện thì nhớ ra để quên ví nên tôi quay ngược về nhà.',
      opts: ['가다가', '갔다가', '가는 채로', '갈 뻔하다가'], ans: 0,
      whyRight: 'Chưa đến nơi (đang đi giữa chừng ~50%) thì nhớ ra và đổi hướng → dùng -다가 (가다가).',
      whyWrong: '② 갔다가 nghĩa là đã ĐẾN HẲN thư viện (100%) rồi mới về — không khớp mạch "đang đi thì quay lại"; ③④ sai ngữ pháp.',
      studyTip: 'Phân biệt nhanh: 가다가 = đang đi giữa đường | 갔다가 = đã tới nơi xong xuôi rồi quay về.'
    },
    {
      id: 'ex-g07-3', book: 'grammar', lessonId: 'bai-07',
      examRef: 'TOPIK II · Kỳ 60 · Đọc Câu 4', type: 'Câu 3–4 · Đồng nghĩa', level: 'Cấp 4',
      pattern: '-(으)ㄹ 뻔하다 ≈ 하마터면',
      stem: '빙판길에 미끄러져서 하마터면 크게 <u>다칠 뻔했다</u>.',
      translation: 'Trượt chân trên đường băng suýt chút nữa thì tôi đã bị thương nặng.',
      opts: ['다치지는 않았지만 위험했다', '결국 크게 다치고 말았다', '일부러 다친 척했다', '다칠 수밖에 없었다'], ans: 0,
      whyRight: '-(으)ㄹ 뻔했다 nghĩa là "suýt nữa thì bị thương, nhưng thực tế KHÔNG bị" → khớp hoàn toàn với "다치지는 않았지만 위험했다".',
      whyWrong: '② cuối cùng đã bị thương (trái thực tế!); ③ giả vờ; ④ đành phải.',
      studyTip: 'Ghi nhớ: -(으)ㄹ 뻔했다 = Kết quả thực tế là CHƯA XẢY RA (may mắn thoát nạn).'
    },
    {
      id: 'ex-g07-4', book: 'grammar', lessonId: 'bai-07',
      examRef: 'TOPIK II · Kỳ 83 · Đọc Câu 1', type: 'Câu 1–2 · Điền ngữ pháp', level: 'Cấp 4',
      pattern: '-는 도중에 (Gián đoạn giữa chừng)',
      stem: '온라인으로 중요한 발표를 (          ) 갑자기 인터넷 연결이 끊겨 당황했다.',
      translation: 'Đang thuyết trình trực tuyến giữa chừng thì đột nhiên mất kết nối mạng nên tôi rất lúng túng.',
      opts: ['하는 도중에', '하는 길에', '한 채로', '하자마자'], ans: 0,
      whyRight: '-는 도중에 diễn tả một sự cố đột ngột chen ngang khi hành động chính đang diễn ra giữa chừng.',
      whyWrong: '② -는 길에 chỉ dùng với động từ di chuyển; ③ giữ nguyên trạng thái; ④ ngay sau khi xong.',
      studyTip: 'Mẹo: Thấy "đang họp / đang ăn / đang thuyết trình + 갑자기 sự cố" → chọn -는 도중에.'
    },

    // --- BÀI 08: TRÍCH DẪN GIÁN TIẾP (간접화법) ---
    {
      id: 'ex-g08-1', book: 'grammar', lessonId: 'bai-08',
      examRef: 'TOPIK II · Kỳ 36 · Đọc Câu 2', type: 'Câu 1–2 · Điền ngữ pháp', level: 'Cấp 3–4',
      pattern: 'Trích dẫn mệnh lệnh -(으)라고 하다 & 주다→달라고',
      stem: '선생님께서 학생들에게 내일까지 보고서를 이메일로 (          ) 하셨다.',
      translation: 'Thầy giáo bảo học sinh hãy nộp báo cáo qua email trước ngày mai.',
      opts: ['제출하라고', '제출한다고', '제출하자고', '제출하냐고'], ans: 0,
      whyRight: 'Câu gốc là mệnh lệnh ("내일까지 제출하세요") → trích dẫn mệnh lệnh chuẩn là -(으)라고 하다 (제출하라고 하셨다).',
      whyWrong: '② -ㄴ다고 (trần thuật); ③ -자고 (rủ rê "chúng ta cùng..."); ④ -냐고 (câu hỏi).',
      studyTip: 'Bảng 4 đuôi trích dẫn: Trần thuật -ㄴ/는다고 · Hỏi -냐고 · Mệnh lệnh -(으)라고 · Rủ rê -자고.'
    },
    {
      id: 'ex-g08-2', book: 'grammar', lessonId: 'bai-08',
      examRef: 'TOPIK II · Kỳ 52 · Đọc Câu 1', type: 'Câu 1–2 · Điền ngữ pháp', level: 'Cấp 4',
      pattern: 'Bẫy 주다 → 달라고 vs 주라고',
      stem: '동생이 나에게 생일 선물로 새 운동화를 사 (          ) 졸랐다.',
      translation: 'Em trai năn nỉ tôi mua cho nó đôi giày thể thao mới làm quà sinh nhật.',
      opts: ['달라고', '주라고', '준다고', '주자고'], ans: 0,
      whyRight: 'Người nhận quà chính là người nói câu gốc (em trai xin cho CHÍNH NÓ) → bắt buộc đổi 주다 thành 달라고!',
      whyWrong: '② 주라고 chỉ dùng khi người nhận là NGƯỜI THỨ 3 (vd: "mua cho mẹ đi"); ③ trần thuật; ④ rủ rê.',
      studyTip: 'Bẫy TOPIK kinh điển: Xin cho CHÍNH người nói → 달라고 | Bảo đưa cho NGƯỜI THỨ 3 → 주라고.'
    },
    {
      id: 'ex-g08-3', book: 'grammar', lessonId: 'bai-08',
      examRef: 'TOPIK II · Kỳ 64 · Đọc Câu 3', type: 'Câu 3–4 · Đồng nghĩa', level: 'Cấp 4',
      pattern: 'Rút gọn -대요 / -래요 / -재요 / -냬요',
      stem: '민수 씨가 이번 주 금요일에 다 같이 저녁을 <u>먹재요</u>.',
      translation: 'Minsu rủ thứ Sáu tuần này cả nhóm cùng đi ăn tối đấy.',
      opts: ['먹자고 해요', '먹는다고 해요', '먹으라고 해요', '먹냐고 해요'], ans: 0,
      whyRight: '-재요 là dạng rút gọn trong hội thoại của -자고 해요 (rủ rê "cùng ăn nhé").',
      whyWrong: '② -대요 (trần thuật); ③ -래요 (mệnh lệnh); ④ -냬요 (câu hỏi).',
      studyTip: 'Nhớ mẹo 4 chữ cái cuối: -다고→-대요 | -라고→-래요 | -자고→-재요 | -냐고→-냬요.'
    },
    {
      id: 'ex-g08-4', book: 'grammar', lessonId: 'bai-08',
      examRef: 'TOPIK II · Kỳ 83 · Viết Câu 52', type: 'Câu 51–52 · Văn viết', level: 'Cấp 5',
      pattern: 'Định ngữ trích dẫn -(ㄴ/는)다는 / -(이)라는',
      stem: '전문가들은 규칙적인 수면이 기억력 향상에 큰 효과가 (          ) 연구 결과를 발표했다.',
      translation: 'Các chuyên gia đã công bố kết quả nghiên cứu rằng giấc ngủ điều độ có hiệu quả lớn trong việc cải thiện trí nhớ.',
      opts: ['있다는', '있으라는', '있자고', '있냐는'], ans: 0,
      whyRight: 'Danh từ "연구 결과" (kết quả nghiên cứu) cần mệnh đề trích dẫn trần thuật bổ nghĩa → 있다 + -다는 = 있다는 연구 결과.',
      whyWrong: '② mệnh lệnh; ③ rủ rê không thể bổ nghĩa trực tiếp; ④ câu hỏi.',
      studyTip: 'Cụm vàng học thuật Câu 53–54: ~다는 결과 (kết quả rằng), ~다는 의견 (ý kiến rằng), ~다는 사실 (sự thật rằng).'
    },

    // --- BÀI 09: BỊ ĐỘNG (피동) & SAI KHIẾN (사동) ---
    {
      id: 'ex-g09-1', book: 'grammar', lessonId: 'bai-09',
      examRef: 'TOPIK II · Kỳ 41 · Đọc Câu 2', type: 'Câu 1–2 · Điền ngữ pháp', level: 'Cấp 4',
      pattern: 'Bị động -이/히/리/기 vs Chủ động',
      stem: '밤새 강한 바람이 불어서 베란다 문이 저절로 쾅 소리를 내며 (          ).',
      translation: 'Gió mạnh thổi suốt đêm khiến cửa ban công tự động đóng sầm lại.',
      opts: ['닫혔다', '닫았다', '닫게 했다', '닫아 버렸다'], ans: 0,
      whyRight: 'Chủ ngữ là "문이" (cánh cửa — vật vô tri) + phó từ "저절로" (tự động) → bắt buộc dùng dạng bị động 닫히다 (닫혔다).',
      whyWrong: '② 닫았다 là chủ động (đòi tân ngữ 문을); ③ sai khiến; ④ chủ động hoàn tất.',
      studyTip: 'Kiểm tra trợ từ ngay: thấy "물이/문이/길이 + 이/가" không có 을/를 → 90% chọn BỊ ĐỘNG (열리다, 닫히다, 막히다, 풀리다).'
    },
    {
      id: 'ex-g09-2', book: 'grammar', lessonId: 'bai-09',
      examRef: 'TOPIK II · Kỳ 60 · Đọc Câu 1', type: 'Câu 1–2 · Điền ngữ pháp', level: 'Cấp 4',
      pattern: 'Sai khiến -이/히/리/기/우/추',
      stem: '어머니께서 감기에 걸린 아이에게 따뜻한 죽을 떠서 직접 (          ).',
      translation: 'Người mẹ múc cháo ấm đút tận miệng cho đứa bé bị cảm ăn.',
      opts: ['먹이셨다', '먹히셨다', '드셨다', '먹어졌다'], ans: 0,
      whyRight: 'Hành động trực tiếp đút cho ai ăn (A에게 B을/를) dùng sai khiến trực tiếp 먹이다 → kính ngữ 먹이셨다.',
      whyWrong: '② 먹히다 là bị động ("bị ăn thịt" — sai nghĩa hoàn toàn!); ③ mẹ ăn; ④ không tồn tại.',
      studyTip: 'Cặp dễ nhầm kinh điển: 먹이다 (cho ăn — sai khiến) ≠ 먹히다 (bị ăn — bị động).'
    },
    {
      id: 'ex-g09-3', book: 'grammar', lessonId: 'bai-09',
      examRef: 'TOPIK II · Kỳ 64 · Đọc Câu 4', type: 'Câu 3–4 · Đồng nghĩa', level: 'Cấp 4–5',
      pattern: 'Bị động trạng thái -아/어 있다 vs -고 있다',
      stem: '교실에 들어갔을 때 칠판에 숙제 내용이 이미 <u>적혀 있었다</u>.',
      translation: 'Khi bước vào lớp thì nội dung bài tập đã được ghi sẵn trên bảng rồi.',
      opts: ['쓰여 있는 상태였다', '누군가 쓰고 있었다', '곧 쓸 예정이었다', '쓰지 말라고 했다'], ans: 0,
      whyRight: '적히다 (bị động) + -어 있다 diễn tả kết quả hành động đã hoàn tất và vẫn đang duy trì trên bảng ≈ 쓰여 있는 상태였다.',
      whyWrong: '② đang viết (hành động còn tiếp diễn); ③ dự định sẽ viết; ④ cấm viết.',
      studyTip: 'Công thức vàng: Bị động (열리다, 켜지다, 놓이다, 적히다) + -아/어 있다 = trạng thái đang mở/bật/đặt/ghi sẵn.'
    },
    {
      id: 'ex-g09-4', book: 'grammar', lessonId: 'bai-09',
      examRef: 'TOPIK II · Kỳ 91 · Viết Câu 52', type: 'Câu 51–52 · Văn viết', level: 'Cấp 5',
      pattern: 'Bẫy Bị động kép (이중 피동)',
      stem: 'Câu nào sau đây viết ĐÚNG chuẩn ngữ pháp học thuật TOPIK II (không mắc lỗi bị động kép)?',
      opts: ['이 문제는 쉽게 해결되었다.', '이 문제는 쉽게 해결되어졌다.', '이 사실이 널리 알려져졌다.', '그의 의견이 받아들여졌다가 잊혀졌다.'], ans: 0,
      whyRight: '해결되다 bản thân đã là bị động rồi nên chỉ dùng 해결되었다. Gắn thêm -어지다 thành 해결되어졌다 là lỗi bị động kép (이중 피동) bị trừ điểm Viết!',
      whyWrong: '② 해결되어졌다 (sai: 되다 + 어지다); ③ 알려져졌다 (sai: 리 + 어지다); ④ 잊혀졌다 (sai chuẩn: 잊히다 + 어지다).',
      studyTip: 'Đừng bao giờ viết "-되어지다" hay "-려지다" trong Câu 53–54! Chỉ cần "-되다" là chuẩn 100%.'
    },

    // --- BÀI 10: LỰA CHỌN, LIỆT KÊ, PHỦ ĐỊNH & MỨC ĐỘ ---
    {
      id: 'ex-g10-1', book: 'grammar', lessonId: 'bai-10',
      examRef: 'TOPIK II · Kỳ 47 · Đọc Câu 2', type: 'Câu 1–2 · Điền ngữ pháp', level: 'Cấp 4',
      pattern: '-느니 차라리 (Thà... còn hơn)',
      stem: '이렇게 매일 눈치를 보며 회사에 (          ) 차라리 새로운 일을 찾아보는 게 낫겠다.',
      translation: 'Thà tìm một công việc mới còn hơn là ngày nào cũng nhìn sắc mặt người khác đi làm thế này.',
      opts: ['다니느니', '다니는 대신에', '다니든지', '다니면서'], ans: 0,
      whyRight: '-느니 (차라리) so sánh 2 phương án đều không thích và chọn phương án đỡ tệ hơn ở vế sau (đi cặp chặt với 차라리 / 낫다).',
      whyWrong: '② thay vì (trung tính, không đi với 차라리); ③ hoặc là; ④ vừa... vừa.',
      studyTip: 'Thấy phó từ "차라리" + cuối câu "낫다/좋다" → 100% chọn -느니!'
    },
    {
      id: 'ex-g10-2', book: 'grammar', lessonId: 'bai-10',
      examRef: 'TOPIK II · Kỳ 52 · Đọc Câu 3', type: 'Câu 3–4 · Đồng nghĩa', level: 'Cấp 4–5',
      pattern: '-(으)ㄹ 정도이다 ≈ 만큼',
      stem: '그 가수는 길거리를 걷기 <u>힘들 정도로</u> 인기가 많아졌다.',
      translation: 'Ca sĩ đó đã trở nên nổi tiếng đến mức khó có thể đi bộ ngoài đường.',
      opts: ['힘들 만큼', '힘들 뿐만 아니라', '힘들기 때문에', '힘들더라도'], ans: 0,
      whyRight: '-(으)ㄹ 정도로 và -(으)ㄹ 만큼 đều biểu thị mức độ cao ("đến mức...").',
      whyWrong: '② không những mà còn; ③ vì; ④ cho dù.',
      studyTip: 'Cặp đồng nghĩa cực hay ra ở Câu 3–4: -(으)ㄹ 정도로 ↔ -(으)ㄹ 만큼.'
    },
    {
      id: 'ex-g10-3', book: 'grammar', lessonId: 'bai-10',
      examRef: 'TOPIK II · Kỳ 64 · Đọc Câu 1', type: 'Câu 1–2 · Điền ngữ pháp', level: 'Cấp 4–5',
      pattern: '-(으)ㄹ 뿐이다 (Chỉ... mà thôi)',
      stem: '저는 그저 맡은 역할을 충실히 (          ) 특별한 일을 한 것은 아닙니다.',
      translation: 'Tôi chỉ hoàn thành tốt vai trò được giao thôi chứ không làm gì đặc biệt cả.',
      opts: ['했을 뿐입니다', '할 뿐만 아니라', '할 뻔했습니다', '할 수밖에 없습니다'], ans: 0,
      whyRight: 'Phó từ "그저 / 단지" (chỉ là) đi cặp chuẩn với -(으)ㄹ 뿐이다 (chỉ... mà thôi).',
      whyWrong: '② không những mà còn; ③ suýt nữa; ④ đành phải.',
      studyTip: 'Dấu hiệu vàng: thấy "단지 / 그저 / 다만" → kiểm tra ngay -(으)ㄹ 뿐이다.'
    },
    {
      id: 'ex-g10-4', book: 'grammar', lessonId: 'bai-10',
      examRef: 'TOPIK II · Kỳ 83 · Đọc Câu 2', type: 'Câu 1–2 · Điền ngữ pháp', level: 'Cấp 4',
      pattern: '-(으)ㄴ/는 편이다 (Thuộc diện/Tương đối)',
      stem: '우리 회사 직원들은 대부분 출퇴근 시간이 자유로워서 분위기가 꽤 (          ).',
      translation: 'Nhân viên công ty tôi đa phần tự do giờ giấc nên bầu không khí tương đối thoải mái.',
      opts: ['편안한 편이다', '편안할 리가 없다', '편안한 척한다', '편안하기 마련이다'], ans: 0,
      whyRight: '-(으)ㄴ/는 편이다 dùng để đánh giá nhận xét mềm mại ("thuộc diện / khá là..."), hay đi với 꽤, 비교적.',
      whyWrong: '② không đời nào; ③ giả vờ; ④ quy luật tất yếu.',
      studyTip: 'Lưu ý: 편이다 không dùng cho chân lý tuyệt đối hay con số chính xác, mà dùng cho nhận xét tương đối (비교적, 꽤).'
    },

    // --- BÀI 11: HỐI TIẾC, BẤT NGỜ, HỒI TƯỞNG & GIẢI THÍCH ---
    {
      id: 'ex-g11-1', book: 'grammar', lessonId: 'bai-11',
      examRef: 'TOPIK II · Kỳ 37 · Đọc Câu 3', type: 'Câu 3–4 · Đồng nghĩa', level: 'Cấp 4',
      pattern: '-(으)ㄹ 걸 그랬다 ≈ -았/었어야 했는데',
      stem: '비가 이렇게 많이 올 줄 알았으면 우산을 <u>챙겨 올 걸 그랬어요</u>.',
      translation: 'Biết mưa to thế này thì đáng lẽ tôi nên mang theo ô rồi.',
      opts: ['챙겨 왔어야 했는데 아쉬워요', '챙겨 온 덕분에 다행이에요', '챙겨 올 뻔했어요', '챙겨 올 수밖에 없었어요'], ans: 0,
      whyRight: '-(으)ㄹ 걸 그랬다 biểu thị sự hối tiếc việc đã không làm trong quá khứ ≈ -았/었어야 했는데 (đáng lẽ phải...).',
      whyWrong: '② may mà nhờ mang (trái ngược); ③ suýt nữa mang; ④ đành phải mang.',
      studyTip: 'Cặp hối tiếc hay thi Nghe & Đọc: -(으)ㄹ 걸 그랬다 ↔ -았/었어야 했는데.'
    },
    {
      id: 'ex-g11-2', book: 'grammar', lessonId: 'bai-11',
      examRef: 'TOPIK II · Kỳ 52 · Đọc Câu 2', type: 'Câu 1–2 · Điền ngữ pháp', level: 'Cấp 4',
      pattern: '-던 vs -았/었던 (Hồi tưởng quá khứ)',
      stem: '책상 서랍을 정리하다가 어릴 때 자주 (          ) 일기장을 발견했다.',
      translation: 'Đang dọn ngăn kéo bàn thì tôi phát hiện cuốn nhật ký hồi nhỏ từng hay viết.',
      opts: ['쓰던', '쓸', '쓰는', '써 버린'], ans: 0,
      whyRight: '-던 hồi tưởng hành động lặp đi lặp lại trong quá khứ ("어릴 때 자주" = hồi nhỏ thường hay viết).',
      whyWrong: '② tương lai; ③ hiện tại; ④ đã viết xong mất tiêu (1 lần).',
      studyTip: 'Nhớ cặp hồi tưởng: -던 = thói quen lặp lại / dang dở | -았/었던 = đã kết thúc hẳn 1 lần và giờ không còn nữa.'
    },
    {
      id: 'ex-g11-3', book: 'grammar', lessonId: 'bai-11',
      examRef: 'TOPIK II · Kỳ 60 · Đọc Câu 1', type: 'Câu 1–2 · Điền ngữ pháp', level: 'Cấp 4',
      pattern: '-더라(고요) (Trải nghiệm trực tiếp)',
      stem: '어제 새로 생긴 미술관에 다녀왔는데 생각보다 작품이 훨씬 (          ).',
      translation: 'Hôm qua tôi ghé bảo tàng mới mở, tận mắt thấy tác phẩm hay hơn tưởng tượng nhiều đấy.',
      opts: ['훌륭하더라고요', '훌륭하거든요', '훌륭하잖아요', '훌륭할 걸 그랬어요'], ans: 0,
      whyRight: '-더라고요 truyền đạt lại sự việc người nói tự mình trải nghiệm/chứng kiến trực tiếp trong quá khứ ("다녀왔는데").',
      whyWrong: '② -거든요 dùng để giải thích lý do; ③ -잖아요 dùng nhắc điều cả hai cùng biết; ④ hối tiếc.',
      studyTip: '3 luật của -더라고요: ① Sự việc đã trực tiếp chứng kiến ② Cấm dùng cho hành động chủ ý của chính mình (내가 먹더라고요: sai) ③ Dùng nhiều trong phần Nghe.'
    },
    {
      id: 'ex-g11-4', book: 'grammar', lessonId: 'bai-11',
      examRef: 'TOPIK II · Kỳ 83 · Đọc Câu 4', type: 'Câu 3–4 · Đồng nghĩa', level: 'Cấp 4',
      pattern: '-잖아요 vs -거든요',
      stem: 'A: 왜 오늘따라 이렇게 일찍 출발해요? B: 주말이라서 고속도로가 많이 <u>막히거든요</u>.',
      translation: 'A: Sao hôm nay đi sớm thế? B: Tại vì cuối tuần nên đường cao tốc kẹt xe lắm đấy.',
      opts: ['막히기 때문이에요', '막히는 걸 아시죠', '막히더라고요', '막힐 뻔했어요'], ans: 0,
      whyRight: '-거든요 ở cuối câu dùng để giải thích lý do mà người nghe CHƯA BIẾT (trả lời câu hỏi "왜") ≈ -기 때문이에요.',
      whyWrong: '② đó là nghĩa của -잖아요 (nhắc điều người nghe đã biết); ③ hồi tưởng; ④ suýt nữa.',
      studyTip: 'Phân biệt nhanh: Người nghe CHƯA biết → -거든요 | Người nghe ĐÃ biết → -잖아요.'
    },

    // --- BÀI 12: VĂN VIẾT HỌC THUẬT & TỔNG ÔN CÂU 51–54 ---
    {
      id: 'ex-g12-1', book: 'grammar', lessonId: 'bai-12',
      examRef: 'TOPIK II · Kỳ 52 · Viết Câu 52', type: 'Câu 51–52 · Văn viết', level: 'Cấp 4–5',
      pattern: 'Chuyển đổi đuôi văn viết -는다/ㄴ다/다',
      stem: '사람들은 자신의 기분에 따라 소비 패턴이 달라지기도 (          ). (Chuyển sang đuôi văn viết học thuật chuẩn Câu 52)',
      translation: 'Con người đôi khi mô hình tiêu dùng cũng thay đổi tùy theo tâm trạng của bản thân.',
      opts: ['한다', '해요', '합니다', '하더라고요'], ans: 0,
      whyRight: 'Câu 52, 53, 54 BẮT BUỘC dùng văn viết học thuật dạng 평서형: Động từ → -ㄴ/는다 (하다 → 한다), Tính từ → giữ nguyên -다.',
      whyWrong: '② 해요 là văn nói (bị trừ điểm nặng ở Câu 52–54); ③ 합니다 dùng cho Câu 51 (thư/thông báo trang trọng); ④ hội thoại.',
      studyTip: 'Quy tắc sống còn phần Viết: Câu 51 → -습니다/-아/어요 (theo văn cảnh) | Câu 52–53–54 → 100% đuôi -는다/ㄴ다/다!'
    },
    {
      id: 'ex-g12-2', book: 'grammar', lessonId: 'bai-12',
      examRef: 'TOPIK II · Kỳ 60 · Viết Câu 53', type: 'Câu 51–52 · Văn viết', level: 'Cấp 4–5',
      pattern: 'Khuôn vàng Biểu đồ Câu 53 (조사 결과)',
      stem: '2020년 32%였던 1인 가구 비율이 2025년에는 41%로 9%p (          ) 나타났다.',
      translation: 'Tỷ lệ hộ gia đình 1 người vốn là 32% năm 2020 đã cho thấy tăng 9 điểm phần trăm lên 41% vào năm 2025.',
      opts: ['증가한 것으로', '증가하는 바람에', '증가했거든요', '증가할 뻔한 것으로'], ans: 0,
      whyRight: 'Khuôn chuẩn Câu 53 báo cáo số liệu: "-(으)ㄴ 것으로 나타났다 / 조사되었다" (cho thấy đã tăng/giảm...).',
      whyWrong: '② sắc thái tiêu cực ngoài ý muốn; ③ văn nói; ④ suýt nữa.',
      studyTip: 'Thuộc lòng 3 khuôn Câu 53 để viết trong 10 phút: ~에 대해 조사한 결과 · ~(으)ㄴ 것으로 나타났다 · 그 원인은 ~기 때문이다.'
    },
    {
      id: 'ex-g12-3', book: 'grammar', lessonId: 'bai-12',
      examRef: 'TOPIK II · Kỳ 64 · Đọc Câu 18', type: 'Câu 16–18 · Mạch văn', level: 'Cấp 5–6',
      pattern: '-(으)므로 / -기 때문이다',
      stem: '인공지능 기술은 업무 효율을 획기적으로 높여 준다. (          ) 윤리적 기준과 법적 규제를 함께 마련해야 한다.',
      translation: 'Công nghệ AI nâng cao vượt bậc hiệu suất công việc. Tuy nhiên, cần chuẩn bị song song tiêu chuẩn đạo đức và quy định pháp lý.',
      opts: ['그러나 이와 동시에', '왜냐하면', '그 결과로', '예를 들어'], ans: 0,
      whyRight: 'Vế 1 nêu lợi ích AI, vế 2 chuyển sang yêu cầu quản lý rủi ro → cần liên từ chuyển ý cân bằng "그러나 이와 동시에" (tuy nhiên đồng thời với đó).',
      whyWrong: '② bởi vì (giải thích nguyên nhân); ③ kết quả là; ④ ví dụ như.',
      studyTip: 'Để ăn trọn Câu 54 Cấp 5–6, luôn có câu bản lề chuyển từ Ưu điểm → Giải pháp bằng "그러나 / 따라서 ~해야 한다".'
    },
    {
      id: 'ex-g12-4', book: 'grammar', lessonId: 'bai-12',
      examRef: 'TOPIK II · Kỳ 91 · Viết Câu 54', type: 'Câu 51–52 · Văn viết', level: 'Cấp 5–6',
      pattern: 'Câu kết nghị luận (-뿐만 아니라 ~ 병행되어야 한다)',
      stem: '환경 오염을 줄이기 위해서는 개인의 실천(          ) 정부의 적극적인 정책 지원이 병행되어야 한다.',
      translation: 'Để giảm ô nhiễm môi trường, không chỉ sự thực hành của cá nhân mà sự hỗ trợ chính sách tích cực của chính phủ cũng phải tiến hành song song.',
      opts: ['뿐만 아니라', '탓에', '는 길에', '느니 차라리'], ans: 0,
      whyRight: 'N1 + 뿐만 아니라 + N2 + 도/이 병행되어야 한다 là mẫu câu kết bài nghị luận "vạn năng" đạt điểm cao trong TOPIK II Câu 54.',
      whyWrong: '② tại vì (đổ lỗi); ③ trên đường; ④ thà... còn hơn.',
      studyTip: 'Lưu sẵn mẫu kết bài Câu 54: "개인의 노력뿐만 아니라 사회적·제도적 지원이 함께 이루어져야 한다."'
    },

    // =========================================================================
    // PHẦN 2: TỪ VỰNG TOPIK IN 30 DAYS (40 CÂU CHUẨN KỲ THI 35–96 · DAY 01–30)
    // =========================================================================

    // --- CHẶNG 01: DAY 01–03 (CON NGƯỜI, TÍNH CÁCH & CẢM XÚC) ---
    {
      id: 'ex-v01-1', book: 'vocab', lessonId: 'vocab-01',
      examRef: 'TOPIK II · Kỳ 47 · Đọc Câu 1', type: 'Câu 1–2 · Từ vựng & Collocation', level: 'Cấp 3–4',
      pattern: 'Collocation tính cách: 고집이 세다',
      stem: '동생은 한번 결심하면 남의 말을 잘 듣지 않을 정도로 (          ) 세다.',
      translation: 'Em tôi bướng bỉnh đến mức một khi đã quyết thì chẳng chịu nghe lời ai.',
      opts: ['고집이', '눈치가', '성격이', '기분이'], ans: 0,
      whyRight: '고집이 세다 (cứng đầu, bướng bỉnh) là cụm kết hợp (collocation) cố định cực hay xuất hiện trong TOPIK II.',
      whyWrong: '② 눈치가 빠르다/없다 (tinh ý/vô duyên); ③ 성격이 급하다/온순하다; ④ 기분이 좋다/나쁘다 — không đi với 세다.',
      studyTip: 'Học từ vựng TOPIK luôn học theo CỤM: 고집이 세다, 눈치가 빠르다, 성격이 꼼꼼하다.'
    },
    {
      id: 'ex-v01-2', book: 'vocab', lessonId: 'vocab-01',
      examRef: 'TOPIK II · Kỳ 52 · Đọc Câu 3', type: 'Câu 3–4 · Đồng nghĩa', level: 'Cấp 4',
      pattern: '적극적이다 ↔ 능동적이다 (trái 소극적이다)',
      stem: '새로운 프로젝트에 <u>적극적으로</u> 참여하는 태도가 좋은 평가를 받았다.',
      translation: 'Thái độ tham gia tích cực/chủ động vào dự án mới đã nhận được đánh giá tốt.',
      opts: ['능동적으로', '소극적으로', '우연히', '억지로'], ans: 0,
      whyRight: '적극적이다 (tích cực, chủ động xông xáo) gần nghĩa nhất với 능동적이다 (chủ động).',
      whyWrong: '② 소극적 (thụ động — TRÁI NGHĨA!); ③ tình cờ; ④ miễn cưỡng ép buộc.',
      studyTip: 'Ghi cặp trái nghĩa: 적극적 (tích cực) ↔ 소극적 (thụ động) | 낙관적 (lạc quan) ↔ 비관적 (bi quan).'
    },
    {
      id: 'ex-v01-3', book: 'vocab', lessonId: 'vocab-01',
      examRef: 'TOPIK II · Kỳ 60 · Đọc Câu 16', type: 'Câu 16–18 · Mạch văn', level: 'Cấp 4',
      pattern: '공감하다 (Đồng cảm)',
      stem: '상대방의 고민을 들을 때는 성급하게 조언하기보다 먼저 그 감정에 (          ) 주는 것이 중요하다.',
      translation: 'Khi nghe tâm sự của đối phương, thay vì vội vàng khuyên bảo thì điều quan trọng là đồng cảm với cảm xúc của họ trước.',
      opts: ['공감해', '비난해', '무시해', '거절해'], ans: 0,
      whyRight: '공감하다 (đồng cảm) khớp hoàn toàn với ngữ cảnh lắng nghe tâm sự và tôn trọng cảm xúc đối phương.',
      whyWrong: '② 비난하다 (chỉ trích); ③ 무시하다 (phớt lờ); ④ 거절하다 (từ chối).',
      studyTip: 'Gốc Hán-Hàn: 공(共 = cùng) + 감(感 = cảm) = 공감 (cùng cảm nhận = đồng cảm).'
    },
    {
      id: 'ex-v01-4', book: 'vocab', lessonId: 'vocab-01',
      examRef: 'TOPIK II · Kỳ 83 · Đọc Câu 2', type: 'Câu 1–2 · Từ vựng & Collocation', level: 'Cấp 4',
      pattern: '보람을 느끼다 (Cảm thấy ý nghĩa/xứng đáng)',
      stem: '힘든 과정을 거쳐 직접 기획한 행사가 성공적으로 끝나자 큰 (          ) 느꼈다.',
      translation: 'Sau quá trình vất vả, khi sự kiện tự tay lên kế hoạch kết thúc thành công, tôi cảm thấy vô cùng xứng đáng/ý nghĩa.',
      opts: ['보람을', '후회를', '부담을', '불만을'], ans: 0,
      whyRight: '보람을 느끼다 (cảm thấy thành quả ý nghĩa) luôn đi với ngữ cảnh nỗ lực vất vả rồi đạt thành công.',
      whyWrong: '② hối hận; ③ gánh nặng áp lực; ④ bất mãn — đều là cảm xúc tiêu cực.',
      studyTip: 'Cặp động từ đi với cảm xúc: 보람을 느끼다 · 부담을 갖다 · 실망을 안기다 · 안도감을 느끼다.'
    },

    // --- CHẶNG 02: DAY 04–06 (SINH HOẠT, NHÀ Ở & TIÊU DÙNG) ---
    {
      id: 'ex-v02-1', book: 'vocab', lessonId: 'vocab-02',
      examRef: 'TOPIK II · Kỳ 41 · Đọc Câu 1', type: 'Câu 1–2 · Từ vựng & Collocation', level: 'Cấp 3–4',
      pattern: '환불하다 vs 교환하다 (Hoàn tiền vs Đổi hàng)',
      stem: '인터넷으로 산 옷에 하자가 있어서 판매자에게 연락해 (          ) 요청했다.',
      translation: 'Vì chiếc áo mua trên mạng bị lỗi nên tôi đã liên hệ người bán yêu cầu hoàn tiền/đổi trả.',
      opts: ['환불을', '예약을', '배달을', '포장을'], ans: 0,
      whyRight: 'Sản phẩm bị lỗi (하자가 있다) → yêu cầu 환불 (hoàn tiền) hoặc 교환 (đổi hàng).',
      whyWrong: '② đặt trước; ③ giao hàng; ④ đóng gói — không khớp tình huống hàng bị lỗi.',
      studyTip: 'Bộ 4 từ tiêu dùng hay ra Nghe & Đọc: 교환 (đổi), 환불 (hoàn tiền), 영수증 (hóa đơn), 배송비 (phí ship).'
    },
    {
      id: 'ex-v02-2', book: 'vocab', lessonId: 'vocab-02',
      examRef: 'TOPIK II · Kỳ 52 · Đọc Câu 2', type: 'Câu 1–2 · Từ vựng & Collocation', level: 'Cấp 4',
      pattern: '보증금 / 월세 / 계약을 체결하다',
      stem: '새 집으로 이사하기 전에 부동산에서 집주인과 임대차 (          ) 꼼꼼히 확인했다.',
      translation: 'Trước khi chuyển sang nhà mới, tôi đã kiểm tra kỹ hợp đồng thuê nhà cùng chủ nhà tại văn phòng bất động sản.',
      opts: ['계약서를', '이력서를', '처방전을', '신청서를'], ans: 0,
      whyRight: '임대차 계약서 (hợp đồng thuê nhà) là từ chuyên dụng khi giao dịch bất động sản (부동산).',
      whyWrong: '② 이력서 (CV xin việc); ③ 처방전 (đơn thuốc); ④ 신청서 (đơn đăng ký).',
      studyTip: 'Phân biệt nhanh các loại giấy tờ đuôi -서: 계약서 (hợp đồng), 이력서 (CV), 보고서 (báo cáo), 신청서 (đơn đăng ký).'
    },
    {
      id: 'ex-v02-3', book: 'vocab', lessonId: 'vocab-02',
      examRef: 'TOPIK II · Kỳ 64 · Đọc Câu 4', type: 'Câu 3–4 · Đồng nghĩa', level: 'Cấp 4',
      pattern: '절약하다 ≈ 아끼다 (Tiết kiệm)',
      stem: '생활비를 줄이기 위해 외식을 자제하고 전기와 수도를 <u>절약하고</u> 있다.',
      translation: 'Để giảm sinh hoạt phí, tôi hạn chế ăn ngoài và đang tiết kiệm điện nước.',
      opts: ['아끼고', '낭비하고', '소비하고', '구입하고'], ans: 0,
      whyRight: '절약하다 (tiết kiệm — Hán-Hàn) đồng nghĩa trực tiếp với 아끼다 (tiết kiệm — thuần Hàn).',
      whyWrong: '② 낭비하다 (lãng phí — TRÁI NGHĨA!); ③ tiêu dùng; ④ mua sắm.',
      studyTip: 'Học cặp đồng/trái nghĩa: 절약하다 = 아끼다 (tiết kiệm) ↔ 낭비하다 (lãng phí).'
    },
    {
      id: 'ex-v02-4', book: 'vocab', lessonId: 'vocab-02',
      examRef: 'TOPIK II · Kỳ 83 · Đọc Câu 16', type: 'Câu 16–18 · Mạch văn', level: 'Cấp 4',
      pattern: '합리적 소비 (Tiêu dùng hợp lý)',
      stem: '단순히 가격만 보고 물건을 사기보다 품질과 필요성을 따져 보는 (          ) 소비 습관이 필요하다.',
      translation: 'Thay vì chỉ nhìn giá để mua đồ, cần thói quen tiêu dùng hợp lý biết cân nhắc chất lượng và sự cần thiết.',
      opts: ['합리적인', '충동적인', '과도한', '소극적인'], ans: 0,
      whyRight: '합리적인 소비 (tiêu dùng hợp lý) tương phản trực tiếp với 충동구매 (mua sắm bốc đồng).',
      whyWrong: '② 충동적인 (bốc đồng — trái nghĩa); ③ quá mức; ④ thụ động.',
      studyTip: 'Cặp tiêu dùng Câu 54: 합리적 소비 (tiêu dùng hợp lý) ↔ 충동구매 / 과소비 (mua bốc đồng / tiêu quá đà).'
    },

    // --- CHẶNG 03: DAY 07–09 (GIÁO DỤC, HỌC TẬP & CÔNG VIỆC) ---
    {
      id: 'ex-v03-1', book: 'vocab', lessonId: 'vocab-03',
      examRef: 'TOPIK II · Kỳ 47 · Đọc Câu 2', type: 'Câu 1–2 · Từ vựng & Collocation', level: 'Cấp 4',
      pattern: '적성에 맞다 (Phù hợp với sở trường/năng khiếu)',
      stem: '직업을 선택할 때는 연봉도 중요하지만 무엇보다 자신의 (          ) 맞는 일을 찾는 것이 좋다.',
      translation: 'Khi chọn nghề, mức lương cũng quan trọng nhưng hơn hết nên tìm công việc hợp với sở trường của bản thân.',
      opts: ['적성에', '경력에', '학력에', '직급에'], ans: 0,
      whyRight: '적성에 맞다 (hợp sở trường/năng khiếu) là cụm từ tủ trong mọi bài đọc/viết chủ đề chọn nghề (진로).',
      whyWrong: '② kinh nghiệm làm việc; ③ học vấn; ④ chức vụ — không đi với cụm "에 맞다" theo nghĩa hợp tính cách/năng khiếu.',
      studyTip: 'Nhớ cụm cứng: 적성에 맞다 (hợp sở trường) · 경력을 쌓다 (tích lũy kinh nghiệm) · 역량을 키우다 (nâng năng lực).'
    },
    {
      id: 'ex-v03-2', book: 'vocab', lessonId: 'vocab-03',
      examRef: 'TOPIK II · Kỳ 60 · Đọc Câu 3', type: 'Câu 3–4 · Đồng nghĩa', level: 'Cấp 4',
      pattern: '향상시키다 ≈ 높이다 (Nâng cao)',
      stem: '우리 학교는 학생들의 외국어 능력을 <u>향상시키기</u> 위해 다양한 회화 수업을 개설했다.',
      translation: 'Trường chúng tôi mở nhiều lớp hội thoại để nâng cao năng lực ngoại ngữ cho học sinh.',
      opts: ['높이기', '낮추기', '유지하기', '줄이기'], ans: 0,
      whyRight: '향상시키다 (nâng cao, cải thiện — Hán-Hàn) đồng nghĩa với 높이다 (làm cao lên).',
      whyWrong: '② hạ thấp; ③ duy trì; ④ cắt giảm.',
      studyTip: 'Động từ học thuật đồng nghĩa cho Câu 54: 향상시키다 = 높이다 = 증진하다 (nâng cao).'
    },
    {
      id: 'ex-v03-3', book: 'vocab', lessonId: 'vocab-03',
      examRef: 'TOPIK II · Kỳ 64 · Đọc Câu 17', type: 'Câu 16–18 · Mạch văn', level: 'Cấp 4–5',
      pattern: '업무 효율 / 분담하다 (Phân chia công việc)',
      stem: '팀 프로젝트에서 성과를 내기 위해서는 구성원 각자의 강점에 맞게 역할을 적절히 (          ) 것이 필수적이다.',
      translation: 'Để đạt thành quả trong dự án nhóm, việc phân chia vai trò hợp lý theo thế mạnh từng thành viên là thiết yếu.',
      opts: ['분담하는', '독점하는', '방치하는', '포기하는'], ans: 0,
      whyRight: '역할을 분담하다 (phân chia/chia sẻ vai trò trách nhiệm) là cụm chuẩn trong văn hóa làm việc nhóm.',
      whyWrong: '② độc chiếm; ③ bỏ mặc; ④ từ bỏ.',
      studyTip: 'Gốc Hán: 분(分 = chia) + 담(擔 = đảm nhận) = 분담하다 (phân chia đảm nhiệm).'
    },
    {
      id: 'ex-v03-4', book: 'vocab', lessonId: 'vocab-03',
      examRef: 'TOPIK II · Kỳ 91 · Đọc Câu 1', type: 'Câu 1–2 · Từ vựng & Collocation', level: 'Cấp 4',
      pattern: '자격증을 취득하다 (Đạt/Lấy chứng chỉ)',
      stem: '졸업 후 희망하는 기업에 취업하기 위해 방학 동안 관련 (          ) 취득했다.',
      translation: 'Để xin vào doanh nghiệp mong muốn sau tốt nghiệp, tôi đã thi lấy chứng chỉ liên quan trong kỳ nghỉ.',
      opts: ['자격증을', '월급을', '승진을', '퇴직을'], ans: 0,
      whyRight: '취득하다 (đạt được/lấy được bằng cấp, chứng chỉ) luôn đi cặp chuẩn với 자격증 hoặc 학위.',
      whyWrong: '② lương tháng (받다); ③ thăng chức (하다); ④ nghỉ hưu (하다).',
      studyTip: 'Ghi nhớ cụm công việc: 취업하다 (xin việc) · 자격증을 취득하다 (lấy chứng chỉ) · 이직하다 (chuyển việc).'
    },

    // --- CHẶNG 04: DAY 10–12 (KINH TẾ, TÀI CHÍNH & BIỂU ĐỒ CÂU 53) ---
    {
      id: 'ex-v04-1', book: 'vocab', lessonId: 'vocab-04',
      examRef: 'TOPIK II · Kỳ 52 · Viết Câu 53', type: 'Câu 51–52 · Văn viết', level: 'Cấp 4–5',
      pattern: '급증하다 (Tăng vọt) ↔ 급감하다 (Giảm mạnh)',
      stem: '비대면 쇼핑이 보편화되면서 지난 5년간 온라인 매출액이 2배 이상 (          ).',
      translation: 'Cùng với sự phổ biến của mua sắm không tiếp xúc, doanh thu trực tuyến 5 năm qua đã tăng vọt hơn 2 lần.',
      opts: ['급증하였다', '급감하였다', '정체되었다', '중단되었다'], ans: 0,
      whyRight: 'Tăng hơn 2 lần trong 5 năm ("2배 이상") → chọn 급증하다 (tăng vọt/đột biến) cực ăn điểm Câu 53!',
      whyWrong: '② 급감하다 (giảm mạnh — trái nghĩa); ③ 정체되다 (trì trệ đi ngang); ④ 중단되다 (bị gián đoạn).',
      studyTip: 'Bộ 5 động từ vàng cho Biểu đồ Câu 53: 급증 (tăng vọt) · 꾸준히 증가 (tăng đều) · 유지 (giữ nguyên) · 소폭 감소 (giảm nhẹ) · 급감 (giảm mạnh).'
    },
    {
      id: 'ex-v04-2', book: 'vocab', lessonId: 'vocab-04',
      examRef: 'TOPIK II · Kỳ 60 · Đọc Câu 2', type: 'Câu 1–2 · Từ vựng & Collocation', level: 'Cấp 4–5',
      pattern: '수요와 공급 (Cung và Cầu)',
      stem: '특정 상품에 대한 (          ) 급격히 늘어나는데 공급이 부족하면 자연히 가격이 상승한다.',
      translation: 'Khi nhu cầu đối với một mặt hàng tăng đột ngột mà nguồn cung thiếu hụt thì giá tự nhiên sẽ tăng.',
      opts: ['수요가', '물가가', '세금이', '적자가'], ans: 0,
      whyRight: 'Quy luật kinh tế cơ bản: 수요 (cầu) ↔ 공급 (cung). Cầu tăng, cung thiếu → giá tăng (가격 상승).',
      whyWrong: '② vật giá chung; ③ thuế; ④ thâm hụt/lỗ.',
      studyTip: 'Cặp kinh tế hay thi: 수요 ↔ 공급 (cung-cầu) | 흑자 ↔ 적자 (lãi-lỗ) | 수출 ↔ 수입 (xuất-nhập khẩu).'
    },
    {
      id: 'ex-v04-3', book: 'vocab', lessonId: 'vocab-04',
      examRef: 'TOPIK II · Kỳ 64 · Đọc Câu 3', type: 'Câu 3–4 · Đồng nghĩa', level: 'Cấp 4–5',
      pattern: '침체되다 (Suy thoái) ↔ 활성화되다 (Khởi sắc)',
      stem: '정부는 <u>침체된</u> 지역 경제를 살리기 위해 소상공인 지원 정책을 발표했다.',
      translation: 'Chính phủ đã công bố chính sách hỗ trợ tiểu thương nhằm vực dậy nền kinh tế địa phương đang suy thoái.',
      opts: ['위축된', '활성화된', '성장한', '안정된'], ans: 0,
      whyRight: '침체되다 (trì trệ, suy thoái) gần nghĩa nhất với 위축되다 (bị thu hẹp, co cụm, chững lại).',
      whyWrong: '② khởi sắc (trái nghĩa); ③ tăng trưởng; ④ ổn định.',
      studyTip: 'Ghi cụm kinh tế: 경기가 침체되다 (kinh tế suy thoái) ↔ 경기가 회복되다 / 활성화되다 (hồi phục).'
    },
    {
      id: 'ex-v04-4', book: 'vocab', lessonId: 'vocab-04',
      examRef: 'TOPIK II · Kỳ 83 · Đọc Câu 17', type: 'Câu 16–18 · Mạch văn', level: 'Cấp 5',
      pattern: '차지하다 (Chiếm tỷ trọng — Câu 53)',
      stem: '설문 조사 결과, 전체 응답자 중 ‘가격 경쟁력’을 1순위로 꼽은 비율이 48%로 가장 큰 비중을 (          ).',
      translation: 'Kết quả khảo sát cho thấy tỷ lệ chọn "tính cạnh tranh về giá" đứng số 1 là 48%, chiếm tỷ trọng lớn nhất.',
      opts: ['차지했다', '초과했다', '절감했다', '투자했다'], ans: 0,
      whyRight: '비중을 차지하다 / 비율을 차지하다 (chiếm tỷ trọng/tỷ lệ) là cụm bắt buộc thuộc lòng cho Đọc biểu đồ và Viết Câu 53!',
      whyWrong: '② vượt quá; ③ cắt giảm chi phí; ④ đầu tư.',
      studyTip: 'Khuôn Câu 53: "A가 ~%로 가장 높은 비중을 차지했다" (A chiếm tỷ trọng cao nhất với ~%).'
    },

    // --- CHẶNG 05: DAY 13–15 (Y TẾ, SỨC KHỎE & TINH THẦN) ---
    {
      id: 'ex-v05-1', book: 'vocab', lessonId: 'vocab-05',
      examRef: 'TOPIK II · Kỳ 41 · Đọc Câu 2', type: 'Câu 1–2 · Từ vựng & Collocation', level: 'Cấp 3–4',
      pattern: '면역력을 높이다 / 질병을 예방하다',
      stem: '규칙적인 수면과 균형 잡힌 식습관은 (          ) 높여 각종 질병을 예방하는 데 큰 도움이 된다.',
      translation: 'Giấc ngủ điều độ và chế độ ăn cân bằng giúp tăng cường sức đề kháng và phòng ngừa các loại bệnh tật.',
      opts: ['면역력을', '부작용을', '피로감을', '증상을'], ans: 0,
      whyRight: '면역력을 높이다 (tăng cường hệ miễn dịch) đi liền với 질병을 예방하다 (phòng ngừa bệnh).',
      whyWrong: '② tác dụng phụ; ③ cảm giác mệt mỏi; ④ triệu chứng — không ai muốn "làm tăng" các yếu tố xấu này.',
      studyTip: 'Bộ từ sức khỏe vàng: 면역력 (miễn dịch), 예방하다 (phòng ngừa), 증상 (triệu chứng), 치료 (điều trị).'
    },
    {
      id: 'ex-v05-2', book: 'vocab', lessonId: 'vocab-05',
      examRef: 'TOPIK II · Kỳ 52 · Đọc Câu 3', type: 'Câu 3–4 · Đồng nghĩa', level: 'Cấp 4',
      pattern: '악화되다 ↔ 호전되다 (Trở nặng ↔ Chuyển biến tốt)',
      stem: '초기에 치료를 미루다가 병이 <u>악화되어</u> 결국 입원하게 되었다.',
      translation: 'Trì hoãn điều trị giai đoạn đầu khiến bệnh trở nặng và cuối cùng phải nhập viện.',
      opts: ['더 심해져', '금방 나아져', '완치되어', '호전되어'], ans: 0,
      whyRight: '악화되다 (chuyển biến xấu đi, trở nặng) đồng nghĩa với 더 심해지다 (nặng hơn).',
      whyWrong: '② nhanh khỏi; ③ khỏi hẳn; ④ chuyển biến tốt (trái nghĩa!).',
      studyTip: 'Cặp y tế cực hay thi: 악화되다 (xấu đi) ↔ 호전되다 (tốt lên) | 완치되다 (khỏi hoàn toàn).'
    },
    {
      id: 'ex-v05-3', book: 'vocab', lessonId: 'vocab-05',
      examRef: 'TOPIK II · Kỳ 64 · Đọc Câu 1', type: 'Câu 1–2 · Từ vựng & Collocation', level: 'Cấp 4',
      pattern: '부작용 (Tác dụng phụ)',
      stem: '새로운 신약은 치료 효과가 뛰어나지만 장기 복용 시 (          ) 발생할 수 있어 주의가 필요하다.',
      translation: 'Thuốc mới có hiệu quả điều trị vượt trội nhưng khi dùng dài ngày có thể phát sinh tác dụng phụ nên cần thận trọng.',
      opts: ['부작용이', '예방이', '검진이', '회복이'], ans: 0,
      whyRight: 'Có dấu hiệu tương phản "-지만" (hiệu quả tốt NHƯNG cần thận trọng) → 부작용 (tác dụng phụ).',
      whyWrong: '② phòng ngừa; ③ khám sức khỏe; ④ hồi phục — đều mang nghĩa tích cực.',
      studyTip: 'Nhớ cụm: 약을 복용하다 (uống thuốc — văn viết) · 부작용이 발생하다 (phát sinh tác dụng phụ).'
    },
    {
      id: 'ex-v05-4', book: 'vocab', lessonId: 'vocab-05',
      examRef: 'TOPIK II · Kỳ 83 · Đọc Câu 2', type: 'Câu 1–2 · Từ vựng & Collocation', level: 'Cấp 4',
      pattern: '스트레스를 해소하다 (Giải tỏa căng thẳng)',
      stem: '현대인들은 취미 활동이나 가벼운 산책을 통해 일상에서 쌓인 스트레스를 (          ) 한다.',
      translation: 'Người hiện đại giải tỏa căng thẳng tích tụ trong đời sống qua sở thích cá nhân hoặc đi dạo nhẹ nhàng.',
      opts: ['해소하곤', '유발하곤', '악화하곤', '방치하곤'], ans: 0,
      whyRight: '스트레스를 해소하다 (giải tỏa stress) là collocation chuẩn 100% trong đề Đọc và Viết TOPIK II.',
      whyWrong: '② 유발하다 (gây ra stress); ③ làm nặng thêm; ④ bỏ mặc.',
      studyTip: 'Cụm ăn điểm: 스트레스가 쌓이다 (tích tụ) → 스트레스를 해소하다 / 풀다 (giải tỏa).'
    },

    // --- CHẶNG 06: DAY 16–18 (MÔI TRƯỜNG, KHÍ HẬU & ĐÔ THỊ) ---
    {
      id: 'ex-v06-1', book: 'vocab', lessonId: 'vocab-06',
      examRef: 'TOPIK II · Kỳ 47 · Đọc Câu 1', type: 'Câu 1–2 · Từ vựng & Collocation', level: 'Cấp 4',
      pattern: '온실가스를 배출하다 (Thải khí nhà kính)',
      stem: '지구 온난화를 막기 위해서는 공장 및 자동차에서 (          ) 온실가스의 양을 줄여야 한다.',
      translation: 'Để ngăn chặn nóng lên toàn cầu, cần giảm lượng khí nhà kính thải ra từ nhà máy và ô tô.',
      opts: ['배출되는', '보존되는', '재활용되는', '절약되는'], ans: 0,
      whyRight: '배출하다/배출되다 (thải ra, phát thải) là động từ chuẩn đi với 온실가스 (khí nhà kính), 오염 물질 (chất ô nhiễm).',
      whyWrong: '② được bảo tồn; ③ được tái chế; ④ được tiết kiệm.',
      studyTip: 'Cụm môi trường Câu 54: 온실가스를 배출하다 · 일회용품 사용을 줄이다 · 분리배출하다 (phân loại rác).'
    },
    {
      id: 'ex-v06-2', book: 'vocab', lessonId: 'vocab-06',
      examRef: 'TOPIK II · Kỳ 60 · Đọc Câu 4', type: 'Câu 3–4 · Đồng nghĩa', level: 'Cấp 4–5',
      pattern: '친환경적 (Thân thiện môi trường) / 지속 가능한 (Bền vững)',
      stem: '최근 기업들은 자연을 해치지 않는 <u>친환경적인</u> 포장재 개발에 앞장서고 있다.',
      translation: 'Gần đây các doanh nghiệp đi đầu trong việc phát triển vật liệu đóng gói thân thiện với môi trường không làm hại tự nhiên.',
      opts: ['환경 친화적인', '일회용의', '인공적인', '비효율적인'], ans: 0,
      whyRight: '친환경적 đồng nghĩa trực tiếp với 환경 친화적 (thân thiện với môi trường).',
      whyWrong: '② dùng 1 lần; ③ nhân tạo; ④ kém hiệu quả.',
      studyTip: 'Từ khóa tủ Câu 54 chủ đề môi trường: 친환경 (xanh), 탄소 중립 (trung hòa carbon), 지속 가능한 발전 (phát triển bền vững).'
    },
    {
      id: 'ex-v06-3', book: 'vocab', lessonId: 'vocab-06',
      examRef: 'TOPIK II · Kỳ 64 · Đọc Câu 16', type: 'Câu 16–18 · Mạch văn', level: 'Cấp 5',
      pattern: '생태계 파괴 / 멸종 위기',
      stem: '무분별한 개발로 산림이 사라지면서 수많은 야생 동식물이 (          ) 위기에 처해 있다.',
      translation: 'Khi rừng biến mất do khai thác bừa bãi, vô số động thực vật hoang dã đang rơi vào nguy cơ tuyệt chủng.',
      opts: ['멸종', '번식', '복원', '보호'], ans: 0,
      whyRight: '멸종 위기에 처하다 (đứng trước nguy cơ tuyệt chủng) là cụm học thuật hay xuất hiện ở bài Đọc khoa học 30–45.',
      whyWrong: '② sinh sôi; ③ phục hồi; ④ bảo vệ.',
      studyTip: 'Gốc Hán: 멸(滅 = diệt) + 종(種 = giống loài) = 멸종 (tuyệt chủng) | 복원 (phục nguyên).'
    },
    {
      id: 'ex-v06-4', book: 'vocab', lessonId: 'vocab-06',
      examRef: 'TOPIK II · Kỳ 91 · Đọc Câu 2', type: 'Câu 1–2 · Từ vựng & Collocation', level: 'Cấp 4–5',
      pattern: '대체 에너지 (Năng lượng thay thế)',
      stem: '화석 연료의 고갈에 대비해 태양광이나 풍력 같은 (          ) 에너지 연구가 활발하다.',
      translation: 'Để ứng phó với việc cạn kiệt nhiên liệu hóa thạch, nghiên cứu năng lượng tái tạo/thay thế như mặt trời và gió đang diễn ra sôi nổi.',
      opts: ['대체', '소비', '오염', '낭비'], ans: 0,
      whyRight: '대체 에너지 / 재생 에너지 (năng lượng thay thế / tái tạo) là giải pháp chuẩn khi nhắc tới 화석 연료 고갈 (cạn kiệt nhiên liệu hóa thạch).',
      whyWrong: '② tiêu thụ; ③ ô nhiễm; ④ lãng phí.',
      studyTip: 'Nhớ cụm: 자원이 고갈되다 (tài nguyên cạn kiệt) → 대체 에너지를 개발하다 (phát triển năng lượng thay thế).'
    },

    // --- CHẶNG 07: DAY 19–21 (VĂN HÓA, NGHỆ THUẬT & ĐA VĂN HÓA) ---
    {
      id: 'ex-v07-1', book: 'vocab', lessonId: 'vocab-07',
      examRef: 'TOPIK II · Kỳ 47 · Đọc Câu 2', type: 'Câu 1–2 · Từ vựng & Collocation', level: 'Cấp 4–5',
      pattern: '전통을 계승하다 (Kế thừa truyền thống)',
      stem: '조상으로부터 물려받은 소중한 문화유산을 원형 그대로 보존하고 후대에 (          ) 한다.',
      translation: 'Cần bảo tồn nguyên trạng di sản văn hóa quý giá nhận từ tổ tiên và kế thừa truyền lại cho thế hệ sau.',
      opts: ['계승해야', '파괴해야', '모방해야', '폐지해야'], ans: 0,
      whyRight: '계승하다 (kế thừa, tiếp nối) là cặp đôi vàng đi cùng 보존하다 (bảo tồn) trong các bài đọc văn hóa lịch sử.',
      whyWrong: '② phá hủy; ③ bắt chước sao chép; ④ bãi bỏ.',
      studyTip: 'Cặp từ văn hóa chuẩn TOPIK: 문화재를 보존하다 (bảo tồn) + 전통을 계승하다 (kế thừa).'
    },
    {
      id: 'ex-v07-2', book: 'vocab', lessonId: 'vocab-07',
      examRef: 'TOPIK II · Kỳ 52 · Đọc Câu 1', type: 'Câu 1–2 · Từ vựng & Collocation', level: 'Cấp 4',
      pattern: '감상하다 vs 관람하다',
      stem: '주말에 국립중앙박물관에 가서 고려 청자 특별 전시회를 (          ).',
      translation: 'Cuối tuần tôi đã đến Bảo tàng Quốc gia để tham quan triển lãm đặc biệt gốm men ngọc Goryeo.',
      opts: ['관람했다', '청취했다', '진료했다', '처방했다'], ans: 0,
      whyRight: '전시회 / 공연을 관람하다 (đi xem triển lãm / buổi biểu diễn tại địa điểm tổ chức).',
      whyWrong: '② nghe đài/nhạc; ③ khám bệnh; ④ kê đơn thuốc.',
      studyTip: 'Phân biệt nhanh: 전시회/공연을 관람하다 (đến xem trực tiếp) | 음악/그림을 감상하다 (thưởng thức cảm thụ).'
    },
    {
      id: 'ex-v07-3', book: 'vocab', lessonId: 'vocab-07',
      examRef: 'TOPIK II · Kỳ 64 · Đọc Câu 3', type: 'Câu 3–4 · Đồng nghĩa', level: 'Cấp 4–5',
      pattern: '독창적이다 (Độc đáo sáng tạo) ↔ 모방적이다',
      stem: '그 작가의 작품은 남을 따라 하지 않은 <u>독창적인</u> 표현 방식으로 세계적인 주목을 받았다.',
      translation: 'Tác phẩm của nghệ sĩ đó nhận được sự chú ý toàn cầu nhờ cách thể hiện độc đáo sáng tạo không bắt chước ai.',
      opts: ['창의적이고 고유한', '평범하고 흔한', '진부하고 낡은', '단순하고 지루한'], ans: 0,
      whyRight: '독창적 (độc sáng, độc đáo sáng tạo) đồng nghĩa với 창의적이고 고유한 (sáng tạo và riêng biệt).',
      whyWrong: '② bình thường phổ biến; ③ sáo rỗng cũ kỹ; ④ đơn giản nhàm chán.',
      studyTip: 'Gốc Hán: 독(獨 = độc nhất) + 창(創 = sáng tạo) = 독창적 (độc đáo sáng tạo).'
    },
    {
      id: 'ex-v07-4', book: 'vocab', lessonId: 'vocab-07',
      examRef: 'TOPIK II · Kỳ 83 · Đọc Câu 17', type: 'Câu 16–18 · Mạch văn', level: 'Cấp 4–5',
      pattern: '편견을 없애다 / 다양성을 존중하다',
      stem: '다문화 사회가 성숙해지려면 서로의 문화적 차이를 인정하고 타인에 대한 (          ) 버려야 한다.',
      translation: 'Để xã hội đa văn hóa trưởng thành, cần thừa nhận khác biệt văn hóa của nhau và từ bỏ định kiến với người khác.',
      opts: ['편견을', '존중을', '배려를', '이해를'], ans: 0,
      whyRight: '편견을 버리다 / 없애다 (từ bỏ/xóa bỏ định kiến) đi liền với 문화적 차이를 인정하다 trong bài đọc đa văn hóa.',
      whyWrong: '② sự tôn trọng; ③ sự quan tâm; ④ sự thấu hiểu — đều là giá trị cần giữ, không thể "버리다" (vứt bỏ).',
      studyTip: 'Bộ từ đa văn hóa Câu 54: 편견 / 고정관념 (định kiến) · 다양성 존중 (tôn trọng đa dạng) · 상호 이해 (hiểu nhau).'
    },

    // --- CHẶNG 08: DAY 22–24 (KHOA HỌC, AI & TRUYỀN THÔNG) ---
    {
      id: 'ex-v08-1', book: 'vocab', lessonId: 'vocab-08',
      examRef: 'TOPIK II · Kỳ 52 · Đọc Câu 2', type: 'Câu 1–2 · Từ vựng & Collocation', level: 'Cấp 4–5',
      pattern: '개인정보 유출 (Rò rỉ thông tin cá nhân)',
      stem: '디지털 서비스 이용이 늘어나면서 해킹으로 인한 개인정보 (          ) 피해 사례도 급증하고 있다.',
      translation: 'Cùng với việc gia tăng sử dụng dịch vụ số, các vụ thiệt hại do rò rỉ thông tin cá nhân vì hack cũng tăng vọt.',
      opts: ['유출', '보안', '보호', '저장'], ans: 0,
      whyRight: '개인정보 유출 (rò rỉ dữ liệu cá nhân) là cụm danh từ tủ xuất hiện dày đặc trong chủ đề IT & SNS.',
      whyWrong: '② bảo mật; ③ bảo vệ; ④ lưu trữ — đều là mặt phòng thủ, không đi với 피해 (thiệt hại).',
      studyTip: 'Cụm rủi ro công nghệ Câu 54: 개인정보 유출 (rò rỉ dữ liệu) · 사생활 침해 (xâm phạm đời tư) · 가짜 뉴스 (tin giả).'
    },
    {
      id: 'ex-v08-2', book: 'vocab', lessonId: 'vocab-08',
      examRef: 'TOPIK II · Kỳ 60 · Đọc Câu 4', type: 'Câu 3–4 · Đồng nghĩa', level: 'Cấp 5',
      pattern: '순기능 ↔ 역기능 (Mặt tích cực ↔ Mặt trái)',
      stem: 'SNS는 빠른 정보 공유라는 <u>순기능</u>도 있지만 허위 정보 확산이라는 부작용도 크다.',
      translation: 'SNS có mặt tích cực là chia sẻ thông tin nhanh nhưng cũng có tác hại lớn là lan truyền tin sai lệch.',
      opts: ['긍정적인 역할', '부정적인 영향', '기술적인 한계', '법적인 처벌'], ans: 0,
      whyRight: '순기능 (chức năng thuận / mặt tích cực) đồng nghĩa chuẩn xác với 긍정적인 역할 (vai trò tích cực).',
      whyWrong: '② ảnh hưởng tiêu cực (đây là 역기능 — trái nghĩa!); ③ giới hạn kỹ thuật; ④ hình phạt pháp lý.',
      studyTip: 'Dùng cặp từ Hán-Hàn đắt giá này trong Câu 54 để ăn điểm từ vựng cao cấp: 순기능 ↔ 역기능!'
    },
    {
      id: 'ex-v08-3', book: 'vocab', lessonId: 'vocab-08',
      examRef: 'TOPIK II · Kỳ 64 · Đọc Câu 18', type: 'Câu 16–18 · Mạch văn', level: 'Cấp 5',
      pattern: '비판적으로 수용하다 (Tiếp nhận có phản biện)',
      stem: '인터넷에 넘쳐나는 정보 중에는 사실과 다른 내용도 많으므로 이용자가 정보를 (          ) 수용하는 태도가 필요하다.',
      translation: 'Trong biển thông tin trên mạng có nhiều nội dung sai sự thật nên người dùng cần thái độ tiếp nhận thông tin một cách có phản biện.',
      opts: ['비판적으로', '맹목적으로', '무조건', '수동적으로'], ans: 0,
      whyRight: '정보를 비판적으로 수용하다 (tiếp nhận thông tin có chọn lọc/phản biện) là câu giải pháp chuẩn mực về truyền thông.',
      whyWrong: '② 맹목적으로 (mù quáng); ③ vô điều kiện; ④ thụ động — đều dẫn tới tin vào tin giả.',
      studyTip: 'Cặp trái nghĩa truyền thông: 비판적 수용 (tiếp nhận phản biện) ↔ 맹목적 수용 (tin mù quáng).'
    },
    {
      id: 'ex-v08-4', book: 'vocab', lessonId: 'vocab-08',
      examRef: 'TOPIK II · Kỳ 91 · Đọc Câu 2', type: 'Câu 1–2 · Từ vựng & Collocation', level: 'Cấp 4–5',
      pattern: '의존도가 높아지다 (Mức độ phụ thuộc tăng)',
      stem: '청소년들의 스마트폰 (          ) 지나치게 높아지면 대면 소통 능력과 집중력이 떨어질 수 있다.',
      translation: 'Nếu mức độ phụ thuộc vào smartphone của thanh thiếu niên tăng quá cao, năng lực giao tiếp trực tiếp và tập trung có thể giảm.',
      opts: ['의존도가', '만족도가', '신뢰도가', '이해도가'], ans: 0,
      whyRight: '의존도가 높아지다 (mức độ phụ thuộc tăng cao) luôn đi với ngữ cảnh nghiện công nghệ/smartphone.',
      whyWrong: '② mức độ hài lòng; ③ độ tin cậy; ④ mức độ hiểu biết.',
      studyTip: 'Hậu tố -도(度 = mức độ): 의존도 (độ phụ thuộc), 만족도 (độ hài lòng), 신뢰도 (độ tin cậy), 선호도 (độ ưa chuộng).'
    },

    // --- CHẶNG 09: DAY 25–27 (XÃ HỘI, DÂN SỐ & CHÍNH SÁCH) ---
    {
      id: 'ex-v09-1', book: 'vocab', lessonId: 'vocab-09',
      examRef: 'TOPIK II · Kỳ 47 · Đọc Câu 1', type: 'Câu 1–2 · Từ vựng & Collocation', level: 'Cấp 4–5',
      pattern: '저출산·고령화 / 대책을 마련하다',
      stem: '저출산과 고령화 문제가 심화됨에 따라 정부는 실효성 있는 (          ) 마련하기 위해 고심하고 있다.',
      translation: 'Khi vấn đề tỷ lệ sinh thấp và già hóa dân số trầm trọng thêm, chính phủ đang trăn trở lập ra đối sách thực tế.',
      opts: ['대책을', '갈등을', '편견을', '피해를'], ans: 0,
      whyRight: '대책을 마련하다 (chuẩn bị/đưa ra đối sách) là cụm hành động chuẩn mực của nhà nước trước vấn đề xã hội.',
      whyWrong: '② mâu thuẫn; ③ định kiến; ④ thiệt hại — là thứ cần giải quyết chứ không phải "lập ra".',
      studyTip: '3 cụm hành động chính sách cho Câu 54: 대책을 마련하다 · 제도를 개선하다 · 정책을 시행하다.'
    },
    {
      id: 'ex-v09-2', book: 'vocab', lessonId: 'vocab-09',
      examRef: 'TOPIK II · Kỳ 60 · Đọc Câu 3', type: 'Câu 3–4 · Đồng nghĩa', level: 'Cấp 5',
      pattern: '규제를 완화하다 ↔ 강화하다 (Nới lỏng ↔ Siết chặt)',
      stem: '정부는 기업의 신규 투자를 촉진하기 위해 불필요한 행정 규제를 대폭 <u>완화하기로</u> 했다.',
      translation: 'Chính phủ quyết định nới lỏng mạnh các quy định hành chính không cần thiết để thúc đẩy đầu tư mới.',
      opts: ['느슨하게 줄이기로', '더욱 엄격하게 강화하기로', '새롭게 제정하기로', '무조건 유지하기로'], ans: 0,
      whyRight: '규제를 완화하다 (nới lỏng/giảm nhẹ quy định) đồng nghĩa với 느슨하게 줄이다.',
      whyWrong: '② 강화하다 (siết chặt — TRÁI NGHĨA!); ③ ban hành mới; ④ giữ nguyên.',
      studyTip: 'Cặp chính sách cực hay thi bản tin Nghe/Đọc: 규제를 강화하다 (siết) ↔ 규제를 완화하다 (nới).'
    },
    {
      id: 'ex-v09-3', book: 'vocab', lessonId: 'vocab-09',
      examRef: 'TOPIK II · Kỳ 64 · Đọc Câu 17', type: 'Câu 16–18 · Mạch văn', level: 'Cấp 5',
      pattern: '사회적 합의를 이끌어 내다 (Tạo đồng thuận xã hội)',
      stem: '이해관계가 첨예하게 대립하는 법안일수록 충분한 공론화 과정을 거쳐 사회적 (          ) 이끌어 내야 한다.',
      translation: 'Dự luật càng có xung đột lợi ích gay gắt thì càng cần qua thảo luận công khai đầy đủ để tạo đồng thuận xã hội.',
      opts: ['합의를', '분열을', '차별을', '독점을'], ans: 0,
      whyRight: '사회적 합의를 이끌어 내다 (đạt được/tạo ra sự đồng thuận xã hội) giải quyết mâu thuẫn lợi ích (대립).',
      whyWrong: '② sự chia rẽ; ③ phân biệt đối xử; ④ độc quyền.',
      studyTip: 'Gốc Hán: 합(合 = hợp) + 의(意 = ý) = 합의 (hiệp ý = đồng thuận).'
    },
    {
      id: 'ex-v09-4', book: 'vocab', lessonId: 'vocab-09',
      examRef: 'TOPIK II · Kỳ 83 · Đọc Câu 2', type: 'Câu 1–2 · Từ vựng & Collocation', level: 'Cấp 4–5',
      pattern: '양극화 (Phân hóa giàu nghèo) / 복지 확대',
      stem: '소득 (          ) 심해질수록 취약 계층을 보호하는 사회 안전망과 복지 제도의 역할이 중요해진다.',
      translation: 'Phân hóa thu nhập càng sâu sắc thì vai trò của mạng lưới an sinh xã hội và chế độ phúc lợi bảo vệ nhóm yếu thế càng quan trọng.',
      opts: ['양극화가', '평등화가', '안정화가', '대중화가'], ans: 0,
      whyRight: '소득 양극화 (phân hóa giàu nghèo/thu nhập) là khái niệm thời sự trọng tâm gắn với 복지 (phúc lợi) & 취약 계층 (nhóm yếu thế).',
      whyWrong: '② bình đẳng hóa; ③ ổn định hóa; ④ đại chúng hóa.',
      studyTip: 'Nhớ cụm thời sự: 소득 양극화 (phân hóa thu nhập) · 세대 갈등 (mâu thuẫn thế hệ) · 복지 확충 (mở rộng phúc lợi).'
    },

    // --- CHẶNG 10: DAY 28–30 (GỐC HÁN-HÀN, PHÓ TỪ & THÀNH NGỮ) ---
    {
      id: 'ex-v10-1', book: 'vocab', lessonId: 'vocab-10',
      examRef: 'TOPIK II · Kỳ 36 · Đọc Câu 4', type: 'Câu 3–4 · Đồng nghĩa', level: 'Cấp 4',
      pattern: 'Thành ngữ: 발이 넓다 (Quan hệ rộng)',
      stem: '김 과장님은 성격이 원만하고 <u>발이 넓어서</u> 모르는 사람이 거의 없다.',
      translation: 'Trưởng phòng Kim tính cách hòa đồng và quan hệ rộng nên hầu như chẳng có ai là không quen.',
      opts: ['아는 사람이 매우 많아서', '걸음이 매우 빨라서', '출장을 자주 가서', '신발 크기가 커서'], ans: 0,
      whyRight: '발이 넓다 (nghĩa đen: chân rộng) là thành ngữ kinh điển mang nghĩa "quan hệ xã giao rộng, quen biết nhiều người".',
      whyWrong: '② đi nhanh; ③ hay đi công tác; ④ cỡ giày to (bẫy dịch nghĩa đen!).',
      studyTip: '5 thành ngữ cơ thể hay thi nhất: 발이 넓다 (quen rộng) · 눈이 높다 (kén chọn) · 귀가 얇다 (cả tin) · 입이 무겁다 (kín miệng) · 손이 크다 (hào phóng).'
    },
    {
      id: 'ex-v10-2', book: 'vocab', lessonId: 'vocab-10',
      examRef: 'TOPIK II · Kỳ 52 · Đọc Câu 3', type: 'Câu 3–4 · Đồng nghĩa', level: 'Cấp 4–5',
      pattern: 'Thành ngữ: 한눈을 팔다 (Lơ đãng mất tập trung)',
      stem: '운전할 때 잠시라도 <u>한눈을 팔면</u> 큰 사고로 이어질 수 있으니 주의해야 한다.',
      translation: 'Khi lái xe chỉ cần lơ đãng một chút thôi cũng có thể dẫn đến tai nạn lớn nên phải cẩn thận.',
      opts: ['다른 데에 정신을 빼앗기면', '한쪽 눈을 감으면', '속도를 줄이면', '길을 물어보면'], ans: 0,
      whyRight: '한눈을 팔다 nghĩa là mất tập trung, để tâm trí đi nơi khác (다른 데에 정신을 빼앗기다).',
      whyWrong: '② nhắm 1 mắt (bẫy nghĩa đen!); ③ giảm tốc độ; ④ hỏi đường.',
      studyTip: 'Khi gặp thành ngữ trong Câu 3–4, luôn LOẠI NGAY đáp án dịch sát nghĩa đen theo từng chữ!'
    },
    {
      id: 'ex-v10-3', book: 'vocab', lessonId: 'vocab-10',
      examRef: 'TOPIK II · Kỳ 64 · Đọc Câu 1', type: 'Câu 1–2 · Từ vựng & Collocation', level: 'Cấp 4–5',
      pattern: 'Phó từ nối: 비록 ~ 지만 / 하마터면 ~ ㄹ 뻔하다',
      stem: '(          ) 출발은 남들보다 늦었지만 끝까지 포기하지 않고 노력해 목표를 이루었다.',
      translation: 'Tuy xuất phát muộn hơn người khác nhưng không bỏ cuộc đến cùng nên tôi đã đạt mục tiêu.',
      opts: ['비록', '마치', '과연', '결코'], ans: 0,
      whyRight: 'Phó từ "비록" (tuy rằng, cho dù) luôn bắt cặp cố định với đuôi nhượng bộ "-지만 / -더라도 / -아/어도".',
      whyWrong: '② 마치 (hệt như — đi với 처럼/듯); ③ 과연 (quả nhiên); ④ 결코 (tuyệt đối không — đi với phủ định 안/지 않다).',
      studyTip: 'Thuộc 5 cặp phó từ – đuôi câu ăn trọn Câu 1–2: 비록~지만 · 마치~처럼 · 결코~지 않다 · 설마~겠어? · 하마터면~ㄹ 뻔했다.'
    },
    {
      id: 'ex-v10-4', book: 'vocab', lessonId: 'vocab-10',
      examRef: 'TOPIK II · Kỳ 91 · Đọc Câu 4', type: 'Câu 3–4 · Đồng nghĩa', level: 'Cấp 4–5',
      pattern: 'Tục ngữ: 소 잃고 외양간 고친다',
      stem: '사고가 이미 터진 뒤에야 안전 점검을 강화한다니, 말 그대로 <u>소 잃고 외양간 고치는</u> 격이다.',
      translation: 'Tai nạn nổ ra rồi mới siết kiểm tra an toàn, đúng nghĩa là mất bò mới lo làm chuồng.',
      opts: ['일이 잘못된 뒤에 뒤늦게 수습하는', '미리 철저하게 대비하는', '작은 이익을 얻으려다 크게 잃는', '꾸준히 노력해 결국 성공하는'], ans: 0,
      whyRight: '소 잃고 외양간 고친다 = mất bò mới sửa chuồng → sự việc hỏng rồi mới muộn màng khắc phục (뒤늦게 수습하다).',
      whyWrong: '② chuẩn bị trước (trái nghĩa); ③ tham bát bỏ mâm; ④ kiên trì thành công.',
      studyTip: 'Ghi nhớ 3 tục ngữ hay ra nhất: 소 잃고 외양간 고친다 (mất bò mới lo làm chuồng) · 티끌 모아 태산 (tích tiểu thành đại) · 시작이 반이다 (đầu xuôi đuôi lọt).'
    },
  ];

  function escapeHtml(s) {
    return String(s || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {}
  }

  function getWrongSet() {
    const arr = readJson(STORAGE_WRONG, []);
    return new Set(Array.isArray(arr) ? arr : []);
  }

  function updateWrongSet(results) {
    const set = getWrongSet();
    results.forEach((r) => {
      if (r.isCorrect) set.delete(r.q.id);
      else set.add(r.q.id);
    });
    writeJson(STORAGE_WRONG, Array.from(set));
    return set;
  }

  function saveBestScore(scopeKey, correct, total) {
    const hist = readJson(STORAGE_HISTORY, {});
    const pct = total ? Math.round((correct / total) * 100) : 0;
    const prev = hist[scopeKey] || { bestPct: 0, attempts: 0 };
    hist[scopeKey] = {
      bestPct: Math.max(prev.bestPct || 0, pct),
      lastPct: pct,
      lastCorrect: correct,
      lastTotal: total,
      attempts: (prev.attempts || 0) + 1,
      updatedAt: Date.now(),
    };
    writeJson(STORAGE_HISTORY, hist);
    return hist[scopeKey];
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  const CIRCLED = ['①', '②', '③', '④'];
  function randomizeQuestionOptions(q) {
    const perm = shuffle([0, 1, 2, 3]);
    const oldToNew = new Array(4);
    perm.forEach((oldIdx, newIdx) => {
      oldToNew[oldIdx] = newIdx;
    });
    const newOpts = perm.map((oldIdx) => q.opts[oldIdx]);
    const newAns = oldToNew[q.ans];
    const newWhyWrong = String(q.whyWrong || '').replace(/[①②③④]/g, (ch) => {
      const oldIdx = CIRCLED.indexOf(ch);
      return oldIdx >= 0 ? CIRCLED[oldToNew[oldIdx]] : ch;
    });
    return { ...q, opts: newOpts, ans: newAns, whyWrong: newWhyWrong };
  }

  function estimateTopikBand(pct) {
    if (pct >= 90) return { grade: 'TOPIK II · Cấp 6 (Xuất sắc)', cls: 'band-6', advice: 'Độ chính xác cao. Bạn có thể áp dụng trực tiếp các cấu trúc này vào bài Viết Câu 53–54 để tối ưu điểm tổng.' };
    if (pct >= 75) return { grade: 'TOPIK II · Cấp 5 (Vững chắc)', cls: 'band-5', advice: 'Bạn nắm vững khung ngữ pháp và từ vựng cốt lõi. Ôn kỹ các câu làm sai bên dưới để đạt mốc Cấp 6.' };
    if (pct >= 60) return { grade: 'TOPIK II · Cấp 4 (Khá tốt)', cls: 'band-4', advice: 'Đủ nền tảng vượt ngưỡng Cấp 4. Chú ý phần phân tích đáp án sai để tránh bẫy chủ ngữ, thì và văn viết.' };
    if (pct >= 45) return { grade: 'TOPIK II · Cấp 3 (Đang xây nền)', cls: 'band-3', advice: 'Ôn lại Thẻ công thức và Bảng che nghĩa phía trên trước khi làm lại riêng các câu sai.' };
    return { grade: 'Cần củng cố nền tảng', cls: 'band-low', advice: 'Đọc kỹ phần giải thích từng câu bên dưới, ghi nhớ các ràng buộc chính rồi làm lại từ đầu.' };
  }

  function renderSpeakableStem(stem) {
    return stem.replace(/<[^>]+>/g, '').replace(/\(\s+\)/g, '빈칸');
  }

  function formatDuration(sec) {
    const s = Math.max(1, Math.round(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return m > 0 ? `${m}p ${String(r).padStart(2, '0')}s` : `${r}s`;
  }

  const BOOK_LABELS = {
    grammar: 'Cuốn 01: Ngữ pháp Trung cấp',
    vocab: 'Cuốn 02: Từ vựng 30 Ngày',
    writing: 'Cuốn 03: Viết TOPIK II (51–54)',
  };

  const LESSON_CATALOG = [
    { id: 'bai-01', book: 'grammar', label: 'NP Bài 01 · Bất quy tắc & Định ngữ', url: 'lessons/bai-01-nen-tang-topik-va-7-bat-quy-tac.html' },
    { id: 'bai-02', book: 'grammar', label: 'NP Bài 02 · Phỏng đoán (추측)', url: 'lessons/bai-02-bieu-hien-phong-doan-va-du-doan.html' },
    { id: 'bai-03', book: 'grammar', label: 'NP Bài 03 · Tương phản & Nhượng bộ', url: 'lessons/bai-03-tuong-phan-nhuong-bo-va-chuyen-y.html' },
    { id: 'bai-04', book: 'grammar', label: 'NP Bài 04 · Nguyên nhân & Lý do', url: 'lessons/bai-04-nguyen-nhan-ly-do-va-ket-qua.html' },
    { id: 'bai-05', book: 'grammar', label: 'NP Bài 05 · Điều kiện & Giả định', url: 'lessons/bai-05-dieu-kien-gia-dinh-va-mo-rong.html' },
    { id: 'bai-06', book: 'grammar', label: 'NP Bài 06 · Mục đích & Thói quen', url: 'lessons/bai-06-muc-dich-no-luc-va-thoi-quen.html' },
    { id: 'bai-07', book: 'grammar', label: 'NP Bài 07 · Thời gian & Trình tự', url: 'lessons/bai-07-thoi-gian-trinh-tu-va-song-song.html' },
    { id: 'bai-08', book: 'grammar', label: 'NP Bài 08 · Lựa chọn & So sánh', url: 'lessons/bai-08-lua-chon-so-sanh-va-muc-do.html' },
    { id: 'bai-09', book: 'grammar', label: 'NP Bài 09 · Trích dẫn gián tiếp', url: 'lessons/bai-09-trich-dan-gian-tiep-va-rut-gon.html' },
    { id: 'bai-10', book: 'grammar', label: 'NP Bài 10 · Bị động & Sai khiến', url: 'lessons/bai-10-bi-dong-va-sai-khien.html' },
    { id: 'bai-11', book: 'grammar', label: 'NP Bài 11 · Hối tiếc & Hồi tưởng', url: 'lessons/bai-11-hoi-tiec-bat-ngo-hoi-tuong-va-giai-thich.html' },
    { id: 'bai-12', book: 'grammar', label: 'NP Bài 12 · Văn viết & Tổng ôn', url: 'lessons/bai-12-van-viet-hoc-thuat-va-tong-on-topik-ii.html' },
    { id: 'vocab-01', book: 'vocab', label: 'TV Day 01–03 · Con người & Tính cách', url: 'vocab/day-01-03-con-nguoi-tinh-cach-cam-xuc.html' },
    { id: 'vocab-02', book: 'vocab', label: 'TV Day 04–06 · Sinh hoạt & Tiêu dùng', url: 'vocab/day-04-06-sinh-hoat-nha-o-tieu-dung.html' },
    { id: 'vocab-03', book: 'vocab', label: 'TV Day 07–09 · Giáo dục & Nghề nghiệp', url: 'vocab/day-07-09-giao-duc-hoc-tap-nghe-nghiep.html' },
    { id: 'vocab-04', book: 'vocab', label: 'TV Day 10–12 · Kinh tế & Thị trường', url: 'vocab/day-10-12-kinh-te-tai-chinh-thi-truong.html' },
    { id: 'vocab-05', book: 'vocab', label: 'TV Day 13–15 · Y tế & Sức khỏe', url: 'vocab/day-13-15-y-te-suc-khoe-the-thao.html' },
    { id: 'vocab-06', book: 'vocab', label: 'TV Day 16–18 · Môi trường & Đô thị', url: 'vocab/day-16-18-moi-truong-thien-nhien-do-thi.html' },
    { id: 'vocab-07', book: 'vocab', label: 'TV Day 19–21 · Văn hóa & Đa văn hóa', url: 'vocab/day-19-21-van-hoa-nghe-thuat-lich-su.html' },
    { id: 'vocab-08', book: 'vocab', label: 'TV Day 22–24 · Khoa học & AI/SNS', url: 'vocab/day-22-24-khoa-hoc-cong-nghe-truyen-thong.html' },
    { id: 'vocab-09', book: 'vocab', label: 'TV Day 25–27 · Xã hội & Chính sách', url: 'vocab/day-25-27-xa-hoi-chinh-tri-phap-luat.html' },
    { id: 'vocab-10', book: 'vocab', label: 'TV Day 28–30 · Hán-Hàn & Thành ngữ', url: 'vocab/day-28-30-han-han-pho-tu-thanh-ngu-tuc-ngu.html' },
    { id: 'writing-01', book: 'writing', label: 'Viết 01 · Câu 51 Công vụ (1–5)', url: 'writing/bai-01-cau-51-nen-tang-va-5-dang-cong-vu.html' },
    { id: 'writing-02', book: 'writing', label: 'Viết 02 · Câu 51 Ứng xử (6–10)', url: 'writing/bai-02-cau-51-5-dang-ung-xu-va-de-du-doan.html' },
    { id: 'writing-03', book: 'writing', label: 'Viết 03 · Câu 52 Mô hình 1–4', url: 'writing/bai-03-cau-52-nen-tang-va-4-mo-hinh-dau.html' },
    { id: 'writing-04', book: 'writing', label: 'Viết 04 · Câu 52 Mô hình 5–7', url: 'writing/bai-04-cau-52-3-mo-hinh-nang-cao-va-de-du-doan.html' },
    { id: 'writing-05', book: 'writing', label: 'Viết 05 · Câu 53 원고지 & 4 Biểu đồ', url: 'writing/bai-05-cau-53-luat-wongoji-va-4-dang-bieu-do.html' },
    { id: 'writing-06', book: 'writing', label: 'Viết 06 · Câu 53 7 Hộp Kết quả', url: 'writing/bai-06-cau-53-7-mo-dun-ket-qua-khao-sat.html' },
    { id: 'writing-07', book: 'writing', label: 'Viết 07 · Câu 53 8 Khuôn 300자', url: 'writing/bai-07-cau-53-8-khuon-vang-300-chu.html' },
    { id: 'writing-08', book: 'writing', label: 'Viết 08 · Câu 54 문어체 & Từ nối', url: 'writing/bai-08-cau-54-chuyen-doi-van-viet-va-tu-noi.html' },
    { id: 'writing-09', book: 'writing', label: 'Viết 09 · Câu 54 Đoạn 200자 (1–6)', url: 'writing/bai-09-cau-54-viet-doan-van-6-dang-dau.html' },
    { id: 'writing-10', book: 'writing', label: 'Viết 10 · Câu 54 Mở/Kết & (7–11)', url: 'writing/bai-10-cau-54-5-dang-nang-cao-va-mo-ket-bai.html' },
    { id: 'writing-11', book: 'writing', label: 'Viết 11 · Câu 54 5 Khuôn 700자', url: 'writing/bai-11-cau-54-5-khuon-vang-700-chu.html' },
    { id: 'writing-12', book: 'writing', label: 'Viết 12 · 50 Phút & 5 Đề Full', url: 'writing/bai-12-cau-54-chien-thuat-50-phut-va-5-de-full.html' },
  ];
  const LESSON_MAP = new Map(LESSON_CATALOG.map((x) => [x.id, x]));

  function getAllQuestions() {
    const extra = Array.isArray(window.TOPIK_EXAM_EXTRA) ? window.TOPIK_EXAM_EXTRA : [];
    const grammarDrills = Array.isArray(window.TOPIK_GRAMMAR_DRILLS) ? window.TOPIK_GRAMMAR_DRILLS : [];
    return EXAM_BANK.concat(extra, grammarDrills);
  }

  function matchTypeBucket(q, bucket) {
    if (bucket === 'all') return true;
    const t = q.type || '';
    if (bucket === 'c12') return t.includes('Câu 1–2');
    if (bucket === 'c34') return t.includes('Câu 3–4');
    if (bucket === 'c1618') return t.includes('Câu 16–18');
    if (bucket === 'c5152') return t.includes('Câu 51–52');
    if (bucket === 'c5354') return t.includes('Câu 53–54');
    if (bucket === 'fill') return t.includes('Điền câu');
    if (bucket === 'error') return t.includes('Bắt lỗi');
    if (bucket === 'transform') return t.includes('Biến đổi');
    if (bucket === 'conv') return t.includes('Hội thoại');
    if (bucket === 'official') return q.source !== 'practice';
    if (bucket === 'extended') return q.source === 'practice';
    return true;
  }

  function matchLevelBucket(q, lvl) {
    if (lvl === 'all') return true;
    const s = q.level || '';
    if (lvl === '34') return s.includes('3') || s === 'Cấp 4';
    if (lvl === '56') return s.includes('5') || s.includes('6');
    return true;
  }

  function formatStemHtml(stem) {
    return String(stem || '').replace(/\(\s{3,}\)/g, '<span class="ex-blank" aria-label="chỗ trống"></span>');
  }

  function renderResultReportFor(activeQuestions, answers, startedAt, isFullArena) {
    const rootPath = document.body.dataset.root || './';
    const elapsedSec = (Date.now() - startedAt) / 1000;
    const results = activeQuestions.map((q) => {
      const picked = answers.has(q.id) ? answers.get(q.id) : -1;
      return { q, picked, isCorrect: picked === q.ans };
    });
    const total = results.length;
    const correct = results.filter((r) => r.isCorrect).length;
    const wrongList = results.filter((r) => !r.isCorrect);
    const pct = total ? Math.round((correct / total) * 100) : 0;
    const band = estimateTopikBand(pct);
    const avgSec = total ? (elapsedSec / total).toFixed(1) : '0';

    const ringR = 33;
    const ringCirc = +(2 * Math.PI * ringR).toFixed(2);
    const ringOffset = +(ringCirc * (1 - pct / 100)).toFixed(2);
    const ringColor = pct >= 75 ? 'var(--emerald)' : pct >= 55 ? 'var(--indigo)' : pct >= 40 ? 'var(--amber)' : 'var(--rose)';

    const byBook = new Map();
    const byType = new Map();
    results.forEach((r) => {
      const bk = byBook.get(r.q.book) || { ok: 0, tot: 0 };
      bk.tot++;
      if (r.isCorrect) bk.ok++;
      byBook.set(r.q.book, bk);

      const cur = byType.get(r.q.type) || { ok: 0, tot: 0 };
      cur.tot++;
      if (r.isCorrect) cur.ok++;
      byType.set(r.q.type, cur);
    });

    const bookBarsHtml = byBook.size > 1
      ? `<div class="ex-panel-sub">Theo sách</div>` + Array.from(byBook.entries())
          .map(([bkKey, st]) => {
            const p = Math.round((st.ok / st.tot) * 100);
            const tone = p >= 80 ? 'var(--emerald)' : p >= 50 ? 'var(--amber)' : 'var(--rose)';
            return `<div class="ex-type-row"><div class="ex-type-meta"><span>${BOOK_LABELS[bkKey] || bkKey}</span><strong style="color:${tone};">${st.ok}/${st.tot} (${p}%)</strong></div><div class="ex-bar-track"><div class="ex-bar-fill" style="width:${p}%;background:${tone};"></div></div></div>`;
          })
          .join('') + `<div class="ex-panel-sub" style="margin-top:14px;">Theo dạng câu</div>`
      : '';

    const breakdownHtml = Array.from(byType.entries())
      .map(([typeLabel, st]) => {
        const p = Math.round((st.ok / st.tot) * 100);
        const tone = p >= 80 ? 'var(--emerald)' : p >= 50 ? 'var(--amber)' : 'var(--rose)';
        return `
          <div class="ex-type-row">
            <div class="ex-type-meta">
              <span>${escapeHtml(typeLabel)}</span>
              <strong style="color:${tone};">${st.ok}/${st.tot} (${p}%)</strong>
            </div>
            <div class="ex-bar-track"><div class="ex-bar-fill" style="width:${p}%;background:${tone};"></div></div>
          </div>`;
      })
      .join('');

    const weakLessonIds = Array.from(new Set(wrongList.map((r) => r.q.lessonId)));
    const reviewLinksHtml = isFullArena && weakLessonIds.length
      ? `<div class="ex-review-links">${weakLessonIds
          .slice(0, 6)
          .map((lid) => {
            const meta = LESSON_MAP.get(lid);
            return meta ? `<a class="ex-review-link" href="${rootPath}${meta.url}">Ôn lại: ${escapeHtml(meta.label)} →</a>` : '';
          })
          .join('')}</div>`
      : '';

    const weakPatterns = wrongList.slice(0, 8).map((r) => `<code>${escapeHtml(r.q.pattern)}</code>`).join(' · ');

    return `
      <div class="ex-report">
        <div class="ex-report-top">
          <div class="ex-gauge-wrap">
            <svg class="ex-gauge" width="80" height="80" viewBox="0 0 80 80" aria-hidden="true">
              <circle cx="40" cy="40" r="${ringR}" fill="none" stroke="var(--border)" stroke-width="6.5" />
              <circle cx="40" cy="40" r="${ringR}" fill="none" stroke="${ringColor}" stroke-width="6.5" stroke-linecap="round"
                stroke-dasharray="${ringCirc}" stroke-dashoffset="${ringOffset}" transform="rotate(-90 40 40)" />
            </svg>
            <div class="ex-gauge-val" style="color:${ringColor};">${pct}%</div>
          </div>
          <div class="ex-report-summary">
            <h4 class="ex-report-grade ${band.cls}">${band.grade}</h4>
            <p class="ex-report-advice">${band.advice}</p>
            <div class="ex-report-metrics">
              <span>Đúng <strong>${correct}/${total}</strong> câu</span>
              <span class="ex-dot">·</span>
              <span>Thời gian <strong>${formatDuration(elapsedSec)}</strong></span>
              <span class="ex-dot">·</span>
              <span>Trung bình <strong>${avgSec}s/câu</strong></span>
            </div>
          </div>
        </div>

        <div class="ex-report-grid">
          <div class="ex-report-col">
            <div class="ex-panel-title">Độ chính xác theo nhóm</div>
            ${bookBarsHtml}
            ${breakdownHtml}
          </div>
          <div class="ex-report-col">
            <div class="ex-panel-title">Điểm cần ôn lại</div>
            ${
              wrongList.length > 0
                ? `<p class="ex-weak-list"><strong>Cấu trúc làm sai (${wrongList.length} câu):</strong><br/>${weakPatterns}${wrongList.length > 8 ? ' …' : ''}</p>
                   ${reviewLinksHtml}
                   <p class="ex-weak-tip">Đã lưu <strong>${wrongList.length} câu sai</strong> vào Sổ câu sai để bạn ôn lại bất cứ lúc nào.</p>`
                : `<p class="ex-weak-list"><strong>Hoàn thành 100% chính xác.</strong> Bạn có thể tăng số câu hoặc chọn lọc cấp độ Cấp 5–6 để thử thách thêm.</p>`
            }
            <div class="ex-report-actions">
              ${wrongList.length > 0 ? `<button type="button" class="btn btn-primary" data-ex-retry-wrong>↺ Làm lại ${wrongList.length} câu sai</button>` : ''}
              <button type="button" class="btn btn-secondary" data-ex-retry-all>Trộn đề làm lại</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function createExamWidget(container, options) {
    const {
      scopeKey,
      title,
      subtitle,
      questions,
      isFullArena = false,
      onRefreshCounts = null,
      subbarHtml = '',
      onBindSubbar = null,
    } = options;

    const rootPath = document.body.dataset.root || './';
    let activeQuestions = questions.map(randomizeQuestionOptions);
    let mode = isFullArena ? 'mock' : 'practice';
    let viewMode = activeQuestions.length >= 8 ? 'focus' : 'sheet'; // 'focus' = 1 question at a time | 'sheet' = full paper
    let currentIdx = 0;
    let reviewOnlyWrong = false;
    let answers = new Map();
    let submitted = false;
    let startedAt = Date.now();
    let timerId = null;
    let remainingSec = activeQuestions.length * 70;

    function stopTimer() {
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
      }
    }

    function startMockTimer() {
      stopTimer();
      if (mode !== 'mock' || submitted) return;
      remainingSec = activeQuestions.length * 70;
      timerId = setInterval(() => {
        remainingSec--;
        const clockEl = container.querySelector('[data-exam-clock]');
        if (clockEl) {
          const mm = Math.floor(Math.max(0, remainingSec) / 60);
          const ss = Math.max(0, remainingSec) % 60;
          clockEl.textContent = `${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`;
          clockEl.classList.toggle('is-urgent', remainingSec <= 60);
        }
        if (remainingSec <= 0) {
          stopTimer();
          finishExam();
        }
      }, 1000);
    }

    function finishExam() {
      stopTimer();
      submitted = true;
      viewMode = 'sheet';
      reviewOnlyWrong = false;
      const results = activeQuestions.map((q) => {
        const picked = answers.has(q.id) ? answers.get(q.id) : -1;
        return { q, picked, isCorrect: picked === q.ans };
      });
      const correct = results.filter((r) => r.isCorrect).length;
      saveBestScore(scopeKey, correct, results.length);
      updateWrongSet(results);
      if (typeof onRefreshCounts === 'function') onRefreshCounts();
      render();
      const reportEl = container.querySelector('.ex-report');
      if (reportEl) reportEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function resetRun(nextQuestions) {
      stopTimer();
      activeQuestions = (nextQuestions || questions).map(randomizeQuestionOptions);
      answers = new Map();
      submitted = false;
      reviewOnlyWrong = false;
      currentIdx = 0;
      startedAt = Date.now();
      render();
      if (mode === 'mock') startMockTimer();
    }

    function renderQuestionBlock(q, idx, total) {
      const picked = answers.has(q.id) ? answers.get(q.id) : -1;
      const showReview = submitted || (mode === 'practice' && picked !== -1);
      const isCorrect = picked === q.ans;
      const statusCls = showReview ? (isCorrect ? 'is-ok' : 'is-bad') : '';
      const lessonMeta = LESSON_MAP.get(q.lessonId);
      const lessonLink = isFullArena && lessonMeta
        ? `<a class="ex-lesson-ref" href="${rootPath}${lessonMeta.url}">${escapeHtml(lessonMeta.label)} →</a>`
        : '';

      const optsHtml = q.opts
        .map((opt, oi) => {
          let cls = 'ex-opt';
          let mark = '';
          if (showReview) {
            if (oi === q.ans) {
              cls += ' is-correct';
              mark = '<span class="ex-opt-mark" aria-hidden="true">✓</span>';
            } else if (oi === picked && oi !== q.ans) {
              cls += ' is-wrong';
              mark = '<span class="ex-opt-mark" aria-hidden="true">✕</span>';
            }
          } else if (oi === picked) {
            cls += ' is-picked';
          }
          return `<button type="button" class="${cls}" data-ex-q="${q.id}" data-ex-opt="${oi}" ${showReview ? 'disabled' : ''}>
            <span class="ex-opt-num">${oi + 1}</span>
            <span class="ex-opt-txt">${escapeHtml(opt)}</span>
            ${mark}
          </button>`;
        })
        .join('');

      const detailHtml = showReview
        ? `
          <div class="ex-explain ${isCorrect ? 'ok' : 'bad'}">
            <div class="ex-explain-head">
              <strong class="ex-verdict">${isCorrect ? '✓ Chính xác' : `✕ Chưa đúng · Đáp án đúng: ${CIRCLED[q.ans]} ${escapeHtml(q.opts[q.ans])}`}</strong>
              <span class="ex-pattern-label">${escapeHtml(q.pattern)}</span>
            </div>
            <div class="ex-explain-rows">
              ${q.translation ? `<p><strong>Dịch nghĩa:</strong> ${escapeHtml(q.translation)}</p>` : ''}
              <p><strong>Đáp án đúng:</strong> ${escapeHtml(q.whyRight)}</p>
              <p><strong>Đáp án sai:</strong> ${escapeHtml(q.whyWrong)}</p>
            </div>
            <div class="ex-study-tip"><strong>Ghi nhớ:</strong> ${escapeHtml(q.studyTip)} ${lessonLink}</div>
          </div>`
        : '';

      const speakBtnHtml = /[가-힣]/.test(q.stem)
        ? `<button type="button" class="ex-q-tts" data-ex-speak="${escapeHtml(renderSpeakableStem(q.stem))}" title="Nghe đọc câu tiếng Hàn">🔊 Nghe</button>`
        : '';

      const numStr = String(idx + 1).padStart(2, '0');
      const metaParts = (q.source === 'practice'
        ? ['Luyện mở rộng', q.type, q.level]
        : [q.examRef, q.type, q.level]
      ).filter(Boolean).map(escapeHtml).join(' · ');

      return `
        <article class="ex-q-item ${statusCls}" data-q-index="${idx}">
          <div class="ex-q-head">
            <div class="ex-q-meta">
              <span class="ex-q-idx">${numStr}</span>
              <span class="ex-q-meta-text">${metaParts}</span>
            </div>
            ${speakBtnHtml}
          </div>
          <div class="ex-q-stem">${formatStemHtml(q.stem)}</div>
          <div class="ex-opts-grid">${optsHtml}</div>
          ${detailHtml}
        </article>`;
    }

    function render() {
      const hist = readJson(STORAGE_HISTORY, {})[scopeKey];
      const answeredCount = answers.size;
      const total = activeQuestions.length;
      const allAnswered = answeredCount === total && total > 0;
      const progressPct = total ? Math.round((answeredCount / total) * 100) : 0;

      const statusText = hist
        ? `<span class="ex-stat-inline">Kỷ lục <strong>${hist.bestPct}%</strong> · ${hist.attempts} lượt</span>`
        : `<span class="ex-stat-inline"><strong>${answeredCount}/${total}</strong> đã trả lời</span>`;

      const clockHtml = mode === 'mock' && !submitted
        ? `<span class="ex-clock" data-exam-clock>${String(Math.floor(remainingSec / 60)).padStart(2, '0')}:${String(remainingSec % 60).padStart(2, '0')}</span>`
        : '';

      // Question Navigator Strip
      const navStripHtml = total > 1
        ? `<div class="ex-nav-strip" role="navigation" aria-label="Danh sách câu hỏi">
            ${activeQuestions
              .map((q, i) => {
                const picked = answers.has(q.id) ? answers.get(q.id) : -1;
                const revealed = submitted || (mode === 'practice' && picked !== -1);
                let cls = 'ex-nav-dot';
                if (viewMode === 'focus' && !submitted && i === currentIdx) cls += ' is-current';
                if (revealed) cls += picked === q.ans ? ' is-ok' : ' is-bad';
                else if (picked !== -1) cls += ' is-picked';
                return `<button type="button" class="${cls}" data-ex-jump="${i}" title="Chuyển tới câu ${i + 1}">${i + 1}</button>`;
              })
              .join('')}
          </div>`
        : '';

      let bodyInnerHtml = '';
      if (viewMode === 'focus' && !submitted && total > 0) {
        if (currentIdx >= total) currentIdx = total - 1;
        const q = activeQuestions[currentIdx];
        bodyInnerHtml = `
          ${renderQuestionBlock(q, currentIdx, total)}
          <div class="ex-focus-foot">
            <div class="ex-focus-nav">
              <button type="button" class="ex-ghost-btn" data-ex-prev ${currentIdx === 0 ? 'disabled' : ''}>← Câu trước</button>
              <span class="ex-focus-pos">${currentIdx + 1} / ${total}</span>
              <button type="button" class="ex-ghost-btn" data-ex-next ${currentIdx >= total - 1 ? 'disabled' : ''}>Câu tiếp →</button>
            </div>
            <div class="ex-focus-submit">
              <span class="ex-progress-note">Đã chọn <strong>${answeredCount}/${total}</strong></span>
              <button type="button" class="btn btn-primary" data-ex-submit ${answeredCount === 0 ? 'disabled' : ''}>
                ${allAnswered ? 'Nộp bài &amp; xem kết quả' : `Nộp bài (${answeredCount}/${total})`}
              </button>
            </div>
          </div>`;
      } else {
        const listToRender = submitted && reviewOnlyWrong
          ? activeQuestions.map((q, i) => ({ q, i })).filter(({ q }) => answers.get(q.id) !== q.ans)
          : activeQuestions.map((q, i) => ({ q, i }));

        const wrongTotal = submitted
          ? activeQuestions.filter((q) => answers.get(q.id) !== q.ans).length
          : 0;

        const reviewFilterBar = submitted && wrongTotal > 0
          ? `<div class="ex-review-filter">
               <span class="ex-rf-label">Xem chi tiết bài làm:</span>
               <div class="ex-seg">
                 <button type="button" class="ex-seg-btn ${!reviewOnlyWrong ? 'active' : ''}" data-ex-rev="all">Tất cả (${total})</button>
                 <button type="button" class="ex-seg-btn ${reviewOnlyWrong ? 'active' : ''}" data-ex-rev="wrong">Chỉ câu sai (${wrongTotal})</button>
               </div>
             </div>`
          : '';

        const submitBar = !submitted
          ? `<div class="ex-submit-bar">
               <span class="ex-progress-note">Đã chọn <strong>${answeredCount}/${total}</strong> câu · ${mode === 'practice' ? 'Bấm Nộp bài để xem bảng thống kê độ chính xác.' : 'Chấm điểm và hiển thị giải thích chi tiết sau khi nộp.'}</span>
               <button type="button" class="btn btn-primary" data-ex-submit ${answeredCount === 0 ? 'disabled' : ''}>
                 ${allAnswered ? 'Nộp bài &amp; xem kết quả' : `Nộp bài (${answeredCount}/${total})`}
               </button>
             </div>`
          : '';

        bodyInnerHtml = `
          ${reviewFilterBar}
          <div class="ex-q-list">${listToRender.map(({ q, i }) => renderQuestionBlock(q, i, total)).join('')}</div>
          ${submitBar}`;
      }

      container.innerHTML = `
        <div class="ex-studio">
          <div class="ex-header">
            <div class="ex-header-main">
              <h3 class="ex-title">${escapeHtml(title)}</h3>
              <p class="ex-sub">${escapeHtml(subtitle)}</p>
            </div>
            <div class="ex-header-right">
              ${clockHtml}
              ${statusText}
            </div>
          </div>

          ${subbarHtml}

          <div class="ex-toolbar">
            <div class="ex-toolbar-left">
              <div class="ex-seg" role="tablist" aria-label="Chế độ làm bài">
                <button type="button" class="ex-seg-btn ${mode === 'practice' ? 'active' : ''}" data-ex-mode="practice">Luyện từng câu</button>
                <button type="button" class="ex-seg-btn ${mode === 'mock' ? 'active' : ''}" data-ex-mode="mock">Thi tính giờ</button>
              </div>
              ${!submitted && total > 1 ? `
                <div class="ex-seg" role="tablist" aria-label="Kiểu hiển thị">
                  <button type="button" class="ex-seg-btn ${viewMode === 'focus' ? 'active' : ''}" data-ex-view="focus">Từng câu</button>
                  <button type="button" class="ex-seg-btn ${viewMode === 'sheet' ? 'active' : ''}" data-ex-view="sheet">Cả đề</button>
                </div>` : ''}
            </div>
            <button type="button" class="ex-ghost-btn" data-ex-shuffle>↺ Trộn đề</button>
          </div>

          <div class="ex-progress-rail" aria-hidden="true">
            <div class="ex-progress-fill" style="width:${progressPct}%;"></div>
          </div>

          ${submitted ? renderResultReportFor(activeQuestions, answers, startedAt, isFullArena) : navStripHtml}

          <div class="ex-body">
            ${bodyInnerHtml}
          </div>
        </div>
      `;

      if (typeof onBindSubbar === 'function') onBindSubbar(container);

      container.querySelectorAll('[data-ex-mode]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const nextMode = btn.dataset.exMode;
          if (nextMode === mode) return;
          mode = nextMode;
          resetRun(activeQuestions);
        });
      });

      container.querySelectorAll('[data-ex-view]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const nextView = btn.dataset.exView;
          if (nextView === viewMode) return;
          viewMode = nextView;
          render();
        });
      });

      container.querySelectorAll('[data-ex-rev]').forEach((btn) => {
        btn.addEventListener('click', () => {
          reviewOnlyWrong = btn.dataset.exRev === 'wrong';
          render();
        });
      });

      container.querySelectorAll('[data-ex-jump]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const target = Number(btn.dataset.exJump);
          if (viewMode === 'focus' && !submitted) {
            currentIdx = target;
            render();
          } else {
            const el = container.querySelector(`[data-q-index="${target}"]`);
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        });
      });

      const prevBtn = container.querySelector('[data-ex-prev]');
      if (prevBtn) prevBtn.addEventListener('click', () => { if (currentIdx > 0) { currentIdx--; render(); } });
      const nextBtn = container.querySelector('[data-ex-next]');
      if (nextBtn) nextBtn.addEventListener('click', () => { if (currentIdx < total - 1) { currentIdx++; render(); } });

      const shufBtn = container.querySelector('[data-ex-shuffle]');
      if (shufBtn) shufBtn.addEventListener('click', () => resetRun(shuffle(questions)));

      container.querySelectorAll('[data-ex-q]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (submitted) return;
          const qId = btn.dataset.exQ;
          const optIdx = Number(btn.dataset.exOpt);
          if (mode === 'practice' && answers.has(qId)) return;
          answers.set(qId, optIdx);
          if (mode === 'practice') {
            const qObj = activeQuestions.find((x) => x.id === qId);
            if (qObj) {
              updateWrongSet([{ q: qObj, picked: optIdx, isCorrect: optIdx === qObj.ans }]);
              if (typeof onRefreshCounts === 'function') onRefreshCounts();
            }
          }
          render();
        });
      });

      const subBtn = container.querySelector('[data-ex-submit]');
      if (subBtn) subBtn.addEventListener('click', finishExam);

      const retryWrongBtn = container.querySelector('[data-ex-retry-wrong]');
      if (retryWrongBtn) {
        retryWrongBtn.addEventListener('click', () => {
          const wrongQs = activeQuestions.filter((q) => answers.get(q.id) !== q.ans);
          if (wrongQs.length) resetRun(wrongQs);
        });
      }

      const retryAllBtn = container.querySelector('[data-ex-retry-all]');
      if (retryAllBtn) retryAllBtn.addEventListener('click', () => resetRun(shuffle(questions)));

      container.querySelectorAll('[data-ex-speak]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const txt = btn.dataset.exSpeak;
          if (window.TOPIK_TTS && typeof window.TOPIK_TTS.speak === 'function') {
            window.TOPIK_TTS.speak(txt, btn);
          }
        });
      });
    }

    render();
    if (mode === 'mock') startMockTimer();
    return { resetRun, stopTimer };
  }

  // Mount inside EVERY lesson page across ALL 3 BOOKS (Grammar: 26 Qs/lesson with integrated subbar; Vocab & Writing: 6 Qs/lesson)
  function mountLessonExam() {
    const host = document.getElementById('topikExamArena');
    if (!host) return;
    const lessonId = document.body.dataset.lessonId || '';
    const allQs = getAllQuestions();
    const qs = allQs.filter((q) => q.lessonId === lessonId);
    if (!qs.length) return;

    const isVocab = lessonId.startsWith('vocab-');
    const isWriting = lessonId.startsWith('writing-');

    if (qs.length <= 8) {
      const title = isWriting
        ? `Bài tập Viết TOPIK II (${qs.length} câu)`
        : isVocab
        ? `Bài tập Từ vựng TOPIK II (${qs.length} câu)`
        : `Bài tập Ngữ pháp TOPIK II (${qs.length} câu)`;

      createExamWidget(host, {
        scopeKey: `lesson-${lessonId}`,
        title,
        subtitle: 'Tự động đảo 4 phương án mỗi lượt. Nộp bài để xem giải thích chi tiết và lưu câu sai.',
        questions: qs,
        isFullArena: false,
      });
      return;
    }

    const officialCount = qs.filter((q) => q.source !== 'practice').length;
    const fillCount = qs.filter((q) => (q.type || '').includes('Điền câu')).length;
    const errorCount = qs.filter((q) => (q.type || '').includes('Bắt lỗi')).length;
    const transformCount = qs.filter((q) => (q.type || '').includes('Biến đổi')).length;
    const convCount = qs.filter((q) => (q.type || '').includes('Hội thoại')).length;

    let filterBucket = 'all';
    let batchSize = 10;
    let activeWidget = null;

    function getLessonPool() {
      return qs.filter((q) => matchTypeBucket(q, filterBucket));
    }

    function buildSubbarHtml(poolLen) {
      const tabs = [
        ['all', `Tất cả (${qs.length})`],
        ['official', `Đề thật (${officialCount})`],
        ['fill', `Điền câu (${fillCount})`],
        ['error', `Bắt lỗi (${errorCount})`],
        ['transform', `Biến đổi (${transformCount})`],
        ['conv', `Hội thoại & Viết (${convCount})`],
      ];
      return `
        <div class="ex-subbar">
          <div class="ex-underline-tabs" role="tablist" aria-label="Lọc dạng bài tập">
            ${tabs
              .map(([k, lbl]) => `<button type="button" class="ex-utab ${filterBucket === k ? 'active' : ''}" data-lf-bucket="${k}">${lbl}</button>`)
              .join('')}
          </div>
          <div class="ex-subbar-right">
            <label class="ex-select-wrap">
              <span>Số câu</span>
              <select class="ex-select" data-lf-size aria-label="Chọn số câu mỗi lượt">
                <option value="10" ${batchSize === 10 ? 'selected' : ''}>10 câu</option>
                <option value="15" ${batchSize === 15 ? 'selected' : ''}>15 câu</option>
                <option value="999" ${batchSize === 999 ? 'selected' : ''}>Tất cả (${poolLen})</option>
              </select>
            </label>
          </div>
        </div>`;
    }

    function launchLessonSet() {
      if (activeWidget) activeWidget.stopTimer();
      const pool = getLessonPool();
      const count = batchSize === 999 ? pool.length : Math.min(batchSize, pool.length);
      const picked = shuffle(pool).slice(0, count);

      activeWidget = createExamWidget(host, {
        scopeKey: `lesson-${lessonId}`,
        title: `Luyện tập Ngữ pháp (${qs.length} câu)`,
        subtitle: `Đang rút ngẫu nhiên ${count}/${pool.length} câu theo bộ lọc và đảo 4 phương án.`,
        questions: picked,
        isFullArena: false,
        subbarHtml: buildSubbarHtml(pool.length),
        onBindSubbar: (root) => {
          root.querySelectorAll('[data-lf-bucket]').forEach((b) => {
            b.addEventListener('click', () => {
              filterBucket = b.dataset.lfBucket;
              launchLessonSet();
            });
          });
          const sel = root.querySelector('[data-lf-size]');
          if (sel) {
            sel.addEventListener('change', () => {
              batchSize = Number(sel.value);
              launchLessonSet();
            });
          }
        },
      });
    }

    launchLessonSet();
  }

  // Mount Custom Multi-Book Exam Builder on exam.html (444 questions across ALL 3 BOOKS!)
  function mountFullExamArena() {
    const arena = document.getElementById('topikFullExamArena');
    if (!arena) return;

    const allQs = getAllQuestions();
    const grammarCount = allQs.filter((q) => q.book === 'grammar').length;
    const vocabCount = allQs.filter((q) => q.book === 'vocab').length;
    const writingCount = allQs.filter((q) => q.book === 'writing').length;
    let selectedBooks = new Set(['grammar', 'vocab', 'writing']);
    let wrongOnly = false;
    let selectedLessons = new Set();
    let selectedType = 'all';
    let selectedLevel = 'all';
    let selectedCount = 18;
    let showLessonPicker = false;
    let activeWidget = null;

    function getFilteredPool() {
      const ws = wrongOnly ? getWrongSet() : null;
      return allQs.filter((q) => {
        if (wrongOnly) {
          if (!ws.has(q.id)) return false;
        } else {
          if (!selectedBooks.has(q.book)) return false;
          if (selectedLessons.size > 0 && !selectedLessons.has(q.lessonId)) return false;
        }
        if (!matchTypeBucket(q, selectedType)) return false;
        if (!matchLevelBucket(q, selectedLevel)) return false;
        return true;
      });
    }

    function updateCounters() {
      const ws = getWrongSet();
      const wrongBadge = document.getElementById('arenaWrongCount');
      if (wrongBadge) wrongBadge.textContent = `${ws.size}`;
      const hist = readJson(STORAGE_HISTORY, {});
      const doneLessons = Object.keys(hist).filter((k) => k.startsWith('lesson-')).length;
      const doneEl = document.getElementById('arenaDoneLessons');
      if (doneEl) doneEl.textContent = `${doneLessons}/34`;
      const totalEl = document.getElementById('arenaTotalBank');
      if (totalEl) totalEl.textContent = `${allQs.length}`;
    }

    function renderControls() {
      const ctrlEl = document.getElementById('arenaCustomControls');
      if (!ctrlEl) return;
      const pool = getFilteredPool();
      const wsCount = getWrongSet().size;

      const visibleLessons = LESSON_CATALOG.filter((l) => selectedBooks.has(l.book));
      const lessonPickerHtml = !wrongOnly && showLessonPicker
        ? `
          <div class="ex-lesson-drawer">
            <div class="ex-lesson-drawer-head">
              <span>Chọn bài học muốn ghép vào đề (${selectedLessons.size ? `đã chọn ${selectedLessons.size} bài` : 'mặc định: tất cả bài của sách đang bật'}):</span>
              <button type="button" class="ex-ghost-btn" data-arena-clear-lessons>↺ Chọn tất cả</button>
            </div>
            <div class="ex-lesson-chips">
              ${visibleLessons
                .map((l) => `<button type="button" class="ex-lchip ${selectedLessons.has(l.id) ? 'active' : ''}" data-arena-lesson="${l.id}">${escapeHtml(l.label)}</button>`)
                .join('')}
            </div>
          </div>`
        : '';

      const actualN = Math.min(selectedCount === 999 ? pool.length : selectedCount, pool.length);

      ctrlEl.innerHTML = `
        <div class="ex-wb-top">
          <div class="ex-wb-books">
            <div class="ex-seg" role="group" aria-label="Chọn sách">
              <button type="button" class="ex-seg-btn ex-book-btn ${!wrongOnly && selectedBooks.has('grammar') ? 'active' : ''}" data-arena-book="grammar"><i class="ex-book-dot" aria-hidden="true"></i>Ngữ pháp <span>${grammarCount}</span></button>
              <button type="button" class="ex-seg-btn ex-book-btn ${!wrongOnly && selectedBooks.has('vocab') ? 'active' : ''}" data-arena-book="vocab"><i class="ex-book-dot" aria-hidden="true"></i>Từ vựng <span>${vocabCount}</span></button>
              <button type="button" class="ex-seg-btn ex-book-btn ${!wrongOnly && selectedBooks.has('writing') ? 'active' : ''}" data-arena-book="writing"><i class="ex-book-dot" aria-hidden="true"></i>Viết 51–54 <span>${writingCount}</span></button>
            </div>
            <button type="button" class="ex-toggle-chip ${wrongOnly ? 'active' : ''}" data-arena-wrong-only>Sổ câu sai (${wsCount})</button>
          </div>
          <button type="button" class="ex-ghost-btn ${!wrongOnly && (showLessonPicker || selectedLessons.size) ? 'is-active' : ''}" data-arena-toggle-lessons ${wrongOnly ? 'disabled' : ''}>
            Chọn bài cụ thể${selectedLessons.size ? ` (${selectedLessons.size})` : ''} ▾
          </button>
        </div>

        ${lessonPickerHtml}

        <div class="ex-wb-filters">
          <div class="ex-wb-selects">
            <label class="ex-select-wrap ex-sel-type">
              <span>Dạng câu</span>
              <select class="ex-select" data-arena-type aria-label="Chọn dạng câu hỏi">
                <option value="all" ${selectedType === 'all' ? 'selected' : ''}>Tất cả dạng câu</option>
                <option value="official" ${selectedType === 'official' ? 'selected' : ''}>Chỉ Đề thi thật (204)</option>
                <option value="extended" ${selectedType === 'extended' ? 'selected' : ''}>Chỉ Luyện mở rộng (240)</option>
                <option value="c12" ${selectedType === 'c12' ? 'selected' : ''}>Câu 1–2 (Ngữ pháp / Từ vựng)</option>
                <option value="c34" ${selectedType === 'c34' ? 'selected' : ''}>Câu 3–4 (Đồng nghĩa)</option>
                <option value="c1618" ${selectedType === 'c1618' ? 'selected' : ''}>Câu 16–18 (Mạch văn)</option>
                <option value="c5152" ${selectedType === 'c5152' ? 'selected' : ''}>Viết Câu 51–52</option>
                <option value="c5354" ${selectedType === 'c5354' ? 'selected' : ''}>Viết Câu 53–54</option>
                <option value="fill" ${selectedType === 'fill' ? 'selected' : ''}>Điền câu ứng dụng</option>
                <option value="error" ${selectedType === 'error' ? 'selected' : ''}>Bắt lỗi ngữ pháp</option>
                <option value="transform" ${selectedType === 'transform' ? 'selected' : ''}>Biến đổi câu</option>
                <option value="conv" ${selectedType === 'conv' ? 'selected' : ''}>Hội thoại &amp; Văn viết</option>
              </select>
            </label>

            <label class="ex-select-wrap ex-sel-lvl">
              <span>Cấp độ</span>
              <select class="ex-select" data-arena-lvl aria-label="Chọn cấp độ">
                <option value="all" ${selectedLevel === 'all' ? 'selected' : ''}>Mọi cấp độ</option>
                <option value="34" ${selectedLevel === '34' ? 'selected' : ''}>Cấp 3–4</option>
                <option value="56" ${selectedLevel === '56' ? 'selected' : ''}>Cấp 5–6</option>
              </select>
            </label>

            <label class="ex-select-wrap ex-sel-cnt">
              <span>Số câu</span>
              <select class="ex-select" data-arena-count aria-label="Chọn số câu mỗi đề">
                <option value="10" ${selectedCount === 10 ? 'selected' : ''}>10 câu</option>
                <option value="18" ${selectedCount === 18 ? 'selected' : ''}>18 câu</option>
                <option value="30" ${selectedCount === 30 ? 'selected' : ''}>30 câu</option>
                <option value="50" ${selectedCount === 50 ? 'selected' : ''}>50 câu</option>
                <option value="999" ${selectedCount === 999 ? 'selected' : ''}>Tất cả (${pool.length})</option>
              </select>
            </label>
          </div>

          <div class="ex-wb-launch">
            <span class="ex-arena-summary">Khớp <strong>${pool.length}</strong> câu · Rút <strong>${actualN}</strong> câu</span>
            <button type="button" class="btn btn-primary" data-arena-launch>Tạo đề mới</button>
          </div>
        </div>
      `;

      ctrlEl.querySelectorAll('[data-arena-book]').forEach((b) => {
        b.addEventListener('click', () => {
          wrongOnly = false;
          const bk = b.dataset.arenaBook;
          if (selectedBooks.has(bk) && selectedBooks.size > 1) selectedBooks.delete(bk);
          else selectedBooks.add(bk);
          selectedLessons = new Set(Array.from(selectedLessons).filter((lid) => {
            const m = LESSON_MAP.get(lid);
            return m && selectedBooks.has(m.book);
          }));
          renderControls();
          launchSet();
        });
      });

      const wrongBtn = ctrlEl.querySelector('[data-arena-wrong-only]');
      if (wrongBtn) {
        wrongBtn.addEventListener('click', () => {
          wrongOnly = !wrongOnly;
          renderControls();
          launchSet();
        });
      }

      const togLes = ctrlEl.querySelector('[data-arena-toggle-lessons]');
      if (togLes) {
        togLes.addEventListener('click', () => {
          showLessonPicker = !showLessonPicker;
          renderControls();
        });
      }

      const clrLes = ctrlEl.querySelector('[data-arena-clear-lessons]');
      if (clrLes) {
        clrLes.addEventListener('click', () => {
          selectedLessons.clear();
          renderControls();
          launchSet();
        });
      }

      ctrlEl.querySelectorAll('[data-arena-lesson]').forEach((b) => {
        b.addEventListener('click', () => {
          const lid = b.dataset.arenaLesson;
          if (selectedLessons.has(lid)) selectedLessons.delete(lid);
          else selectedLessons.add(lid);
          renderControls();
          launchSet();
        });
      });

      const typeSel = ctrlEl.querySelector('[data-arena-type]');
      if (typeSel) {
        typeSel.addEventListener('change', () => {
          selectedType = typeSel.value;
          renderControls();
          launchSet();
        });
      }

      const lvlSel = ctrlEl.querySelector('[data-arena-lvl]');
      if (lvlSel) {
        lvlSel.addEventListener('change', () => {
          selectedLevel = lvlSel.value;
          renderControls();
          launchSet();
        });
      }

      const cntSel = ctrlEl.querySelector('[data-arena-count]');
      if (cntSel) {
        cntSel.addEventListener('change', () => {
          selectedCount = Number(cntSel.value);
          renderControls();
          launchSet();
        });
      }

      const launchBtn = ctrlEl.querySelector('[data-arena-launch]');
      if (launchBtn) launchBtn.addEventListener('click', launchSet);
    }

    function launchSet() {
      const mountEl = document.getElementById('arenaWidgetMount');
      if (!mountEl) return;
      if (activeWidget) activeWidget.stopTimer();

      const pool = getFilteredPool();
      if (pool.length === 0) {
        mountEl.innerHTML = `
          <div class="ex-empty-wrong">
            <strong>${wrongOnly ? 'Sổ câu sai đang trống' : 'Không có câu hỏi nào khớp bộ lọc hiện tại'}</strong>
            <p>${wrongOnly ? `Bạn chưa có câu sai nào cần ôn lại. Bỏ chọn "Sổ câu sai" để luyện bộ ${allQs.length} câu.` : 'Hãy mở rộng thêm Dạng câu, Cấp độ hoặc chọn thêm Sách ở thanh lọc phía trên.'}</p>
          </div>`;
        return;
      }

      const count = selectedCount === 999 ? pool.length : Math.min(selectedCount, pool.length);
      const picked = shuffle(pool).slice(0, count);
      const bookNames = wrongOnly
        ? 'Sổ câu sai'
        : Array.from(selectedBooks).map((k) => (k === 'grammar' ? 'Ngữ pháp' : k === 'vocab' ? 'Từ vựng' : 'Viết 51–54')).join(' + ');

      activeWidget = createExamWidget(mountEl, {
        scopeKey: `arena-${wrongOnly ? 'wrong' : Array.from(selectedBooks).sort().join('_')}-${selectedType}-${count}`,
        title: `Đề luyện tập: ${bookNames} (${count} câu)`,
        subtitle: 'Tự động trộn câu hỏi và đảo 4 phương án. Nộp bài để xem bảng phân tích chi tiết và liên kết về bài gốc.',
        questions: picked,
        isFullArena: !wrongOnly,
        onRefreshCounts: () => { updateCounters(); renderControls(); },
      });
    }

    updateCounters();
    renderControls();
    launchSet();
  }

  function boot() {
    mountLessonExam();
    mountFullExamArena();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();

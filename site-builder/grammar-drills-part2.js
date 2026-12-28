/**
 * Extended Inferred Intermediate Korean Grammar Practice Bank — Part 2 (Bài 04 -> Bài 06 · 60 Exercises)
 */
(function () {
  window.TOPIK_GRAMMAR_DRILLS = (window.TOPIK_GRAMMAR_DRILLS || []).concat([
    // =========================================================================
    // BÀI 04: NGUYÊN NHÂN, LÝ DO & KẾT QUẢ (이유 · 원인) (20 CÂU MỞ RỘNG)
    // =========================================================================
    {
      id: 'ex-gp04-01', book: 'grammar', lessonId: 'bai-04', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 4',
      pattern: '-느라고 (Mải làm A nên lỡ B)',
      stem: '시험공부를 (          ) 어젯밤에 두 시간밖에 못 잤더니 머리가 지끈거린다.',
      translation: 'Mải ôn thi nên tối qua tôi chỉ ngủ được có 2 tiếng khiến đầu đau nhức.',
      opts: ['하느라고', '하는 바람에', '한 덕분에', '하길래'], ans: 0,
      whyRight: 'Hành động có chủ ý (ôn thi), cùng chủ ngữ (tôi ôn → tôi không ngủ được), hậu quả tiêu cực → -느라고.',
      whyWrong: '② -는 바람에 dùng cho sự cố bất ngờ ngoài ý muốn; ③ 덕분에 chỉ dùng cho kết quả tốt; ④ -길래 cấm ngôi 1 ở vế 1.',
      studyTip: 'Kiểm tra 3 điều kiện của -느라고: Động từ có chủ ý + S1 = S2 + KHÔNG chia 았/었 trước nó.'
    },
    {
      id: 'ex-gp04-02', book: 'grammar', lessonId: 'bai-04', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 4',
      pattern: '-는 바람에 (Sự cố bất ngờ gây hậu quả xấu)',
      stem: '갑자기 시스템 오류가 (          ) 온라인 수강 신청이 30분이나 지연되었다.',
      translation: 'Vì bỗng dưng phát sinh lỗi hệ thống nên việc đăng ký môn học trực tuyến bị trễ tận 30 phút.',
      opts: ['발생하는 바람에', '발생하느라고', '발생한 덕분에', '발생하길래'], ans: 0,
      whyRight: 'Sự cố ngoài ý muốn ("갑자기 시스템 오류") + khác chủ ngữ (lỗi ≠ đăng ký) + hậu quả xấu quá khứ → -는 바람에.',
      whyWrong: '② khác chủ ngữ và không chủ ý nên cấm -느라고; ③ kết quả xấu không dùng 덕분에; ④ vế 2 không phải hành động của ngôi 1.',
      studyTip: 'Thấy "갑자기" (đột nhiên) + sự cố ngoài kiểm soát + hậu quả xấu đã xảy ra → 95% là -는 바람에.'
    },
    {
      id: 'ex-gp04-03', book: 'grammar', lessonId: 'bai-04', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 4',
      pattern: '-(으)ㄴ/는 탓에 (Tại vì / Đổ lỗi tiêu cực)',
      stem: '오랜 가뭄이 계속된 (          ) 올해 농작물 수확량이 크게 줄어들었다.',
      translation: 'Tại hạn hán kéo dài liên miên nên sản lượng nông sản năm nay giảm mạnh.',
      opts: ['탓에', '덕분에', '느라고', '길래'], ans: 0,
      whyRight: 'Chỉ nguyên nhân dẫn đến hậu quả tiêu cực trong văn viết/báo chí → -(으)ㄴ/는 탓에 (hoặc N 탓에).',
      whyWrong: '② 덕분에 chỉ dùng cho kết quả tích cực; ③④ không đi sau định ngữ quá khứ -된.',
      studyTip: '탓에 linh hoạt hơn 바람에: gắn được cả Danh từ (날씨 탓에), Tính từ (게으른 탓에) và Động từ quá khứ (늦게 출발한 탓에).'
    },
    {
      id: 'ex-gp04-04', book: 'grammar', lessonId: 'bai-04', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 3–4',
      pattern: '-(으)ㄴ/는 덕분에 (Nhờ có — Tích cực)',
      stem: '선배가 면접 요령을 꼼꼼하게 알려 (          ) 긴장하지 않고 무사히 마칠 수 있었다.',
      translation: 'Nhờ tiền bối chỉ dẫn kỹ mẹo phỏng vấn nên tôi đã hoàn thành suôn sẻ mà không bị run.',
      opts: ['준 덕분에', '준 탓에', '주는 바람에', '주느라고'], ans: 0,
      whyRight: 'Kết quả tích cực (hoàn thành suôn sẻ) + lòng biết ơn → -(으)ㄴ/는 덕분에.',
      whyWrong: '②③④ đều mang sắc thái tiêu cực hoặc sai ràng buộc chủ ngữ.',
      studyTip: 'Thấy kết quả tích cực (합격하다, 성공하다, 건강해지다, 무사히 마치다) → chọn ngay 덕분에.'
    },
    {
      id: 'ex-gp04-05', book: 'grammar', lessonId: 'bai-04', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 4',
      pattern: '-길래 (Thấy [ngoại cảnh/người khác]... nên tôi làm...)',
      stem: '백화점에서 겨울 코트를 반값에 (          ) 미리 한 벌 장만해 두었어요.',
      translation: 'Thấy trung tâm thương mại giảm giá nửa tiền áo khoác mùa đông nên tôi mua sẵn một chiếc.',
      opts: ['팔길래', '팔느라고', '팔므로', '판 탓에'], ans: 0,
      whyRight: 'Vế 1 là tình huống bên ngoài người nói nhìn thấy ("cửa hàng bán giảm nửa giá"), vế 2 là quyết định hành động của ngôi 1 ("tôi mua sẵn") → -길래.',
      whyWrong: '② khác chủ ngữ và không phải hậu quả xấu; ③ văn viết quá cứng và sai chia ㄹ 탈락 (파므로); ④ 탓에 mang nghĩa tiêu cực.',
      studyTip: 'Mô hình chuẩn của -길래: [S1 ≠ Tôi thấy gì đó] + -길래 + [Tôi làm gì đó].'
    },
    {
      id: 'ex-gp04-06', book: 'grammar', lessonId: 'bai-04', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 4–5',
      pattern: '-(으)로 인해(서) (Do / Bởi — Danh từ văn viết)',
      stem: '무분별한 일회용품 사용(          ) 해양 생태계가 심각하게 위협받고 있다.',
      translation: 'Do việc sử dụng đồ dùng một lần bừa bãi, hệ sinh thái biển đang bị đe dọa nghiêm trọng.',
      opts: ['으로 인해', '느라고', '길래', '덕분에'], ans: 0,
      whyRight: 'Sau Danh từ ("사용") chỉ nguyên nhân trang trọng trong văn viết/tin tức → N + (으)로 인해(서).',
      whyWrong: '②③ chỉ gắn sau động/tính từ; ④ 덕분에 là nghĩa tích cực.',
      studyTip: 'Cụm tủ Câu 53–54: N + (으)로 인해(서) (có patchim: 으로 인해; không patchim/ㄹ: 로 인해).'
    },
    {
      id: 'ex-gp04-07', book: 'grammar', lessonId: 'bai-04', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 4',
      pattern: 'Bẫy chia quá khứ trước -느라고',
      stem: 'Chọn câu ĐÚNG ngữ pháp khi dùng -느라고:',
      opts: ['밀린 드라마를 보느라고 새벽까지 잠을 못 잤다.', '밀린 드라마를 봤느라고 새벽까지 잠을 못 잤다.', '길이 너무 막히느라고 약속 시간에 늦었다.', '날씨가 추우느라고 외출하지 않았다.'], ans: 0,
      whyRight: '-느라고 không chia quá khứ 았/었 phía trước, chỉ gắn Động từ có chủ ý và S1 = S2 → 보느라고 đúng 100%.',
      whyWrong: '② 봤느라고 (cấm chia 았/었); ③ 길이 막히다 là ngoại cảnh khác chủ ngữ (phải dùng 막히는 바람에); ④ 춥다 là Tính từ (cấm -느라고).',
      studyTip: 'Gặp -느라고 nhớ kiểm tra 3 bẫy: ① Không 았/었 ② Không Tính từ ③ Phải cùng chủ ngữ có chủ ý!'
    },
    {
      id: 'ex-gp04-08', book: 'grammar', lessonId: 'bai-04', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 4',
      pattern: 'Bẫy ngôi 1 với -길래',
      stem: 'Chọn câu SAI ngữ pháp tiếng Hàn:',
      opts: ['내가 배가 고프길래 라면을 끓여 먹었어요.', '동생이 배가 고프다길래 라면을 끓여 줬어요.', '비가 올 것 같길래 우산을 챙겨 나왔어요.', '책 표지가 예쁘길래 내용도 안 보고 샀어요.'], ans: 0,
      whyRight: 'Chủ ngữ vế 1 của -길래 KHÔNG được là ngôi 1 ("내가")! Với nguyên nhân của bản thân phải dùng -아서/어서 ("배가 고파서").',
      whyWrong: '② chủ ngữ vế 1 là 동생 (đúng); ③ trời sắp mưa (đúng); ④ bìa sách (đúng).',
      studyTip: 'Cấm kỵ của -길래: Vế 1 phải là người khác / sự vật / thời tiết — TUYỆT ĐỐI không phải "내가"!'
    },
    {
      id: 'ex-gp04-09', book: 'grammar', lessonId: 'bai-04', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 4',
      pattern: 'Bẫy kết quả tích cực với -는 바람에 / 탓에',
      stem: 'Chọn câu dùng SAI sắc thái nguyên nhân:',
      opts: ['매일 꾸준히 운동하는 바람에 건강이 아주 좋아졌어요.', '갑자기 타이어가 터지는 바람에 차가 멈춰 섰어요.', '부주의한 운전 탓에 큰 사고가 발생했다.', '팀원들이 협력한 덕분에 프로젝트를 기한 내에 마쳤다.'], ans: 0,
      whyRight: 'Sức khỏe tốt lên là kết quả TÍCH CỰC và tập thể dục là hành động có chủ ý — tuyệt đối không dùng -는 바람에 (phải dùng 운동한 덕분에).',
      whyWrong: '② sự cố bất ngờ xấu (đúng); ③ hậu quả xấu (đúng); ④ kết quả tốt (đúng).',
      studyTip: 'Kiểm tra dấu (+)/(-): Kết quả (+) → 덕분에 | Kết quả (-) bất ngờ → 바람에 | Kết quả (-) đổ lỗi → 탓에.'
    },
    {
      id: 'ex-gp04-10', book: 'grammar', lessonId: 'bai-04', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 4–5',
      pattern: 'Bẫy -(으)므로 với câu mệnh lệnh/thỉnh dụ',
      stem: 'Chọn câu ĐÚNG chuẩn ngữ pháp văn viết với -(으)므로:',
      opts: ['실내에서는 정숙해야 하므로 휴대전화를 진동 모드로 전환하시기 바랍니다.', '시간이 없으므로 빨리 출발합시다!', '배가 고프므로 밥을 먹으세요.', '비가 오므로 우산을 챙길까요?'], ans: 0,
      whyRight: '-(으)므로 dùng trong thông báo/văn viết trang trọng; đi tốt với dạng lịch sự gián tiếp "-하시기 바랍니다" hoặc trần thuật, nhưng tránh câu mệnh lệnh/thỉnh dụ trực tiếp thân mật như -세요/-ㅂ시다/-ㄹ까요.',
      whyWrong: '②③④ dùng mệnh lệnh/thỉnh dụ/hỏi trực tiếp với -(으)므로 gây thiếu tự nhiên (nên dùng -(으)니까).',
      studyTip: 'Trong thông báo Câu 51: -(으)므로 + -(으)시기 바랍니다 / 양해 부탁드립니다 là cặp ăn ý nhất.'
    },
    {
      id: 'ex-gp04-11', book: 'grammar', lessonId: 'bai-04', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 4',
      pattern: 'Bẫy Dùng Tính từ với -는 바람에',
      stem: 'Chọn câu ĐÚNG ngữ pháp:',
      opts: ['방이 너무 좁은 탓에 가구를 다 넣지 못했다.', '방이 너무 좁는 바람에 가구를 다 넣지 못했다.', '기온이 갑자기 떨어지느라고 감기에 걸렸다.', '날씨가 추운 바람에 행사가 취소되었다.'], ans: 0,
      whyRight: '좁다 và 춥다 là Tính từ nên KHÔNG gắn -는 바람에 (chỉ gắn sau Động từ)! Tính từ dùng -(으)ㄴ 탓에 → 좁은 탓에.',
      whyWrong: '②④ gắn -는 바람에 sau Tính từ là sai ngữ pháp; ③ nhiệt độ giảm khác chủ ngữ và không chủ ý nên sai -느라고.',
      studyTip: '-는 바람에 CHỈ gắn Động từ (비가 오는 바람에, 늦잠을 자는 바람에); Tính từ phải chuyển sang -(으)ㄴ 탓에!'
    },
    {
      id: 'ex-gp04-12', book: 'grammar', lessonId: 'bai-04', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 4',
      pattern: 'Chuyển đổi -길래 ↔ -기에',
      stem: 'Câu nào gần nghĩa nhất với (ở văn phong viết nhẹ nhàng hơn): "도서관에 자리가 없길래 근처 카페로 자리를 옮겼다."',
      translation: 'Thấy thư viện hết chỗ nên tôi chuyển sang quán cà phê gần đó.',
      opts: ['도서관에 자리가 없기에 근처 카페로 자리를 옮겼다.', '도서관에 자리가 없느라고 근처 카페로 옮겼다.', '도서관에 자리가 없는 덕분에 근처 카페로 옮겼다.', '도서관에 자리가 없더라도 근처 카페로 옮겼다.'], ans: 0,
      whyRight: '-기에 là phiên bản văn viết / trang trọng hơn của -길래 (cùng mang nghĩa "thấy... nên tôi đã...").',
      whyWrong: '② sai ngữ pháp; ③ trái sắc thái; ④ đổi thành nhượng bộ.',
      studyTip: 'Cặp song sinh: -길래 (nói) ↔ -기에 (viết) — cả 2 đều hay dùng khi kể trải nghiệm cá nhân.'
    },
    {
      id: 'ex-gp04-13', book: 'grammar', lessonId: 'bai-04', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 4–5',
      pattern: 'Chuyển đổi -기 때문에 → -(으)로 인해(서)',
      stem: 'Nâng cấp câu sau sang phong cách báo chí dùng -(으)로 인해: "미세먼지가 심하기 때문에 야외 활동이 제한되었다."',
      translation: 'Do bụi mịn nghiêm trọng nên hoạt động ngoài trời bị hạn chế.',
      opts: ['심한 미세먼지로 인해 야외 활동이 제한되었다.', '미세먼지가 심함으로 인해 야외 활동이 제한되었다.', '미세먼지가 심하는 바람에 야외 활동이 제한되었다.', '미세먼지가 심한 덕분에 야외 활동이 제한되었다.'], ans: 0,
      whyRight: 'Chuyển mệnh đề thành cụm Danh từ ("심한 미세먼지") rồi gắn -(으)로 인해 → rất súc tích và chuẩn Câu 53–54.',
      whyWrong: '② không tự nhiên bằng danh từ hóa tự nhiên; ③ 심하다 là tính từ cấm -는 바람에; ④ sai sắc thái.',
      studyTip: 'Mẹo gọn chữ Câu 53: "A가 증가하기 때문에" → "A 증가로 인해" (tiết kiệm ô giấy và tăng điểm học thuật).'
    },
    {
      id: 'ex-gp04-14', book: 'grammar', lessonId: 'bai-04', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 4',
      pattern: 'Chuyển đổi nguyên nhân dùng -탓이다 cuối câu',
      stem: 'Viết lại câu sau dùng kết thúc "-(으)ㄴ 탓이다": "수면이 부족해서 낮에 집중력이 떨어진다."',
      translation: 'Việc ban ngày giảm tập trung là tại thiếu ngủ.',
      opts: ['낮에 집중력이 떨어지는 것은 수면이 부족한 탓이다.', '낮에 집중력이 떨어지는 것은 수면이 부족한 덕분이다.', '낮에 집중력이 떨어지는 것은 수면이 부족하느라고이다.', '낮에 집중력이 떨어지는 것은 수면이 부족하길래이다.'], ans: 0,
      whyRight: '탓에 có thể đứng cuối câu dưới dạng -(으)ㄴ/는 탓이다 (là tại vì...) để nhấn mạnh nguyên nhân tiêu cực.',
      whyWrong: '② 덕분이다 chỉ dùng cho kết quả tốt; ③④ không thể gắn 이다 sau -느라고/-길래.',
      studyTip: 'Đuôi câu nhấn mạnh lý do: Tích cực → N/V-(으)ㄴ 덕분이다 | Tiêu cực → N/V-(으)ㄴ 탓이다.'
    },
    {
      id: 'ex-gp04-15', book: 'grammar', lessonId: 'bai-04', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 4',
      pattern: 'Phân biệt -느라고 vs -는 바람에 trong cùng ngữ cảnh',
      stem: 'Gộp 2 câu: "어제 밤새 게임을 했어요." + "오늘 아침 수업에 지각했어요." (Nhấn mạnh mải mê chủ ý)',
      translation: 'Mải chơi game suốt đêm hôm qua nên sáng nay tôi đi học trễ.',
      opts: ['어제 밤새 게임을 하느라고 오늘 아침 수업에 지각했어요.', '어제 밤새 게임을 했느라고 오늘 아침 수업에 지각했어요.', '어제 밤새 게임을 한 덕분에 오늘 아침 수업에 지각했어요.', '어제 밤새 게임을 하길래 오늘 아침 수업에 지각했어요.'], ans: 0,
      whyRight: 'Mải làm việc A (chủ ý, cùng chủ ngữ) nên trễ việc B → 하느라고 (không chia quá khứ 했!).',
      whyWrong: '② chia 았/었 trước -느라고 là lỗi sai kinh điển; ③ 덕분에 sai sắc thái; ④ -길래 cấm ngôi 1.',
      studyTip: 'Dù câu có "어제" (hôm qua), động từ trước -느라고 vẫn giữ nguyên gốc hiện tại (하느라고) — thì quá khứ chỉ chia ở cuối câu (지각했어요)!'
    },
    {
      id: 'ex-gp04-16', book: 'grammar', lessonId: 'bai-04', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 4',
      pattern: 'Chuyển đổi -아/어서 sang -(으)므로 trong thông báo',
      stem: 'Nâng cấp câu thông báo sau sang giọng văn công sở chuẩn Câu 51: "건물 전기 점검을 해서 내일 오전에는 엘리베이터를 못 써요."',
      translation: 'Do kiểm tra điện tòa nhà nên sáng mai không thể sử dụng thang máy.',
      opts: ['건물 전기 점검을 실시하므로 내일 오전에는 엘리베이터 이용이 제한됩니다.', '건물 전기 점검을 하느라고 내일 엘리베이터를 못 씁니다.', '건물 전기 점검을 하는 바람에 내일 엘리베이터를 못 씁니다.', '건물 전기 점검을 하길래 내일 엘리베이터를 못 씁니다.'], ans: 0,
      whyRight: '실시하므로 (vì tiến hành...) + 이용이 제한됩니다 (việc sử dụng bị hạn chế) chuẩn 100% văn phong thông báo chính thức.',
      whyWrong: '② khác chủ ngữ; ③ kiểm tra có kế hoạch không phải sự cố bất ngờ; ④ khẩu ngữ.',
      studyTip: 'Trong Câu 51 dạng thông báo (안내문): dùng -(으)므로 hoặc -(으)로 인해 kết hợp -시기 바랍니다.'
    },
    {
      id: 'ex-gp04-17', book: 'grammar', lessonId: 'bai-04', source: 'practice',
      examRef: 'Luyện mở rộng · Hội thoại', type: 'Hội thoại & Văn viết', level: 'Cấp 4',
      pattern: 'Hội thoại ứng dụng -느라고',
      stem: 'A: 아까 전화 여러 번 했는데 왜 안 받았어요?\nB: 죄송해요, 회의 자료를 급하게 (          ) 전화 온 줄도 몰랐어요.',
      translation: 'A: Lúc nãy gọi mấy lần sao không nghe máy thế? / B: Xin lỗi, tôi mải sửa gấp tài liệu họp nên không biết có điện thoại gọi tới.',
      opts: ['수정하느라고', '수정하는 바람에', '수정한 탓에', '수정하길래'], ans: 0,
      whyRight: 'Mải làm việc (chủ ý, S1 = S2) nên lỡ không biết có điện thoại → -느라고.',
      whyWrong: '② không phải sự cố bất ngờ; ③ nghe như đang đổ lỗi cho tài liệu; ④ cấm ngôi 1.',
      studyTip: 'Mẫu xin lỗi rất hay ra Nghe TOPIK II: ~하느라고 전화를 못 받았어요 / 늦었어요.'
    },
    {
      id: 'ex-gp04-18', book: 'grammar', lessonId: 'bai-04', source: 'practice',
      examRef: 'Luyện mở rộng · Hội thoại', type: 'Hội thoại & Văn viết', level: 'Cấp 3–4',
      pattern: 'Hội thoại ứng dụng -(으)ㄴ/는 덕분에',
      stem: 'A: 이번 발표 정말 성공적으로 끝났네요! 축하해요.\nB: 다 팀원들이 밤늦게까지 같이 (          )이에요.',
      translation: 'A: Buổi thuyết trình lần này thành công quá! Chúc mừng nhé. / B: Tất cả là nhờ các thành viên trong nhóm đã cùng chuẩn bị đến tận khuya đấy ạ.',
      opts: ['준비해 준 덕분', '준비해 준 탓', '준비하는 바람', '준비하느라고'], ans: 0,
      whyRight: 'Lời cảm ơn khiêm tốn ("tất cả là nhờ...") → -(으)ㄴ 덕분이에요.',
      whyWrong: '② 탓 là đổ lỗi tiêu cực; ③④ sai ngữ pháp đứng trước 이에요.',
      studyTip: 'Cụm lịch sự văn hóa Hàn Quốc: 다 ~ 덕분에 / 덕분이에요 (Tất cả là nhờ...).'
    },
    {
      id: 'ex-gp04-19', book: 'grammar', lessonId: 'bai-04', source: 'practice',
      examRef: 'Luyện mở rộng · Văn viết', type: 'Hội thoại & Văn viết', level: 'Cấp 4–5',
      pattern: 'Văn viết Câu 53: Phân tích nguyên nhân biểu đồ',
      stem: 'Hoàn thiện câu mô tả nguyên nhân Câu 53: "1인 가구 증가와 배달 앱 활성화(          ) 간편식 시장이 급성장하였다."',
      translation: 'Do sự gia tăng hộ 1 người và sự phát triển mạnh của ứng dụng giao đồ ăn, thị trường thực phẩm tiện lợi đã tăng trưởng nhanh.',
      opts: ['로 인해', '느라고', '길래', '는 바람에'], ans: 0,
      whyRight: 'Đứng sau danh từ "활성화" (không patchim) trong bài viết số liệu → 로 인해.',
      whyWrong: '②③④ chỉ đi sau động từ và không phù hợp văn phong học thuật Câu 53.',
      studyTip: 'Kiểm tra patchim của (으)로 인해: có patchim (증가율 → 으로 인해), không patchim hoặc ㄹ (증가/발달 → 로 인해).'
    },
    {
      id: 'ex-gp04-20', book: 'grammar', lessonId: 'bai-04', source: 'practice',
      examRef: 'Luyện mở rộng · Văn viết', type: 'Hội thoại & Văn viết', level: 'Cấp 4–5',
      pattern: 'Văn viết Câu 54: Phân biệt 탓에 vs 덕분에',
      stem: 'Hoàn thiện câu phân tích 2 chiều Câu 54: "교통이 발달한 (          ) 이동이 편리해졌으나, 지나친 자동차 이용 (          ) 대기 오염이 심화되었다."',
      translation: 'Nhờ giao thông phát triển việc đi lại trở nên tiện lợi hơn, nhưng do sử dụng ô tô quá mức nên ô nhiễm không khí trở nên trầm trọng.',
      opts: ['덕분에 / 탓에', '탓에 / 덕분에', '바람에 / 덕분에', '느라고 / 탓에'], ans: 0,
      whyRight: 'Vế 1 kết quả tích cực (tiện lợi) → 덕분에; Vế 2 kết quả tiêu cực (ô nhiễm) → 탓에.',
      whyWrong: '② ngược sắc thái; ③ 바람에 không dùng sau kết quả tích cực; ④ sai cấu trúc.',
      studyTip: 'Dùng đối xứng "덕분에 (+) ... 탓에 (-)" trong cùng một câu tạo sức thuyết phục cao ở Câu 54.'
    },

    // =========================================================================
    // BÀI 05: ĐIỀU KIỆN, GIẢ ĐỊNH & MỞ RỘNG (조건 · 가정 · 첨가) (20 CÂU MỞ RỘNG)
    // =========================================================================
    {
      id: 'ex-gp05-01', book: 'grammar', lessonId: 'bai-05', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 4',
      pattern: '-(ㄴ/는)다면 (Giả định khó xảy ra / Giả thiết)',
      stem: '만약 하루아침에 인터넷이 완전히 (          ) 현대 사회는 큰 혼란에 빠질 것이다.',
      translation: 'Nếu giả sử một sớm một chiều internet biến mất hoàn toàn, xã hội hiện đại sẽ rơi vào hỗn loạn lớn.',
      opts: ['사라진다면', '사라지거든', '사라질 뿐만 아니라', '사라지기는커녕'], ans: 0,
      whyRight: 'Giả định tình huống khó xảy ra (đi với 만약 + cuối câu -(으)ㄹ 것이다) → động từ hiện tại -ㄴ/는다면 = 사라진다면.',
      whyWrong: '② -거든 đòi mệnh lệnh vế 2; ③ không những mà còn; ④ huống chi là.',
      studyTip: 'Chia -(ㄴ/는)다면: Động từ -ㄴ/는다면 (간다면, 먹는다면) | Tính từ -다면 (예쁘다면) | Danh từ -(이)라면.'
    },
    {
      id: 'ex-gp05-02', book: 'grammar', lessonId: 'bai-05', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 4',
      pattern: '-거든 (Điều kiện nối câu + Mệnh lệnh/Đề nghị)',
      stem: '서류를 검토하다가 수정할 부분이 (          ) 바로 담당자에게 알려 주십시오.',
      translation: 'Trong lúc kiểm tra hồ sơ nếu phát hiện phần cần sửa thì hãy báo ngay cho người phụ trách.',
      opts: ['보이거든', '보이거든요', '보일 뿐만 아니라', '보이는 한'], ans: 0,
      whyRight: 'Đứng giữa câu nêu điều kiện + vế 2 mệnh lệnh (-(으)십시오) → -거든.',
      whyWrong: '② -거든요 chỉ đứng CUỐI câu để giải thích lý do!; ③ không những mà còn; ④ miễn là.',
      studyTip: 'Phân biệt cực kỹ: -거든 (giữa câu = nếu... thì hãy...) ≠ -거든요 (cuối câu = tại vì... đấy).'
    },
    {
      id: 'ex-gp05-03', book: 'grammar', lessonId: 'bai-05', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 3–4',
      pattern: '-기만 하면 (Hễ cứ... là... / Chỉ cần... là đủ)',
      stem: '우리 집 강아지는 현관문 소리만 (          ) 꼬리를 흔들며 뛰어 나온다.',
      translation: 'Chú cún nhà tôi hễ cứ nghe tiếng cửa chính là vẫy đuôi chạy ùa ra.',
      opts: ['들리기만 하면', '들릴 뿐만 아니라', '들리는 한', '들릴 수밖에 없다'], ans: 0,
      whyRight: 'Nhấn mạnh hành động lặp lại mỗi lần điều kiện xảy ra ("hễ cứ... là...") → -기만 하면.',
      whyWrong: '② mở rộng thêm; ③ giới hạn điều kiện; ④ đành phải.',
      studyTip: '2 nghĩa của -기만 하면: ① Hễ cứ... là... (lặp lại) ② Chỉ cần... là đủ (노력하기만 하면 성공한다).'
    },
    {
      id: 'ex-gp05-04', book: 'grammar', lessonId: 'bai-05', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 4',
      pattern: '-(으)ㄴ/는 데다가 (Hơn nữa / Thêm vào đó)',
      stem: '오늘따라 날씨가 무척 (          ) 바람까지 거세게 불어서 체감 온도가 영하 10도까지 떨어졌다.',
      translation: 'Hôm nay trời đã rất lạnh rồi, thêm vào đó gió còn thổi mạnh khiến nhiệt độ cảm nhận tụt xuống âm 10 độ.',
      opts: ['추운 데다가', '추울 뿐만 아니라도', '춥기는커녕', '추운 한'], ans: 0,
      whyRight: 'Cộng dồn 2 yếu tố cùng chiều (trời lạnh + gió mạnh, vế 2 có -까지/-도) → -(으)ㄴ/는 데다가 (춥다 → 추운 데다가).',
      whyWrong: '② thừa 도 sau 아니라; ③ trái nghĩa (huống chi); ④ miễn là.',
      studyTip: '-(으)ㄴ/는 데다가 ≈ -(으)ㄹ 뿐만 아니라: 2 vế luôn CÙNG CHIỀU (tốt+tốt hoặc xấu+xấu) và vế 2 hay có -도 / -까지.'
    },
    {
      id: 'ex-gp05-05', book: 'grammar', lessonId: 'bai-05', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 4–5',
      pattern: '-기는커녕 (Chứ đừng nói là / Huống chi là)',
      stem: '일이 너무 밀려서 주말에 (          ) 평일 밤에도 매일 야근을 하고 있다.',
      translation: 'Công việc dồn quá nhiều nên đừng nói đến việc nghỉ ngơi cuối tuần, ngay cả tối ngày thường tôi cũng phải tăng ca mỗi ngày.',
      opts: ['쉬기는커녕', '쉴 뿐만 아니라', '쉬는 데다가', '쉬는 한'], ans: 0,
      whyRight: 'Phủ nhận mạnh điều cơ bản ở vế 1 (nghỉ cuối tuần còn không có) để nhấn mạnh thực tế tệ hơn ở vế 2 (ngày thường cũng tăng ca) → -기는커녕.',
      whyWrong: '②③ là cộng thêm 2 ý cùng tồn tại; ④ miễn là.',
      studyTip: 'Vế 1 là kỳ vọng/mức cơ bản, vế 2 là thực tế tệ hơn nhiều (thường có -조차, -도 못) → chọn -기는커녕 (Danh từ: N은/는커녕).'
    },
    {
      id: 'ex-gp05-06', book: 'grammar', lessonId: 'bai-05', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 4',
      pattern: '-(으)ㄹ 수밖에 없다 (Đành phải / Không còn cách nào khác)',
      stem: '대체할 인력이 전혀 없어서 몸이 안 좋지만 오늘 회의에 (          ).',
      translation: 'Vì hoàn toàn không có người thay thế nên dù người không khỏe tôi vẫn đành phải tham dự cuộc họp hôm nay.',
      opts: ['참석할 수밖에 없다', '참석하기는커녕', '참석하는 한', '참석할 뿐만 아니라'], ans: 0,
      whyRight: 'Tình huống bất khả kháng không còn lựa chọn nào khác → -(으)ㄹ 수밖에 없다.',
      whyWrong: '②③④ không tạo thành vị ngữ kết thúc câu đúng nghĩa.',
      studyTip: 'Chú ý dấu cách chuẩn: -(으)ㄹ 수밖에 없다 ("수밖에" viết liền nhau, cách перед "없다"!).'
    },
    {
      id: 'ex-gp05-07', book: 'grammar', lessonId: 'bai-05', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 4',
      pattern: 'Bẫy 2 vế trái chiều với -(으)ㄹ 뿐만 아니라',
      stem: 'Chọn câu SAI ngữ pháp vì dùng sai chiều sắc thái của -(으)ㄹ 뿐만 아니라:',
      opts: ['이 집은 교통이 편리할 뿐만 아니라 월세가 너무 비싸다.', '이 집은 교통이 편리할 뿐만 아니라 주변 환경도 쾌적하다.', '스마트폰은 편리할 뿐만 아니라 업무 효율도 높여 준다.', '지나친 당분 섭취는 비만을 유발할 뿐만 아니라 치아 건강에도 해롭다.'], ans: 0,
      whyRight: 'Vế 1 là ưu điểm (giao thông tiện) còn vế 2 là nhược điểm (tiền thuê đắt) — 2 vế TRÁI CHIỀU nên KHÔNG dùng -(으)ㄹ 뿐만 아니라 (phải dùng -는 반면에 / -지만).',
      whyWrong: '② tốt+tốt (đúng); ③ tốt+tốt (đúng); ④ xấu+xấu (đúng).',
      studyTip: 'Luật vàng: -(으)ㄹ 뿐만 아니라 và -(으)ㄴ/는 데다가 BẮT BUỘC 2 vế cùng chiều (+/+ hoặc -/-).'
    },
    {
      id: 'ex-gp05-08', book: 'grammar', lessonId: 'bai-05', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 4',
      pattern: 'Bẫy chia Tính từ với -(ㄴ/는)다면',
      stem: 'Chọn câu chia ĐÚNG dạng -(ㄴ/는)다면:',
      opts: ['내일 날씨가 맑다면 한강 공원에 소풍을 갈 것이다.', '내일 날씨가 맑는다면 한강 공원에 소풍을 갈 것이다.', '만약 제가 부자다면 세계 여행을 하고 싶어요.', '시간이 남는다면도 도와주세요.'], ans: 0,
      whyRight: '맑다 là Tính từ → gắn thẳng -다면 (맑다면). Động từ mới gắn -ㄴ/는다면 (간다면, 먹는다면); Danh từ gắn -(이)라면 (부자라면).',
      whyWrong: '② tính từ cấm -는다면; ③ danh từ phải là 부자라면; ④ không tồn tại -다면도.',
      studyTip: 'Chia -다면 cực dễ nhớ: V → -ㄴ/는다면 | A → -다면 | N → -(이)라면.'
    },
    {
      id: 'ex-gp05-09', book: 'grammar', lessonId: 'bai-05', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 4',
      pattern: 'Bẫy vế sau của -거든',
      stem: 'Chọn câu SAI ngữ pháp khi dùng -거든:',
      opts: ['어제 친구를 만나거든 같이 영화를 봤어요.', '시간이 남거든 이 책도 한번 읽어 보세요.', '혹시 빈자리가 생기거든 저한테 연락해 주세요.', '날씨가 추워지거든 따뜻한 옷을 챙겨 입으렴.'], ans: 0,
      whyRight: '-거든 là câu điều kiện cho tương lai nên vế 2 BẮT BUỘC là mệnh lệnh, thỉnh dụ hoặc ý chí — KHÔNG dùng cho câu kể quá khứ (봤어요)!',
      whyWrong: '②③④ vế 2 đều là mệnh lệnh/đề nghị nên đúng chuẩn.',
      studyTip: 'Kiểm tra nhanh -거든: thấy vế 2 chia quá khứ -았/었어요 → loại ngay lập tức!'
    },
    {
      id: 'ex-gp05-10', book: 'grammar', lessonId: 'bai-05', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 4–5',
      pattern: 'Bẫy Danh từ với -기는커녕 vs 은/는커녕',
      stem: 'Chọn câu ĐÚNG cấu trúc 커녕:',
      opts: ['칭찬은커녕 오히려 야단만 맞았다.', '칭찬기는커녕 오히려 야단만 맞았다.', '도와주기는커녕 오히려 잘 도와주었다.', '돈을 모으기는커녕 저축을 많이 했다.'], ans: 0,
      whyRight: 'Sau Danh từ (칭찬) dùng N + 은/는커녕 (칭찬은커녕); sau Động từ mới dùng V + 기는커녕. Vế 2 phải thể hiện mức tệ hơn hoặc phủ định mạnh hơn.',
      whyWrong: '② 칭찬 là danh từ không gắn -기는커녕; ③④ vế 2 mâu thuẫn logic với nghĩa phủ định của 커녕.',
      studyTip: 'Ghi nhớ 2 dạng: Danh từ → 은/는커녕 (사과는커녕) | Động/Tính từ → 기는커녕 (쉬기는커녕).'
    },
    {
      id: 'ex-gp05-11', book: 'grammar', lessonId: 'bai-05', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 4',
      pattern: 'Bẫy -아/어야 (Điều kiện cần bắt buộc)',
      stem: 'Chọn câu diễn đạt đúng nghĩa "Phải đặt trước thì mới vào được":',
      opts: ['사전에 예약을 해야 입장할 수 있습니다.', '사전에 예약을 하기만 하면 못 들어갑니다.', '사전에 예약을 하더라도 입장할 수 있습니다.', '사전에 예약을 하는 반면에 입장할 수 있습니다.'], ans: 0,
      whyRight: '-아/어야 biểu thị điều kiện cần bắt buộc ("phải làm A thì mới có thể B").',
      whyWrong: '②③④ sai hoàn toàn ý nghĩa điều kiện bắt buộc.',
      studyTip: 'Phân biệt nhanh: -기만 하면 (chỉ cần A là đủ) ≠ -아/어야 (bắt buộc phải có A mới được B).'
    },
    {
      id: 'ex-gp05-12', book: 'grammar', lessonId: 'bai-05', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 4',
      pattern: 'Chuyển đổi -(으)ㄹ 뿐만 아니라 ↔ -(으)ㄴ/는 데다가',
      stem: 'Câu nào đồng nghĩa sát nhất với: "그 식당은 음식이 맛있을 뿐만 아니라 직원들도 친절하다."',
      translation: 'Quán đó đồ ăn không những ngon mà nhân viên cũng thân thiện nữa.',
      opts: ['그 식당은 음식이 맛있는 데다가 직원들도 친절하다.', '그 식당은 음식이 맛있는 반면에 직원들도 친절하다.', '그 식당은 음식이 맛있기는커녕 직원들도 친절하다.', '그 식당은 음식이 맛있는 한 직원들도 친절하다.'], ans: 0,
      whyRight: '맛있을 뿐만 아니라 = 맛있는 데다가 (cùng cộng dồn 2 ưu điểm cùng chiều).',
      whyWrong: '② đối lập; ③ phủ nhận; ④ giới hạn điều kiện.',
      studyTip: 'Chú ý định ngữ của 맛있다 với 데다가: 맛있는 데다가 (vì đuôi 있다 luôn chia -는!).'
    },
    {
      id: 'ex-gp05-13', book: 'grammar', lessonId: 'bai-05', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 4',
      pattern: 'Chuyển đổi -(으)ㄴ/는 한 (Trong phạm vi / Chừng nào)',
      stem: 'Viết lại câu sau dùng -(으)ㄴ/는 한: "내가 할 수 있는 범위 안에서 최대한 도와주겠다."',
      translation: 'Trong phạm vi khả năng của mình, tôi sẽ giúp hết sức có thể.',
      opts: ['가능한 한 최대한 도와주겠다.', '가능할 수밖에 없이 도와주겠다.', '가능하기는커녕 도와주겠다.', '가능하거든 도와주겠다.'], ans: 0,
      whyRight: '가능한 한 (hết sức có thể / trong phạm vi có thể) là cụm cố định cực kỳ phổ biến trong TOPIK II.',
      whyWrong: '②③④ sai cấu trúc và nghĩa.',
      studyTip: 'Thuộc 3 cụm cứng với 한: 가능한 한 (hết sức có thể), 내가 아는 한 (theo tôi biết), ~지 않는 한 (chừng nào chưa...).'
    },
    {
      id: 'ex-gp05-14', book: 'grammar', lessonId: 'bai-05', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 4',
      pattern: 'Chuyển đổi Danh từ + 뿐만 아니라',
      stem: 'Gộp 2 câu dùng "N뿐만 아니라": "독서는 어휘력을 키워 준다." + "독서는 사고력도 길러 준다."',
      translation: 'Đọc sách không chỉ tăng vốn từ mà còn rèn luyện cả năng lực tư duy.',
      opts: ['독서는 어휘력뿐만 아니라 사고력도 길러 준다.', '독서는 어휘력뿐만 아니라 사고력은 길러 준다.', '독서는 어휘력을뿐만 아니라 사고력도 길러 준다.', '독서는 어휘력뿐만 아니라서 사고력도 길러 준다.'], ans: 0,
      whyRight: 'N1뿐만 아니라 N2도: viết liền N1+뿐만 (không chèn tiểu từ 을/를 trước 뿐만) và vế 2 đi cặp với 도.',
      whyWrong: '② thiếu 도; ③ chèn 을 trước 뿐만 (sai); ④ không dùng 아니라서.',
      studyTip: 'Viết đúng chính tả: N1뿐만 아니라 N2도 (không cách giữa N1 và 뿐만!).'
    },
    {
      id: 'ex-gp05-15', book: 'grammar', lessonId: 'bai-05', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 4',
      pattern: 'Biến đổi sang -(으)ㄹ 수밖에 없다',
      stem: 'Câu nào gần nghĩa nhất với: "다른 대안이 없어서 결국 그 제안을 받아들였다."',
      translation: 'Vì không có phương án thay thế nào khác nên cuối cùng tôi đã chấp nhận đề nghị đó.',
      opts: ['결국 그 제안을 받아들일 수밖에 없었다.', '결국 그 제안을 받아들이기만 하면 되었다.', '결국 그 제안을 받아들이기는커녕 거절했다.', '결국 그 제안을 받아들인다면 좋겠다.'], ans: 0,
      whyRight: '"Không có lựa chọn nào khác" = -(으)ㄹ 수밖에 없다 (quá khứ: 받아들일 수밖에 없었다).',
      whyWrong: '② chỉ cần; ③ huống chi; ④ giá như.',
      studyTip: 'Dấu hiệu nhận diện Câu 3–4: 다른 방법이 없다 / 어쩔 수 없이 ↔ -(으)ㄹ 수밖에 없다.'
    },
    {
      id: 'ex-gp05-16', book: 'grammar', lessonId: 'bai-05', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 4',
      pattern: 'Biến đổi câu điều kiện phủ định (-지 않는 한)',
      stem: 'Diễn đạt câu "Chừng nào chưa thay đổi thói quen sinh hoạt thì bệnh sẽ khó mà khỏi hẳn":',
      translation: 'Chừng nào không thay đổi thói quen sinh hoạt thì bệnh khó lòng khỏi hẳn.',
      opts: ['생활 습관을 바꾸지 않는 한 병이 완치되기 어렵다.', '생활 습관을 바꾸기만 하면 병이 완치되기 어렵다.', '생활 습관을 바꾸는 데다가 병이 완치되기 어렵다.', '생활 습관을 바꾸거든 병이 완치되기 어렵다.'], ans: 0,
      whyRight: '-지 않는 한 (chừng nào mà không... / trừ phi...) rất mạnh khi nêu điều kiện cốt lõi trong văn nghị luận.',
      whyWrong: '② ngược nghĩa; ③ cộng dồn sai logic; ④ -거든 đòi mệnh lệnh.',
      studyTip: 'Cấu trúc lập luận cực chắc cho Câu 54: 근본적인 원인을 해결하지 않는 한 문제는 반복될 것이다.'
    },
    {
      id: 'ex-gp05-17', book: 'grammar', lessonId: 'bai-05', source: 'practice',
      examRef: 'Luyện mở rộng · Hội thoại', type: 'Hội thoại & Văn viết', level: 'Cấp 4',
      pattern: 'Hội thoại ứng dụng -기는커녕',
      stem: 'A: 이번 달에 월급 올랐다면서요? 저축 많이 하셨겠네요!\nB: 저축(          ) 물가가 너무 올라서 생활비 감당하기도 빠듯해요.',
      translation: 'A: Nghe nói tháng này anh được tăng lương à? Chắc tiết kiệm được nhiều lắm nhỉ! / B: Đừng nói tiết kiệm, vật giá tăng cao quá đến lo sinh hoạt phí còn chật vật nữa là.',
      opts: ['은커녕', '뿐만 아니라', '하는 한', '할 수밖에'], ans: 0,
      whyRight: '저축 (danh từ có patchim) + 은커녕 = "đừng nói đến tiết kiệm".',
      whyWrong: '②③④ không khớp ngữ cảnh phủ nhận mạnh.',
      studyTip: 'Trong Nghe TOPIK II, câu đáp bắt đầu bằng "N은/는커녕..." luôn là lời phủ định mạnh phỏng đoán của người hỏi.'
    },
    {
      id: 'ex-gp05-18', book: 'grammar', lessonId: 'bai-05', source: 'practice',
      examRef: 'Luyện mở rộng · Hội thoại', type: 'Hội thoại & Văn viết', level: 'Cấp 3–4',
      pattern: 'Hội thoại ứng dụng -기만 하면',
      stem: 'A: 왜 자꾸 감기에 걸리는 걸까요?\nB: 환절기에는 밤낮 기온 차가 크니까 조금만 (          ) 감기에 걸리기 쉬워요.',
      translation: 'A: Sao tôi cứ hay bị cảm thế nhỉ? / B: Mùa giao mùa chênh lệch nhiệt độ ngày đêm lớn nên hễ chỉ cần hơi mệt quá sức chút là dễ bị cảm lắm.',
      opts: ['무리하기만 하면', '무리하기는커녕', '무리할 뿐만 아니라', '무리하는 한'], ans: 0,
      whyRight: '조금만 + -기만 하면 (chỉ cần hơi... chút thôi là...) diễn tả điều kiện kích hoạt rất dễ xảy ra.',
      whyWrong: '②③④ không tự nhiên trong ngữ cảnh này.',
      studyTip: 'Cụm hay gặp trong hội thoại: 조금만 ~기만 하면 / 말만 꺼내기만 하면.'
    },
    {
      id: 'ex-gp05-19', book: 'grammar', lessonId: 'bai-05', source: 'practice',
      examRef: 'Luyện mở rộng · Văn viết', type: 'Hội thoại & Văn viết', level: 'Cấp 4–5',
      pattern: 'Văn viết Câu 54: -(으)ㄹ 뿐만 아니라 ... -도',
      stem: 'Hoàn thiện câu thân bài Câu 54: "봉사 활동은 이웃에게 도움을 (          ) 참여하는 사람의 자존감도 높여 준다."',
      translation: 'Hoạt động tình nguyện không những giúp ích cho cộng đồng mà còn nâng cao lòng tự trọng của chính người tham gia.',
      opts: ['줄 뿐만 아니라', '주기는커녕', '주거든', '주는 한'], ans: 0,
      whyRight: 'Nêu 2 lợi ích song hành + vế 2 có -도 → -(으)ㄹ 뿐만 아니라.',
      whyWrong: '② phủ nhận; ③ mệnh lệnh; ④ giới hạn.',
      studyTip: 'Mỗi bài Câu 54 dùng ít nhất 1 câu -(으)ㄹ 뿐만 아니라 để tăng điểm ngữ pháp đa dạng.'
    },
    {
      id: 'ex-gp05-20', book: 'grammar', lessonId: 'bai-05', source: 'practice',
      examRef: 'Luyện mở rộng · Văn viết', type: 'Hội thoại & Văn viết', level: 'Cấp 5',
      pattern: 'Văn viết Câu 54: Kết hợp -(ㄴ/는)다면 + -(으)ㄹ 수밖에 없다',
      stem: 'Hoàn thiện câu cảnh báo Câu 54: "환경 보호를 계속 (          ) 결국 미래 세대가 큰 대가를 치를 수밖에 없다."',
      translation: 'Nếu cứ tiếp tục phớt lờ việc bảo vệ môi trường thì cuối cùng thế hệ tương lai đành phải trả giá đắt.',
      opts: ['외면한다면', '외면하거든', '외면하기는커녕', '외면할 뿐만 아니라'], ans: 0,
      whyRight: 'Mệnh đề điều kiện giả thiết mạnh trong văn viết nghị luận kết hợp kết quả tất yếu -(으)ㄹ 수밖에 없다 → -(ㄴ/는)다면.',
      whyWrong: '② -거든 là khẩu ngữ đòi mệnh lệnh; ③④ sai quan hệ điều kiện - kết quả.',
      studyTip: 'Cặp lập luận mạnh: V-(ㄴ/는)다면 결국 ~할 수밖에 없다.'
    },

    // =========================================================================
    // BÀI 06: MỤC ĐÍCH, NỖ LỰC & THÓI QUEN (목적 · 습관 · 당연) (20 CÂU MỞ RỘNG)
    // =========================================================================
    {
      id: 'ex-gp06-01', book: 'grammar', lessonId: 'bai-06', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 4',
      pattern: '-도록 (Mục đích khi S1 ≠ S2 hoặc có mệnh lệnh)',
      stem: '어린이들이 안전하게 길을 건널 수 (          ) 학교 앞 횡단보도에 신호등을 새로 설치했다.',
      translation: 'Để trẻ em có thể sang đường an toàn, người ta đã lắp mới đèn giao thông ở vạch sang đường trước trường.',
      opts: ['있도록', '있으려고', '있곤 해서', '있기 마련이라서'], ans: 0,
      whyRight: 'Chủ ngữ vế 1 (어린이들이) ≠ chủ ngữ vế 2 (chính quyền lắp đèn) → BẮT BUỘC dùng -도록 (không dùng -(으)려고!).',
      whyWrong: '② -(으)려고 đòi S1 = S2; ③ thói quen; ④ quy luật tất yếu.',
      studyTip: 'Gặp "S1이/가 ~할 수 있도록" (để S1 có thể...) → chọn -도록 ngay lập tức!'
    },
    {
      id: 'ex-gp06-02', book: 'grammar', lessonId: 'bai-06', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 3–4',
      pattern: '-지 않도록 (Để không xảy ra điều xấu)',
      stem: '중요한 서류를 잃어버리(          ) 폴더에 잘 보관해 두세요.',
      translation: 'Hãy cất giữ cẩn thận trong bìa hồ sơ để không làm mất tài liệu quan trọng.',
      opts: ['지 않도록', '지 않으려고', '지 않기 마련이다', '지 않곤 하다'], ans: 0,
      whyRight: 'Phủ định mục đích ("để không...") kết hợp mệnh lệnh (-(으)세요) → chuẩn mực là -지 않도록.',
      whyWrong: '② -(으)려고 không dùng với câu mệnh lệnh và hiếm dùng phủ định; ③④ sai ngữ nghĩa.',
      studyTip: 'Cặp rất hay thi Câu 51–52: 실수하지 않도록, 감기에 걸리지 않도록, 늦지 않도록 + mệnh lệnh/khuyên nhủ.'
    },
    {
      id: 'ex-gp06-03', book: 'grammar', lessonId: 'bai-06', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 3–4',
      pattern: '-게 되다 (Biến đổi khách quan với Động từ)',
      stem: '한국 드라마를 자막 없이 계속 보다 보니 자연스럽게 한국어를 잘 알아듣(          ).',
      translation: 'Cứ xem phim Hàn không phụ đề mãi nên tự nhiên tôi đã trở nên nghe hiểu tiếng Hàn rất tốt.',
      opts: ['게 되었다', '아졌다', '곤 했다', '기 마련이다'], ans: 0,
      whyRight: '알아듣다 là Động từ + thay đổi trạng thái một cách tự nhiên/khách quan → -게 되다 (알아듣게 되었다).',
      whyWrong: '② -아/어지다 chỉ gắn sau Tính từ; ③ thói quen lặp lại; ④ quy luật chung.',
      studyTip: 'Phân biệt nhanh: Tính từ + -아/어지다 (따뜻해지다) | Động từ + -게 되다 (알게 되다, 살게 되다).'
    },
    {
      id: 'ex-gp06-04', book: 'grammar', lessonId: 'bai-06', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 4',
      pattern: '-곤 하다 (Thói quen lặp đi lặp lại)',
      stem: '스트레스가 많이 쌓일 때마다 혼자 조용한 공원을 산책하(          ).',
      translation: 'Mỗi khi căng thẳng tích tụ nhiều tôi vẫn thường đi dạo một mình trong công viên yên tĩnh.',
      opts: ['곤 한다', '기 마련이다', '도록 한다', '게 된다'], ans: 0,
      whyRight: 'Có dấu hiệu lặp lại rõ ràng ("쌓일 때마다" — mỗi khi) → thói quen -곤 하다.',
      whyWrong: '② quy luật tất yếu; ③ cố gắng sao cho; ④ trở nên.',
      studyTip: 'Từ khóa vàng của -곤 하다: 가끔 (thỉnh thoảng), 자주 (thường), ~ㄹ 때마다 (mỗi khi), 어릴 때 (hồi nhỏ).'
    },
    {
      id: 'ex-gp06-05', book: 'grammar', lessonId: 'bai-06', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 4–5',
      pattern: '-기 마련이다 / -는 법이다 (Quy luật tất yếu)',
      stem: '누구나 처음 해 보는 일 앞에서는 실수를 하(          ).',
      translation: 'Bất kỳ ai đứng trước việc làm lần đầu cũng đương nhiên sẽ mắc sai sót.',
      opts: ['기 마련이다', '려고 한다', '곤 했다', '도록 했다'], ans: 0,
      whyRight: 'Diễn tả quy luật tự nhiên ai cũng công nhận ("누구나..." — bất kỳ ai cũng...) → -기 마련이다 (≈ -는 법이다).',
      whyWrong: '② dự định; ③ thói quen quá khứ; ④ mục đích.',
      studyTip: 'Đồng nghĩa Câu 3–4: -기 마련이다 ↔ -는 법이다 ↔ 당연히 ~게 되어 있다.'
    },
    {
      id: 'ex-gp06-06', book: 'grammar', lessonId: 'bai-06', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 4',
      pattern: '-(으)ㄹ 만하다 (Đáng để làm / Tạm được)',
      stem: '이 전시회는 무료인데도 작품 수준이 아주 높아서 주말에 꼭 한번 가 (          ).',
      translation: 'Triển lãm này dù miễn phí nhưng chất lượng tác phẩm rất cao nên cuối tuần rất đáng ghé xem một lần.',
      opts: ['볼 만해요', '보기 마련이에요', '보곤 해요', '보려고 해요'], ans: 0,
      whyRight: 'Đề xuất một trải nghiệm đáng giá ("꼭 한번" — nhất định nên một lần) → -(으)ㄹ 만하다 (가 볼 만해요).',
      whyWrong: '② quy luật tự nhiên; ③ thói quen; ④ ý định cá nhân.',
      studyTip: 'Cụm hay gặp: 볼 만하다 (đáng xem), 먹을 만하다 (đáng ăn/ăn được), 믿을 만하다 (đáng tin cậy).'
    },
    {
      id: 'ex-gp06-07', book: 'grammar', lessonId: 'bai-06', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 4',
      pattern: 'Bẫy -(으)려고 với câu mệnh lệnh / thỉnh dụ',
      stem: 'Chọn câu SAI ngữ pháp tiếng Hàn:',
      opts: ['건강을 지키려고 매일 아침 30분씩 운동하세요.', '건강을 지키기 위해서 매일 아침 30분씩 운동하세요.', '건강을 지키려고 매일 아침 30분씩 운동하고 있어요.', '건강을 지킬 수 있도록 식습관을 개선합시다.'], ans: 0,
      whyRight: '-(으)려고 CẤM kết thúc bằng câu mệnh lệnh (-(으)세요) hoặc thỉnh dụ (-(으)ㅂ시다)! Phải đổi sang -기 위해서 hoặc -도록.',
      whyWrong: '② -기 위해서 đi tốt với mệnh lệnh (đúng); ③ câu trần thuật ngôi 1 (đúng); ④ -도록 đi tốt với thỉnh dụ (đúng).',
      studyTip: 'Luật 3 giây chọn Mục đích: Có mệnh lệnh/thỉnh dụ → loại ngay -(으)려고, chọn -기 위해서 / -도록!'
    },
    {
      id: 'ex-gp06-08', book: 'grammar', lessonId: 'bai-06', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 4',
      pattern: 'Bẫy dùng -곤 하다 cho sự việc chỉ xảy ra 1 lần',
      stem: 'Chọn câu SAI ngữ pháp khi dùng -곤 하다:',
      opts: ['작년에 태어나서 처음으로 유럽 여행을 가곤 했어요.', '대학생 때는 시험 기간마다 도서관에서 밤을 새우곤 했어요.', '비가 오는 날이면 따뜻한 커피가 생각나곤 한다.', '어린 시절에 할아버지와 바둑을 두곤 했어요.'], ans: 0,
      whyRight: '"태어나서 처음으로" (lần đầu tiên trong đời — chỉ xảy ra ĐÚNG 1 LẦN) không thể dùng -곤 하다 (vốn chỉ hành động lặp lại nhiều lần).',
      whyWrong: '②③④ đều là thói quen lặp lại nhiều lần nên đúng.',
      studyTip: 'Thấy "처음으로 / 한 번 / 어제 딱 한 번" → TUYỆT ĐỐI không chọn -곤 하다!'
    },
    {
      id: 'ex-gp06-09', book: 'grammar', lessonId: 'bai-06', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 4',
      pattern: 'Bẫy -아/어지다 vs -게 되다 (Tính từ vs Động từ)',
      stem: 'Chọn câu chia ĐÚNG giữa -아/어지다 và -게 되다:',
      opts: ['봄이 오니 날씨가 점점 따뜻해지고 꽃이 피게 되었다.', '봄이 오니 날씨가 점점 따뜻아지고 꽃이 피었다.', '한국 친구를 사귀어서 한국어를 잘 말아졌어요.', '새 직장에 들어가서 바쁘아졌어요.'], ans: 0,
      whyRight: '따뜻하다 (Tính từ) → 따뜻해지다; 피다 (Động từ) → 피게 되다. Chia đúng chuẩn từ loại và hòa âm!',
      whyWrong: '② 하다 phải chia 해지다 (따뜻해지다); ③ 말하다 là động từ không gắn -아/어지다 (phải là 말하게 되었어요); ④ 바쁘다 phải bỏ ㅡ thành 바빠졌어요.',
      studyTip: 'Nhớ cặp cứng: Tính từ → -아/어지다 | Động từ → -게 되다.'
    },
    {
      id: 'ex-gp06-10', book: 'grammar', lessonId: 'bai-06', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 4',
      pattern: 'Bẫy dùng -아/어 두다 (Chuẩn bị trước) vs -아/어 버리다 (Hoàn tất/Tiếc nuối)',
      stem: 'Chọn câu dùng ĐÚNG sắc thái của -아/어 두다 và -아/어 버리다:',
      opts: ['손님이 오시기 전에 미리 청소를 해 두었어요.', '지갑을 길에 잃어버려 두었어요.', '중요한 시험을 앞두고 미리 복습해 버렸어요.', '아끼던 컵을 실수로 깨뜨려 놓았어요.'], ans: 0,
      whyRight: '-아/어 두다/놓다 chỉ hành động làm sẵn và giữ kết quả cho việc sau ("dọn sẵn trước khi khách tới"). -아/어 버리다 chỉ hoàn tất dứt khoát (thường tiếc nuối hoặc nhẹ nhõm).',
      whyWrong: '② mất ví không ai cố tình "làm sẵn" (phải là 잃어버렸어요); ③ ôn trước để dùng sau là 복습해 두었어요; ④ lỡ làm vỡ phải là 깨뜨려 버렸어요.',
      studyTip: 'Có chủ đích giữ kết quả dùng sau (미리) → -아/어 두다/놓다 | Lỡ làm hỏng / xong dứt điểm (실수로/다) → -아/어 버리다.'
    },
    {
      id: 'ex-gp06-11', book: 'grammar', lessonId: 'bai-06', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 4',
      pattern: 'Bẫy Tính từ với -기 위해서 / -(으)려고',
      stem: 'Chọn câu ĐÚNG ngữ pháp:',
      opts: ['건강해지기 위해서 매일 채소를 챙겨 먹는다.', '건강하기 위해서 매일 채소를 챙겨 먹는다.', '행복하려고 긍정적으로 생각하세요.', '예쁘려고 화장을 배웠다.'], ans: 0,
      whyRight: 'Mục đích -기 위해서 và -(으)려고 chỉ gắn Động từ! Nếu muốn dùng Tính từ (건강하다, 행복하다), phải biến thành Động từ bằng -아/어지다 trước → 건강해지기 위해서.',
      whyWrong: '②③④ gắn trực tiếp sau Tính từ 건강하다/행복하다/예쁘다 nên sai!',
      studyTip: 'Gặp Tính từ muốn nói mục đích ("để trở nên...") → thêm -아/어지다 trước: 건강해지기 위해, 행복해지려고!'
    },
    {
      id: 'ex-gp06-12', book: 'grammar', lessonId: 'bai-06', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 4–5',
      pattern: 'Chuyển đổi -기 마련이다 ↔ -는 법이다',
      stem: 'Câu nào đồng nghĩa với: "거짓말은 아무리 숨겨도 언젠가는 드러나기 마련이다."',
      translation: 'Lời nói dối dù giấu kỹ đến mấy rồi có ngày cũng đương nhiên bị phơi bày.',
      opts: ['거짓말은 언젠가는 드러나는 법이다.', '거짓말은 언젠가는 드러나곤 한다.', '거짓말은 언젠가는 드러날 만하다.', '거짓말은 언젠가는 드러나려고 한다.'], ans: 0,
      whyRight: '-기 마련이다 = -는 법이다 (đều diễn tả quy luật tất yếu của cuộc sống).',
      whyWrong: '② thói quen; ③ đáng để; ④ định làm.',
      studyTip: 'Trong Đọc TOPIK II Câu 3–4, -기 마련이다 và -는 법이다 là cặp đồng nghĩa ra thi rất đều.'
    },
    {
      id: 'ex-gp06-13', book: 'grammar', lessonId: 'bai-06', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 4',
      pattern: 'Nâng cấp -(으)려고 → -기 위해(서) trong văn viết',
      stem: 'Chuyển câu sau sang văn viết Câu 54: "청년 실업을 해결하려고 정부는 일자리를 늘려야 한다."',
      translation: 'Để giải quyết thất nghiệp thanh niên, chính phủ cần mở rộng việc làm.',
      opts: ['청년 실업을 해결하기 위해서는 정부가 일자리를 늘려야 한다.', '청년 실업을 해결하려고 정부가 일자리를 늘려야 한다.', '청년 실업을 해결하곤 해서 정부가 일자리를 늘려야 한다.', '청년 실업을 해결할 만해서 정부가 일자리를 늘려야 한다.'], ans: 0,
      whyRight: 'Trong văn viết nghị luận đi với -아야/어야 한다 (nghĩa vụ/đề xuất), luôn dùng -기 위해(서) (thường thêm -는: -기 위해서는).',
      whyWrong: '② -(으)려고 không đi tự nhiên với nghĩa vụ -아야 한다; ③④ sai nghĩa.',
      studyTip: 'Cặp mở câu giải pháp Câu 54: [Mục tiêu]-기 위해서는 [Giải pháp]-아야/어야 한다.'
    },
    {
      id: 'ex-gp06-14', book: 'grammar', lessonId: 'bai-06', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 4',
      pattern: 'Chuyển đổi -도록 nghĩa "đến mức" (mức độ)',
      stem: 'Câu "목이 쉬도록 노래를 불렀다" mang ý nghĩa gì?',
      translation: 'Tôi đã hát đến mức khản cả cổ.',
      opts: ['Hát nhiều đến mức độ bị khản cổ', 'Hát với mục đích làm cho cổ bị khản', 'Thường xuyên bị khản cổ khi hát', 'Suýt nữa bị khản cổ vì hát'], ans: 0,
      whyRight: 'Ngoài nghĩa mục đích ("sao cho"), -도록 còn mang nghĩa mức độ/giới hạn ("đến mức...": 밤이 새도록, 목이 쉬도록, 땀이 나도록).',
      whyWrong: '② không ai hát với mục đích để khản cổ; ③④ sai nghĩa.',
      studyTip: 'Nhớ 2 nghĩa của -도록: ① Mục đích (깨지 않도록) ② Mức độ (밤새도록, 죽도록, 닳도록).'
    },
    {
      id: 'ex-gp06-15', book: 'grammar', lessonId: 'bai-06', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 4',
      pattern: 'Biến đổi danh từ mục đích (N을/를 위해)',
      stem: 'Rút gọn gọn gàng câu sau cho văn viết Câu 54: "환경을 보호하기 위해서 모두가 노력해야 한다."',
      translation: 'Vì việc bảo vệ môi trường, tất cả mọi người phải nỗ lực.',
      opts: ['환경 보호를 위해 모두가 노력해야 한다.', '환경 보호하도록 모두가 노력해야 한다.', '환경 보호하려고 모두가 노력해야 한다.', '환경 보호기 위해 모두가 노력해야 한다.'], ans: 0,
      whyRight: 'Danh từ ("환경 보호") + 을/를 위해(서) = rút gọn gọn gàng và trang trọng hơn hẳn động từ dài.',
      whyWrong: '②③ thiếu 하다; ④ không gắn -기 trực tiếp sau danh từ.',
      studyTip: 'Ghi nhớ 2 dạng: V-기 위해(서) vs N을/를 위해(서) (건강을 위해, 미래를 위해).'
    },
    {
      id: 'ex-gp06-16', book: 'grammar', lessonId: 'bai-06', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 4',
      pattern: 'Diễn đạt quyết tâm nhẹ với -도록 하다',
      stem: 'Câu "앞으로는 지각하지 않도록 하겠습니다." trong bối cảnh công sở mang nghĩa gì?',
      translation: 'Từ nay về sau tôi sẽ cố gắng để không đi làm trễ nữa ạ.',
      opts: ['Lời hứa/cam kết lịch sự sẽ cố gắng không đi trễ nữa', 'Kể lại thói quen không đi trễ trước đây', 'Phỏng đoán người khác sẽ không đi trễ', 'Quy luật tất yếu của công ty'], ans: 0,
      whyRight: '-도록 하겠습니다 là cách nói lịch sự, chuyên nghiệp bày tỏ quyết tâm/lời hứa ("tôi sẽ lưu ý/cố gắng làm...").',
      whyWrong: '②③④ sai hoàn toàn chức năng giao tiếp.',
      studyTip: 'Câu chốt cực lịch sự cho Câu 51 (email/xin lỗi): 다음부터는 주의하도록 하겠습니다.'
    },
    {
      id: 'ex-gp06-17', book: 'grammar', lessonId: 'bai-06', source: 'practice',
      examRef: 'Luyện mở rộng · Hội thoại', type: 'Hội thoại & Văn viết', level: 'Cấp 3–4',
      pattern: 'Hội thoại ứng dụng -게 되다',
      stem: 'A: 어? 지민 씨, 언제부터 부산에서 사셨어요?\nB: 지난달에 회사 본사가 이전하면서 부산으로 내려오(          ).',
      translation: 'A: Ủa Jimin, bạn sống ở Busan từ bao giờ thế? / B: Tháng trước trụ sở công ty chuyển đi nên tôi chuyển xuống Busan sống.',
      opts: ['게 되었어요', '려고 해요', '곤 했어요', '기 마련이에요'], ans: 0,
      whyRight: 'Thay đổi nơi ở do hoàn cảnh bên ngoài (công ty chuyển trụ sở) → -게 되었어요.',
      whyWrong: '② mới định làm; ③ thói quen; ④ quy luật.',
      studyTip: 'Khi giải thích "do duyên/hoàn cảnh mà dẫn đến việc..." (kết hôn, chuyển việc, quen biết ai) → dùng -게 되었어요!'
    },
    {
      id: 'ex-gp06-18', book: 'grammar', lessonId: 'bai-06', source: 'practice',
      examRef: 'Luyện mở rộng · Hội thoại', type: 'Hội thoại & Văn viết', level: 'Cấp 3–4',
      pattern: 'Hội thoại ứng dụng -(으)ㄹ 만하다',
      stem: 'A: 새로 나온 영화 재밌었어요? 볼까요 말까요?\nB: 스토리가 탄탄하고 배우들 연기도 좋아서 시간 내서 한번 (          ).',
      translation: 'A: Phim mới ra hay không? Có nên xem không? / B: Cốt truyện chắc tay, diễn xuất cũng tốt nên rất đáng dành thời gian đi xem một lần.',
      opts: ['볼 만해요', '보게 되었어요', '보려고 해요', '보곤 했어요'], ans: 0,
      whyRight: 'Khuyên người nghe rằng bộ phim đáng để xem → 볼 만해요.',
      whyWrong: '②③④ không mang nghĩa đánh giá "đáng để làm".',
      studyTip: 'Hỏi "Có nên xem/ăn/đi không?" → đáp bằng V-(으)ㄹ 만해요 (Đáng xem/ăn/đi lắm).'
    },
    {
      id: 'ex-gp06-19', book: 'grammar', lessonId: 'bai-06', source: 'practice',
      examRef: 'Luyện mở rộng · Văn viết', type: 'Hội thoại & Văn viết', level: 'Cấp 4–5',
      pattern: 'Văn viết Câu 54: -기 마련이다',
      stem: 'Hoàn thiện câu lập luận Câu 54: "소통이 단절된 조직은 결국 구성원 간의 갈등이 (          )."',
      translation: 'Một tổ chức bị đứt gãy giao tiếp thì cuối cùng mâu thuẫn giữa các thành viên đương nhiên sẽ nảy sinh.',
      opts: ['생기기 마련이다', '생기곤 했다', '생기려고 한다', '생길 만하다'], ans: 0,
      whyRight: 'Khẳng định hệ quả tất yếu theo quy luật xã hội → -기 마련이다.',
      whyWrong: '② thói quen quá khứ; ③ ý định; ④ đáng để.',
      studyTip: 'Câu mở rộng luận điểm Câu 54: ~하면 결국 ~기 마련이다.'
    },
    {
      id: 'ex-gp06-20', book: 'grammar', lessonId: 'bai-06', source: 'practice',
      examRef: 'Luyện mở rộng · Văn viết', type: 'Hội thoại & Văn viết', level: 'Cấp 4–5',
      pattern: 'Văn viết Câu 51–54: Kết hợp -기 위해서 & -도록',
      stem: 'Hoàn thiện câu thông báo chuẩn Câu 51: "쾌적한 열람실 환경을 (          ) 음식물 반입을 삼가 주시기 바랍니다."',
      translation: 'Để duy trì môi trường phòng đọc thoáng sạch, xin quý khách vui lòng hạn chế mang đồ ăn vào.',
      opts: ['유지하기 위해', '유지하려고', '유지하곤 해서', '유지할 만해서'], ans: 0,
      whyRight: 'Thông báo trang trọng đi với -주시기 바랍니다 (đề nghị/mệnh lệnh lịch sự) → chọn -기 위해(서).',
      whyWrong: '② -(으)려고 không đi với câu đề nghị/mệnh lệnh; ③④ sai nghĩa.',
      studyTip: 'Nhớ cụm thông báo quen thuộc: ~을/를 유지하기 위해, ~을/를 예방하기 위해.'
    },
  ]);
})();

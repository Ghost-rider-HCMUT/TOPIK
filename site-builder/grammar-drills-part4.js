/**
 * Extended Inferred Intermediate Korean Grammar Practice Bank — Part 4 (Bài 10 -> Bài 12 · 60 Exercises)
 */
(function () {
  window.TOPIK_GRAMMAR_DRILLS = (window.TOPIK_GRAMMAR_DRILLS || []).concat([
    // =========================================================================
    // BÀI 10: BỊ ĐỘNG (피동) & SAI KHIẾN (사동) (20 CÂU MỞ RỘNG)
    // =========================================================================
    {
      id: 'ex-gp10-01', book: 'grammar', lessonId: 'bai-10', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 4',
      pattern: 'Bị động -이/히/리/기- (không có tân ngữ 을/를)',
      stem: '안개가 걷히자 호수 너머의 웅장한 산봉우리가 선명하게 (          ).',
      translation: 'Khi sương mù tan đi, đỉnh núi hùng vĩ bên kia hồ hiện ra rõ nét trước mắt.',
      opts: ['보였다', '보았다', '보여 주었다', '보게 했다'], ans: 0,
      whyRight: 'Chủ ngữ là "산봉우리가" (đỉnh núi — không có tân ngữ 을/를) → dùng bị động 보이다 → 보였다.',
      whyWrong: '② chủ động (cần tân ngữ 산봉우리를); ③ cho ai xem; ④ bắt ai xem.',
      studyTip: 'Cặp bị động giác quan wajib thuộc: 보다→보이다 (nhìn thấy), 듣다→들리다 (nghe thấy).'
    },
    {
      id: 'ex-gp10-02', book: 'grammar', lessonId: 'bai-10', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 4',
      pattern: 'Bị động -리- (열리다, 풀리다, 팔리다, 들리다)',
      stem: '한정판으로 출시된 신제품이 판매를 시작하자마자 10분 만에 모두 (          ).',
      translation: 'Sản phẩm mới ra mắt bản giới hạn vừa mở bán là đã được bán sạch chỉ trong 10 phút.',
      opts: ['팔렸다', '팔았다', '팔게 했다', '팔려졌다'], ans: 0,
      whyRight: 'Chủ ngữ "신제품이" (sản phẩm) không có tân ngữ → bị động 팔리다 → 팔렸다.',
      whyWrong: '② chủ động; ③ sai khiến; ④ 팔려졌다 là lỗi LẶP BỊ ĐỘNG (이중 피동)!',
      studyTip: 'Các động từ gốc ㄹ nhận bị động -리-: 팔다→팔리다, 열다→열리다, 풀다→풀리다, 들다→들리다.'
    },
    {
      id: 'ex-gp10-03', book: 'grammar', lessonId: 'bai-10', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 4',
      pattern: 'Sai khiến -이/히/리/기- (có tân ngữ 을/를)',
      stem: '어머니께서 밤늦게까지 울고 있는 아기를 업어서 겨우 (          ).',
      translation: 'Người mẹ cõng đứa bé khóc tới tận khuya mãi mới dỗ cho ngủ được.',
      opts: ['재우셨다', '주무셨다', '잠드셨다', '자게 되셨다'], ans: 0,
      whyRight: 'Có tân ngữ "아기를" (cho em bé ngủ) → động từ sai khiến của 자다 là 재우다 → kính ngữ 재우셨다.',
      whyWrong: '②③ nghĩa là người mẹ tự đi ngủ; ④ bị động/khách quan.',
      studyTip: 'Nhóm sai khiến đuôi -우/구/추- hay thi: 자다→재우다, 깨다→깨우다, 타다→태우다, 낮다→낮추다, 늦다→늦추다, 맞추다.'
    },
    {
      id: 'ex-gp10-04', book: 'grammar', lessonId: 'bai-10', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 4',
      pattern: 'Sai khiến -추- (낮추다 / 늦추다 / 맞추다)',
      stem: '정부는 청년들의 주거 부담을 (          ) 위해 공공 임대 주택 공급을 확대하기로 했다.',
      translation: 'Chính phủ quyết định mở rộng nguồn cung nhà ở thuê công cộng nhằm hạ thấp gánh nặng nhà ở cho thanh niên.',
      opts: ['낮추기', '낮아지기', '낮히기', '낮기'], ans: 0,
      whyRight: 'Có tân ngữ trực tiếp "주거 부담을" (làm hạ thấp gánh nặng) → sai khiến của 낮다 là 낮추다!',
      whyWrong: '② 낮아지다 là nội động từ (đi với 부담이); ③ không tồn tại 낮히다; ④ tính từ.',
      studyTip: 'Cặp vàng Câu 54: 부담이 낮아지다 (tự giảm) ↔ 부담을 낮추다 (làm giảm) | 물가가 오르다 ↔ 물가를 올리다.'
    },
    {
      id: 'ex-gp10-05', book: 'grammar', lessonId: 'bai-10', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 4',
      pattern: 'Bị động -기- (안기다, 쫓기다, 빼앗기다, 뜯기다)',
      stem: '마감 시간에 (          ) 급하게 보고서를 쓰다 보니 오타가 많이 생겼다.',
      translation: 'Vì bị thời hạn chót rượt đuổi phải viết báo cáo gấp nên đã xuất hiện nhiều lỗi chính tả.',
      opts: ['쫓겨서', '쫓아서', '쫓게 해서', '쫓겨져서'], ans: 0,
      whyRight: '시간에 쫓기다 (bị thời gian rượt đuổi — cụm collocation cực hay thi TOPIK II!) → 쫓겨서.',
      whyWrong: '② chủ động (đuổi theo ai); ③ sai khiến; ④ lỗi bị động kép.',
      studyTip: 'Thuộc ngay cụm cố định: 시간에 쫓기다 (bị chạy đua thời gian), 모기에 물리다 (bị muỗi đốt), 비를 맞다 (dầm mưa).'
    },
    {
      id: 'ex-gp10-06', book: 'grammar', lessonId: 'bai-10', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 4–5',
      pattern: 'Bị động Hán-Hàn 하다 → 되다 / 당하다',
      stem: '최근 개인 정보 유출 사고가 잇따르면서 보안 강화의 필요성이 크게 (          ).',
      translation: 'Gần đây sự cố rò rỉ thông tin cá nhân liên tiếp xảy ra khiến tính cấp thiết của việc tăng cường bảo mật ngày càng được nhấn mạnh.',
      opts: ['강조되고 있다', '강조하고 있다', '강조되어지고 있다', '강조시키고 있다'], ans: 0,
      whyRight: 'Chủ ngữ "필요성이" (tính cấp thiết — vật trừu tượng) → bị động 강조되다 → 강조되고 있다.',
      whyWrong: '② chủ động (thiếu tân ngữ); ③ lỗi bị động kép (-되어지다); ④ sai khiến.',
      studyTip: 'Bộ bị động học thuật Câu 53–54: 강조되다, 해결되다, 제기되다, 시행되다, 확산되다, 예상되다.'
    },
    {
      id: 'ex-gp10-07', book: 'grammar', lessonId: 'bai-10', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 4–5',
      pattern: 'Bẫy Bị động kép (이중 피동) kinh điển',
      stem: 'Chọn câu KHÔNG mắc lỗi lặp bị động (이중 피동):',
      opts: ['오랫동안 풀리지 않던 수수께끼가 마침내 풀렸다.', '이 단어는 젊은 층 사이에서 널리 쓰여진다.', '세월이 흘러도 그날의 기억은 쉽게 잊혀지지 않는다.', '굳게 닫혀진 마음의 문이 서서히 열려졌다.'], ans: 0,
      whyRight: '풀리다 vốn đã là bị động rồi → 풀렸다 là chuẩn 100%, không gắn thêm -어지다.',
      whyWrong: '② 쓰여지다→쓰이다; ③ 잊혀지다→잊히다; ④ 닫혀지다→닫히다, 열려지다→열리다 (đều là lỗi lặp bị động!).',
      studyTip: '4 lỗi lặp bị động bị trừ điểm nhiều nhất: 쓰여지다(X)→쓰이다 | 잊혀지다(X)→잊히다 | 보여지다(X)→보이다 | 되어지다(X)→되다.'
    },
    {
      id: 'ex-gp10-08', book: 'grammar', lessonId: 'bai-10', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 4',
      pattern: 'Bẫy nhầm Bị động vs Sai khiến cùng hình thức (보이다 / 잡히다 / 업히다)',
      stem: 'Trong 4 câu sau, câu nào là câu SAI KHIẾN (사동) chứ KHÔNG phải Bị động?',
      opts: ['아이가 선생님께 자기가 그린 그림을 보였다.', '안개가 걷히니 멀리 남산타워가 잘 보였다.', '경찰에게 도둑이 결국 잡혔다.', '바람이 세게 불어서 문이 저절로 닫혔다.'], ans: 0,
      whyRight: 'Test 3 giây: Câu ① có TÂN NGỮ TRỰC TIẾP "그림을" (cho cô giáo xem bức tranh) → 보였다 ở đây là SAI KHIẾN!',
      whyWrong: '②③④ đều không có tân ngữ 을/를 (chủ ngữ tự chịu tác động) → đều là Bị động.',
      studyTip: 'Một số từ vừa là bị động vừa là sai khiến (보이다, 안기다, 업히다, 잡히다): cứ nhìn xem có tân ngữ 을/를 không là biết ngay!'
    },
    {
      id: 'ex-gp10-09', book: 'grammar', lessonId: 'bai-10', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 4',
      pattern: 'Bẫy Sai khiến thừa (-시키다 lạm dụng)',
      stem: 'Chọn câu diễn đạt tự nhiên và đúng chuẩn tiếng Hàn nhất:',
      opts: ['사장님이 새 직원을 우리 팀에 소개해 주셨다.', '사장님이 새 직원을 우리 팀에 소개시켜 주셨다.', '운동을 열심히 해서 체력을 증가되어졌다.', '어머니가 아이에게 옷을 입어졌다.'], ans: 0,
      whyRight: '소개하다 bản thân đã mang nghĩa "giới thiệu ai với ai", không cần lạm dụng thêm -시키다 (lỗi 사동 남용 phổ biến!).',
      whyWrong: '② 소개시키다 là lỗi lạm dụng sai khiến (chỉ dùng khi bảo người B đi giới thiệu người C); ③ lặp bị động; ④ sai dạng bị động/sai khiến (phải là 입혔다).',
      studyTip: 'Tránh lạm dụng -시키다 cho các từ vốn đã là tha động từ: 소개하다 (đúng) ≠ 소개시키다 | 교육하다 (đúng) ≠ 교육시키다.'
    },
    {
      id: 'ex-gp10-10', book: 'grammar', lessonId: 'bai-10', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 4',
      pattern: 'Bẫy trợ từ khi chuyển Chủ động → Bị động',
      stem: 'Chọn câu chuyển ĐÚNG từ câu chủ động: "사자가 사슴을 잡았다." (Sư tử bắt con hươu)',
      translation: 'Con hươu bị sư tử bắt.',
      opts: ['사슴이 사자에게 잡혔다.', '사자가 사슴에게 잡혔다.', '사슴을 사자에게 잡혔다.', '사슴이 사자를 잡혔다.'], ans: 0,
      whyRight: 'Tân ngữ (사슴을) lên làm chủ ngữ mới (사슴이); chủ ngữ cũ (사자가) đổi thành tác nhân (사자에게); động từ 잡다 → 잡히다.',
      whyWrong: '② đảo ngược nghĩa (sư tử bị hươu bắt!); ③④ giữ 을/를 sai cấu trúc bị động.',
      studyTip: 'Công thức đổi trợ từ Bị động: [A가 B를 V] → [B가 A에게/에 의해 V-피동].'
    },
    {
      id: 'ex-gp10-11', book: 'grammar', lessonId: 'bai-10', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 4',
      pattern: 'Bẫy phân biệt 먹이다 (cho ăn) vs 먹히다 (bị ăn)',
      stem: 'Chọn câu ĐÚNG nghĩa tiếng Hàn:',
      opts: ['할머니께서 마당에서 닭들에게 모이를 먹이신다.', '할머니께서 마당에서 닭들에게 모이를 먹히신다.', '쥐가 고양이에게 먹였다.', '엄마가 아기에게 우유를 먹혔다.'], ans: 0,
      whyRight: '먹이다 = cho ăn (sai khiến, có tân ngữ 모이를); 먹히다 = bị ăn thịt (bị động).',
      whyWrong: '②④ dùng bị động 먹히다 sai nghĩa; ③ chuột bị mèo ăn phải là 먹혔다.',
      studyTip: 'Cặp sinh tử hay bẫy: 먹이다 (cho ăn) ≠ 먹히다 (bị ăn) | 죽이다 (giết) ≠ 죽다 (chết) | 녹이다 (làm tan) ≠ 녹다 (tự tan).'
    },
    {
      id: 'ex-gp10-12', book: 'grammar', lessonId: 'bai-10', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 4',
      pattern: 'Phân biệt Sai khiến ngắn (입히다) vs Sai khiến dài (입게 하다)',
      stem: 'So sánh 2 câu: (A) 엄마가 아이에게 옷을 입혔다 vs (B) 엄마가 아이에게 옷을 입게 했다. Điểm khác biệt chính xác là gì?',
      translation: '(A) Mẹ mặc áo cho bé vs (B) Mẹ bảo/để bé tự mặc áo.',
      opts: ['(A) có thể mẹ tự tay mặc giúp bé; (B) chỉ mang nghĩa gián tiếp (mẹ bảo/để bé tự mặc)', '(A) là câu bị động; (B) là câu sai khiến', '(B) là mẹ tự tay mặc trực tiếp giúp bé', '(A) sai ngữ pháp tiếng Hàn'], ans: 0,
      whyRight: 'Sai khiến ngắn (-이/히/리/기-) diễn tả hành động trực tiếp (tự tay làm giúp) hoặc gián tiếp; còn -게 하다 CHỈ diễn tả sai khiến gián tiếp (yêu cầu/cho phép đối phương tự làm).',
      whyWrong: '②③④ giải thích sai bản chất sai khiến ngắn và dài.',
      studyTip: 'Nhớ ngay: 입히다 = tự tay mặc giúp bé | 입게 하다 = bảo/để bé tự mặc.'
    },
    {
      id: 'ex-gp10-13', book: 'grammar', lessonId: 'bai-10', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 4',
      pattern: 'Chuyển Chủ động sang Bị động khách quan (văn viết)',
      stem: 'Chuyển câu sau sang dạng Bị động chuẩn văn viết TOPIK II: "사람들이 이 공원을 자주 이용한다."',
      translation: 'Công viên này thường xuyên được sử dụng.',
      opts: ['이 공원은 많은 사람들에게 자주 이용된다.', '이 공원을 많은 사람들이 자주 이용된다.', '이 공원은 많은 사람들에게 자주 이용되어진다.', '이 공원은 많은 사람들에게 자주 이용시킨다.'], ans: 0,
      whyRight: '이용하다 → bị động 이용되다; chủ ngữ mới là "이 공원은".',
      whyWrong: '② giữ 을 sai; ③ lặp bị động (-되어지다); ④ sai khiến.',
      studyTip: 'Khi không cần nhấn mạnh ai làm (người dân nói chung), văn viết TOPIK II rất ưa dùng bị động -되다 / -아/어지다.'
    },
    {
      id: 'ex-gp10-14', book: 'grammar', lessonId: 'bai-10', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 4',
      pattern: 'Chuyển đổi Bị động trạng thái (-아/어 있다)',
      stem: 'Diễn đạt câu "Trên bàn có đặt sẵn một tách trà ấm" bằng bị động trạng thái:',
      translation: 'Trên bàn có một tách trà ấm đang được đặt sẵn.',
      opts: ['탁자 위에 따뜻한 차 한 잔이 놓여 있다.', '탁자 위에 따뜻한 차 한 잔을 놓여 있다.', '탁자 위에 따뜻한 차 한 잔이 놓고 있다.', '탁자 위에 따뜻한 차 한 잔이 놓여지고 있다.'], ans: 0,
      whyRight: '놓다 (đặt) → bị động 놓이다 (được đặt) + -어 있다 (trạng thái duy trì) → 놓여 있다.',
      whyWrong: '② bị động đi với 이/가, không đi với 을/를; ③ chủ động tiếp diễn sai chủ ngữ; ④ lặp bị động.',
      studyTip: '5 cụm bị động trạng thái hay gặp trong miêu tả: 열려 있다 (đang mở), 닫혀 있다 (đang đóng), 켜져 있다 (đang bật), 놓여 있다 (đang đặt), 걸려 있다 (đang treo).'
    },
    {
      id: 'ex-gp10-15', book: 'grammar', lessonId: 'bai-10', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 4',
      pattern: 'Chuyển Tính từ sang Sai khiến (-이/히/추-)',
      stem: 'Điền động từ sai khiến tương ứng để rút gọn "넓게 만들다" (làm cho rộng ra): "도로를 (          ) 공사가 진행 중이다."',
      translation: 'Công trình mở rộng đường bộ đang được tiến hành.',
      opts: ['넓히는', '넓어지는', '넓이는', '넓추는'], ans: 0,
      whyRight: '넓다 (rộng) → sai khiến 넓히다 (mở rộng — có tân ngữ 도로를).',
      whyWrong: '② 넓어지다 là tự rộng ra (đi với 도로가); ③④ sai hình thái tiếp vị ngữ.',
      studyTip: 'Nhóm sai khiến từ Tính từ hay ra Câu 53–54: 높다→높이다, 넓다→넓히다, 좁다→좁히다, 밝다→밝히다, 낮다→낮추다, 줄다→줄이다.'
    },
    {
      id: 'ex-gp10-16', book: 'grammar', lessonId: 'bai-10', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 4',
      pattern: 'Chuyển Chủ động sang Sai khiến dài (-게 하다)',
      stem: 'Viết lại câu sau dùng -게 하다: "이 영화는 관객들에게 깊은 감동을 주어서 울었다."',
      translation: 'Bộ phim này đã khiến khán giả xúc động sâu sắc và bật khóc.',
      opts: ['이 영화는 관객들을 감동해서 울게 했다.', '이 영화는 관객들이 감동해서 울게 되게 했다.', '이 영화는 관객들에게 울히게 했다.', '이 영화는 관객들이 울어졌다.'], ans: 0,
      whyRight: '관객들을 ... 울게 했다 dùng đúng cấu trúc sai khiến [Chủ thể + Tân ngữ + V-게 하다] rõ ràng, gọn gàng.',
      whyWrong: '② lặp -게 되게 했다 sai ngữ pháp; ③ sai hình thái 울히다 (đúng là 울리다); ④ không tồn tại 울어지다.',
      studyTip: 'Khi không chắc tiếp vị ngữ ngắn (-이/히/리/기), dùng -게 하다 là phương án an toàn và luôn đúng ngữ pháp!'
    },
    {
      id: 'ex-gp10-17', book: 'grammar', lessonId: 'bai-10', source: 'practice',
      examRef: 'Luyện mở rộng · Hội thoại', type: 'Hội thoại & Văn viết', level: 'Cấp 3–4',
      pattern: 'Hội thoại ứng dụng bị động (막히다 / 풀리다 / 끊기다)',
      stem: 'A: 여보세요? 민수 씨, 지금 어디쯤 오고 있어요?\nB: 죄송해요, 사고가 나서 도로가 꽉 (          ) 제시간에 도착하기 어려울 것 같아요.',
      translation: 'A: Alo? Minsu đang đi tới đâu rồi? / B: Xin lỗi, có tai nạn nên đường bị tắc cứng, chắc tôi khó đến đúng giờ rồi.',
      opts: ['막혀서', '막아서', '막게 해서', '막혀져서'], ans: 0,
      whyRight: '도로가 막히다 (đường bị tắc — không có tân ngữ 을/를) → 막혀서.',
      whyWrong: '② chủ động (chặn cái gì đó); ③ sai khiến; ④ lỗi bị động kép.',
      studyTip: 'Các động từ bị động đời sống cực phổ biến: 길이 막히다 (tắc đường), 전화가 끊기다 (đứt máy), 감기에 걸리다 (bị cảm).'
    },
    {
      id: 'ex-gp10-18', book: 'grammar', lessonId: 'bai-10', source: 'practice',
      examRef: 'Luyện mở rộng · Hội thoại', type: 'Hội thoại & Văn viết', level: 'Cấp 4',
      pattern: 'Hội thoại ứng dụng sai khiến (태우다 / 남기다 / 식히다)',
      stem: 'A: 차가 끊겼는데 이 밤중에 집까지 어떻게 가려고요?\nB: 걱정 마세요, 아까 선배가 집 앞까지 차로 (          ) 했어요.',
      translation: 'A: Hết xe rồi, nửa đêm thế này bạn định về nhà kiểu gì? / B: Đừng lo, lúc nãy tiền bối bảo sẽ cho tôi đi nhờ xe đến tận trước cửa nhà.',
      opts: ['태워 주기로', '타 주기로', '태워지기로', '타게 되기로'], ans: 0,
      whyRight: 'Cho ai lên xe / chở ai đi → sai khiến của 타다 là 태우다 → 태워 주다.',
      whyWrong: '② 타다 là tự mình lên xe; ③④ sai nghĩa bị động.',
      studyTip: 'Phân biệt nhanh: 차를 타다 (tự đi xe) ↔ 친구를 차에 태우다 (chở bạn đi xe).'
    },
    {
      id: 'ex-gp10-19', book: 'grammar', lessonId: 'bai-10', source: 'practice',
      examRef: 'Luyện mở rộng · Văn viết', type: 'Hội thoại & Văn viết', level: 'Cấp 4–5',
      pattern: 'Văn viết Câu 53–54: Bị động khách quan (-아/어지다 / -되다)',
      stem: 'Hoàn thiện câu phân tích Câu 53: "향후 친환경 자동차 보급이 확대됨에 따라 탄소 배출량이 크게 (          ) 전망된다."',
      translation: 'Dự báo trong tương lai cùng với việc mở rộng phổ cập xe thân thiện môi trường, lượng phát thải carbon sẽ giảm mạnh.',
      opts: ['줄어들 것으로', '줄일 것으로', '줄여질 것으로', '줄게 할 것으로'], ans: 0,
      whyRight: 'Chủ ngữ là "탄소 배출량이" (không có tân ngữ 을/를) → dùng nội động từ 줄어들다 (tự giảm xuống).',
      whyWrong: '② 줄이다 là ngoại động từ đòi tân ngữ (배출량을 줄이다); ③④ sai hình thái.',
      studyTip: 'Đối chiếu trợ từ Câu 53–54: 배출량이 줄어들다 (이/가) ↔ 배출량을 줄이다 (을/를).'
    },
    {
      id: 'ex-gp10-20', book: 'grammar', lessonId: 'bai-10', source: 'practice',
      examRef: 'Luyện mở rộng · Văn viết', type: 'Hội thoại & Văn viết', level: 'Cấp 5',
      pattern: 'Văn viết Câu 54: Sai khiến -게 하다 tạo luận điểm nhân quả',
      stem: 'Hoàn thiện câu nghị luận Câu 54: "지나친 경쟁 교육은 학생들로 하여금 학습의 즐거움을 (          ) 만든다."',
      translation: 'Nền giáo dục cạnh tranh quá mức khiến học sinh đánh mất niềm vui học tập.',
      opts: ['잃게', '잃어지게', '잃히게', '잃도록'], ans: 0,
      whyRight: 'Cấu trúc học thuật cực chuẩn Câu 54: "A는 B(으)로 하여금 ~게 하다 / ~게 만들다" (A khiến cho B làm/bị...).',
      whyWrong: '②③ sai hình thái; ④ không đi cặp với 만들다 bằng -게.',
      studyTip: 'Ghi nhớ cặp ăn điểm Cấp 5–6: ~게 하다 / ~게 만들다 (khiến cho... trở nên...).'
    },

    // =========================================================================
    // BÀI 11: HỐI TIẾC, BẤT NGỜ, HỒI TƯỞNG & GIẢI THÍCH (20 CÂU MỞ RỘNG)
    // =========================================================================
    {
      id: 'ex-gp11-01', book: 'grammar', lessonId: 'bai-11', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 4',
      pattern: '-지 말 걸 그랬다 (Hối tiếc vì lỡ làm)',
      stem: '배탈이 나서 밤새 고생했더니 어젯밤에 찬 음식을 그렇게 많이 (          ) 후회가 된다.',
      translation: 'Bị đau bụng vật vã suốt đêm khiến tôi hối hận, biết thế tối qua đừng ăn nhiều đồ lạnh như vậy.',
      opts: ['먹지 말 걸 그랬다는', '먹을 걸 그랬다는', '먹었어야 했다는', '먹었더라는'], ans: 0,
      whyRight: 'Thực tế ĐÃ ăn nhiều đồ lạnh rồi bị đau bụng → hối hận "biết thế ĐỪNG ăn" → -지 말 걸 그랬다.',
      whyWrong: '②③ nghĩa là "biết thế nên ăn" (ngược hoàn toàn!); ④ kể lại trải nghiệm.',
      studyTip: 'Chiều ngược thực tế của hối tiếc: Đã KHÔNG làm → -(으)ㄹ 걸 그랬다 | Đã LỠ làm → -지 말 걸 그랬다.'
    },
    {
      id: 'ex-gp11-02', book: 'grammar', lessonId: 'bai-11', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 4',
      pattern: '-았/었어야 했는데 (Lẽ ra phải... nhưng lại không)',
      stem: '비행기 출발 두 시간 전까지는 공항에 (          ) 차가 막혀서 결국 탑승하지 못했다.',
      translation: 'Lẽ ra phải có mặt ở sân bay trước giờ cất cánh 2 tiếng nhưng kẹt xe nên cuối cùng tôi đã không lên được máy bay.',
      opts: ['도착했어야 했는데', '도착하더라고요', '도착하잖아요', '도착했더니'], ans: 0,
      whyRight: 'Nghĩa vụ/việc cần thiết lẽ ra phải làm nhưng thực tế đã không thực hiện được → -았/었어야 했는데.',
      whyWrong: '② hồi tưởng trực tiếp; ③ nhắc lại điều đã biết; ④ nhân quả trực tiếp.',
      studyTip: '-았/었어야 했는데 mạnh hơn -(으)ㄹ 걸 그랬다 và dùng được cho cả ngôi 1, ngôi 2, ngôi 3.'
    },
    {
      id: 'ex-gp11-03', book: 'grammar', lessonId: 'bai-11', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 4',
      pattern: '-다니(요) (Bất ngờ, khó tin trước thông tin vừa nghe)',
      stem: '평소에 그렇게 건강하던 친구가 갑자기 입원했(          ) 도무지 믿기지가 않는다.',
      translation: 'Người bạn vốn khỏe mạnh như vậy mà bỗng nhiên phải nhập viện sao, tôi hoàn toàn không thể tin nổi.',
      opts: ['다니', '거든요', '잖아요', '던데요'], ans: 0,
      whyRight: 'Bày tỏ sự ngạc nhiên, khó tin ("도무지 믿기지가 않는다") trước sự việc vừa nghe/biết → -다니.',
      whyWrong: '② giải thích lý do; ③ nhắc điều hiển nhiên; ④ hồi tưởng.',
      studyTip: 'Dấu hiệu vàng của -다니: 믿기지 않는다 (khó tin), 깜짝 놀랐다 (giật mình), 벌써 (đã... rồi sao!).'
    },
    {
      id: 'ex-gp11-04', book: 'grammar', lessonId: 'bai-11', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 4',
      pattern: '-잖아요 (Nhắc lại điều cả 2 đều biết)',
      stem: '왜 반팔만 입고 나왔어요? 아침 뉴스에서 오늘 꽃샘추위가 온다고 (          ).',
      translation: 'Sao bạn chỉ mặc áo cộc tay ra ngoài thế? Tin sáng nay chẳng phải đã nói hôm nay có đợt rét nàng Bân sao!',
      opts: ['했잖아요', '했거든요', '했더라고요', '할 걸 그랬어요'], ans: 0,
      whyRight: 'Nhắc lại thông tin hiển nhiên/cả 2 cùng biết ("chẳng phải tin tức đã bảo sao!") → -잖아요.',
      whyWrong: '② -거든요 là đưa lý do người nghe CHƯA biết; ③ kể trải nghiệm; ④ hối tiếc.',
      studyTip: 'Nghe kỹ ngữ điệu: "Chẳng phải... rồi còn gì!" → -잖아요 | "Là tại vì... (bạn chưa biết)" → -거든요.'
    },
    {
      id: 'ex-gp11-05', book: 'grammar', lessonId: 'bai-11', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 4',
      pattern: '-았/었던 (Sự việc đã kết thúc hoàn toàn trong quá khứ)',
      stem: '작년에 가족들과 함께 (          ) 제주도 숙소가 올해는 리모델링을 해서 완전히 달라졌다.',
      translation: 'Chỗ nghỉ ở Jeju mà năm ngoái tôi từng ở cùng gia đình năm nay đã sửa sang lại khác hoàn toàn.',
      opts: ['머물렀던', '머무는', '머무를', '머무르거든요'], ans: 0,
      whyRight: 'Chuyến đi năm ngoái đã khép lại hoàn toàn (1 lần đã qua, hiện không còn ở đó) → -았/었던 (머물렀던).',
      whyWrong: '② hiện tại; ③ tương lai; ④ không phải định ngữ.',
      studyTip: 'Phân biệt nhanh: 마시던 물 (nước uống dở vẫn còn) ≠ 마셨던 물 (nước từng uống trước kia, đã hết hẳn).'
    },
    {
      id: 'ex-gp11-06', book: 'grammar', lessonId: 'bai-11', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 4',
      pattern: '-아/어 보니까 (Sau khi thử làm mới nhận ra)',
      stem: '처음에는 요가가 쉬워 보였는데 직접 (          ) 생각보다 근력이 아주 많이 필요하더라고요.',
      translation: 'Ban đầu nhìn yoga có vẻ dễ, nhưng trực tiếp tập thử mới thấy hóa ra cần rất nhiều sức bền cơ bắp.',
      opts: ['해 보니까', '할 걸 그랬더니', '하잖아요', '하더니'], ans: 0,
      whyRight: 'Trải nghiệm thực tế bằng bản thân ("직접...") rồi phát hiện ra sự thật mới → -아/어 보니까 (hay đi cùng -더라고요 ở cuối câu!).',
      whyWrong: '② sai hình thái; ③ nhắc điều đã biết; ④ -더니 dùng cho chủ ngữ ngôi 3 quan sát thấy sự thay đổi.',
      studyTip: 'Cặp vàng phần Nghe TOPIK II: 직접 V-아/어 보니까 생각보다 ~더라고요.'
    },
    {
      id: 'ex-gp11-07', book: 'grammar', lessonId: 'bai-11', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 4',
      pattern: 'Bẫy ngôi 1 với -더라(고요)',
      stem: 'Chọn câu SAI ngữ pháp khi dùng -더라고요:',
      opts: ['어제 내가 김치찌개를 아주 맛있게 끓이더라고요.', '어제 친구가 김치찌개를 아주 맛있게 끓이더라고요.', '어제 먹어 본 김치찌개가 생각보다 덜 맵더라고요.', '새로 연 카페가 조용해서 공부하기 좋더라고요.'], ans: 0,
      whyRight: 'CẤM dùng -더라고요 cho hành động chủ động của chính ngôi 1 ("내가 끓이더라고요" — mình không thể đứng ngoài "nhìn thấy chính mình nấu" được!).',
      whyWrong: '② quan sát bạn nấu (đúng); ③ cảm nhận vị canh (chủ ngữ là 김치찌개 — đúng); ④ nhận xét quán (chủ ngữ là 카페 — đúng).',
      studyTip: 'Luật -더라고요: Chủ ngữ là người khác / sự vật / cảm giác tự đến thì ĐÚNG; chủ ngữ là "내가 + hành động chủ ý" thì SAI!'
    },
    {
      id: 'ex-gp11-08', book: 'grammar', lessonId: 'bai-11', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 4',
      pattern: 'Bẫy dùng Tính từ / Ngôi 3 với -(으)ㄹ 걸 그랬다',
      stem: 'Chọn câu ĐÚNG ngữ pháp khi dùng -(으)ㄹ 걸 그랬다:',
      opts: ['미리 예매해 둘 걸 그랬어요, 표가 벌써 매진됐네요.', '동생이 어제 시험공부를 열심히 할 걸 그랬어요.', '오늘 날씨가 좀 더 따뜻할 걸 그랬어요.', '내일 일찍 일어날 걸 그랬어요.'], ans: 0,
      whyRight: '-(으)ㄹ 걸 그랬다 chỉ dùng cho NGÔI 1 ("tôi"), ĐỘNG TỪ và sự việc QUÁ KHỨ → 예매해 둘 걸 그랬어요 đúng 100%.',
      whyWrong: '② ngôi 3 (동생) phải dùng 했어야 했는데; ③ Tính từ 날씨 따뜻하다 cấm -(으)ㄹ 걸 그랬다; ④ 내일 (tương lai) sai thì.',
      studyTip: '-(으)ㄹ 걸 그랬다 = Ngôi 1 + Động từ + Quá khứ. Nếu là Ngôi 3 hãy đổi sang -았/었어야 했는데!'
    },
    {
      id: 'ex-gp11-09', book: 'grammar', lessonId: 'bai-11', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 4',
      pattern: 'Bẫy phân biệt -거든요 vs -잖아요 trong hội thoại',
      stem: 'Chọn câu trả lời SAI ngữ cảnh khi A hỏi "왜 어제 모임에 안 왔어요?":',
      opts: ['갑자기 야근이 생겼잖아요.', '갑자기 야근이 생겼거든요.', '어제 몸살이 심하게 났거든요.', '집에 급한 일이 생겨서 못 갔어요.'], ans: 0,
      whyRight: 'A đang hỏi "Tại sao hôm qua không đến?" chứng tỏ A CHƯA BIẾT lý do! Trả lời bằng -잖아요 ("Chẳng phải anh biết tôi tăng ca sao") là sai ngữ cảnh và thiếu lịch sự.',
      whyWrong: '②③ dùng -거든요 đưa lý do mới (đúng); ④ dùng -아서/어서 (đúng).',
      studyTip: 'Trả lời câu hỏi "왜...?" của người chưa biết → LUÔN dùng -거든요, không dùng -잖아요!'
    },
    {
      id: 'ex-gp11-10', book: 'grammar', lessonId: 'bai-11', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 4',
      pattern: 'Bẫy dùng -거든요 / -잖아요 trong bài viết học thuật Câu 53–54',
      stem: 'Trong bài viết Câu 54 TOPIK II, câu nào viết ĐÚNG văn phong học thuật?',
      opts: ['이는 스마트폰 사용 시간이 늘어났기 때문이다.', '이는 스마트폰 사용 시간이 늘어났거든요.', '이는 스마트폰 사용 시간이 늘어났잖아요.', '이는 스마트폰 사용 시간이 늘어났더라고요.'], ans: 0,
      whyRight: '-거든요, -잖아요, -더라고요 đều là đuôi KHẨU NGỮ (구어체) chỉ dùng khi nói, TUYỆT ĐỐI không dùng trong Câu 52–53–54!',
      whyWrong: '②③④ đều là văn nói bị trừ điểm nặng trong bài thi Viết.',
      studyTip: 'Chỉ dùng -거든요 / -잖아요 / -더라고요 cho phần Nghe và Đọc hội thoại; khi Viết đổi về -기 때문이다 / -는 것으로 나타났다.'
    },
    {
      id: 'ex-gp11-11', book: 'grammar', lessonId: 'bai-11', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 4',
      pattern: 'Bẫy dùng -던 cho việc xảy ra duy nhất 1 lần đã xong hẳn',
      stem: 'Chọn câu phân biệt ĐÚNG giữa -던 và -았/었던:',
      opts: ['식탁 위에 아까 마시던 커피가 아직 남아 있다.', '어제 처음 태어나서 가던 곳에 다시 안 갈 것이다.', '방금 먹었던 사과는 지금 반쪽이 손에 남아 있다.', '내일 만나던 친구에게 선물을 줄 것이다.'], ans: 0,
      whyRight: 'Ly cà phê đang uống dở vẫn còn trên bàn (hành động chưa hoàn tất) → bắt buộc dùng -던 (마시던 커피).',
      whyWrong: '② sự việc 1 lần đã xong phải là 갔던; ③ còn một nửa chưa ăn hết phải là 먹던 사과; ④ 내일 (tương lai) phải là 만날 친구.',
      studyTip: 'Mẹo hình ảnh: 먹던 사과 = quả táo cắn dở còn một nửa | 먹었던 사과 = quả táo đã ăn hết từ hôm trước.'
    },
    {
      id: 'ex-gp11-12', book: 'grammar', lessonId: 'bai-11', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 4',
      pattern: 'Chuyển đổi -던데요 (Hồi tưởng làm nền / Phản bác nhẹ)',
      stem: 'Câu trả lời của B mang sắc thái gì? A: "그 영화 지루하죠?" / B: "아니요, 어제 봤는데 생각보다 아주 재미있던데요."',
      translation: 'A: Phim đó chán nhỉ? / B: Không đâu, hôm qua tôi xem thấy hay hơn tưởng tượng nhiều đấy chứ.',
      opts: ['Phản bác nhẹ nhàng ý kiến của A dựa trên trải nghiệm tận mắt của B', 'Đồng ý hoàn toàn rằng bộ phim rất chán', 'Hối tiếc vì đã không đi xem bộ phim đó', 'Rủ A ngày mai cùng đi xem lại'], ans: 0,
      whyRight: '-던데요 thường dùng để đưa ra trải nghiệm thực tế của mình nhằm phản bác nhẹ hoặc bổ sung thông tin đối lập với lời đối phương.',
      whyWrong: '②③④ hiểu sai ý câu đáp.',
      studyTip: 'Trong phần Nghe, thấy "아니요 / 글쎄요 ... -던데요" → người B đang phản bác nhẹ quan điểm của người A!'
    },
    {
      id: 'ex-gp11-13', book: 'grammar', lessonId: 'bai-11', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 4',
      pattern: 'Chuyển đổi câu cảm thán ngạc nhiên sang -다니',
      stem: 'Chuyển ý "Tôi thật bất ngờ khi một đứa trẻ mới 5 tuổi đã chơi piano giỏi đến thế":',
      translation: 'Thật bất ngờ khi đứa trẻ mới 5 tuổi đã chơi piano giỏi đến vậy!',
      opts: ['겨우 다섯 살짜리 아이가 피아노를 이렇게 잘 치다니 정말 놀랍다.', '겨우 다섯 살짜리 아이가 피아노를 잘 칠 걸 그랬다.', '겨우 다섯 살짜리 아이가 피아노를 잘 치거든요.', '겨우 다섯 살짜리 아이가 피아노를 잘 치잖아요.'], ans: 0,
      whyRight: 'Sự việc gây kinh ngạc + vị ngữ cảm thán ("정말 놀랍다") → -다니.',
      whyWrong: '② hối tiếc; ③ giải thích lý do; ④ nhắc điều đã biết.',
      studyTip: 'Danh từ + (이)라니 (벌써 가을이라니!), Động/Tính từ + -다니 (벌써 떠나다니!).'
    },
    {
      id: 'ex-gp11-14', book: 'grammar', lessonId: 'bai-11', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 4',
      pattern: 'Biến đổi -(으)ㄹ 걸 그랬다 ↔ -았/었어야 했는데',
      stem: 'Viết lại câu sau dùng -았/었어야 했는데: "면접 전에 회사 정보를 좀 더 자세히 알아보고 갈 걸 그랬어요."',
      translation: 'Trước khi phỏng vấn lẽ ra tôi nên tìm hiểu kỹ hơn thông tin công ty rồi hãy đi.',
      opts: ['면접 전에 회사 정보를 좀 더 자세히 알아보고 갔어야 했는데 아쉬워요.', '면접 전에 회사 정보를 자세히 알아보고 가더라고요.', '면접 전에 회사 정보를 자세히 알아보고 갔잖아요.', '면접 전에 회사 정보를 자세히 알아보고 가다니 놀랐어요.'], ans: 0,
      whyRight: '-(으)ㄹ 걸 그랬어요 ≈ -았/었어야 했는데 (아쉬워요/후회돼요).',
      whyWrong: '②③④ khác hoàn toàn sắc thái hối tiếc.',
      studyTip: 'Đọc Câu 3–4 rất chuộng cặp đồng nghĩa hối tiếc này: -(으)ㄹ 걸 그랬다 ↔ -았/었어야 했는데.'
    },
    {
      id: 'ex-gp11-15', book: 'grammar', lessonId: 'bai-11', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 4',
      pattern: 'Phân biệt -더니 vs -았/었더니',
      stem: 'Chọn câu ĐÚNG giữa -더니 (chủ ngữ ngôi 3) và -았/었더니 (chủ ngữ ngôi 1):',
      opts: ['어제 밤새 공부했더니 오늘 눈이 너무 피곤하다.', '어제 내가 밤새 공부하더니 오늘 눈이 피곤하다.', '오전에는 비가 오았더니 오후에는 맑아졌다.', '내일 비가 오더니 날씨가 추워질 것이다.'], ans: 0,
      whyRight: 'Chủ ngữ là NGÔI 1 ("tôi đã làm A rồi nhận kết quả B") → dùng -았/었더니 (공부했더니)!',
      whyWrong: '② ngôi 1 không dùng -더니 hiện tại; ③ 오았더니 sai chính tả (왔더니) và thời tiết dùng 오더니 tự nhiên hơn; ④ -더니 không dùng cho tương lai (내일).',
      studyTip: 'Quy tắc siêu gọn: Ngôi 1 (내가 해 보니) → -았/었더니 | Ngôi 3 / Thời tiết (nhìn thấy thay đổi) → -더니.'
    },
    {
      id: 'ex-gp11-16', book: 'grammar', lessonId: 'bai-11', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 4',
      pattern: 'Tường thuật lại trải nghiệm trực tiếp bằng -더라고요',
      stem: 'Bạn vừa đi thử tuyến tàu điện mới và muốn kể lại cho đồng nghiệp rằng nó sạch và nhanh hơn bạn tưởng:',
      translation: 'Tuyến tàu mới khai trương đi thử thấy sạch và nhanh hơn tưởng tượng đấy.',
      opts: ['새로 개통된 노선을 타 보니 생각보다 깨끗하고 빠르더라고요.', '새로 개통된 노선을 타 보니 생각보다 빠를 걸 그랬어요.', '새로 개통된 노선을 타 보니 생각보다 빠르잖아요.', '새로 개통된 노선을 타 보니 생각보다 빠르거든요.'], ans: 0,
      whyRight: 'Kể lại cảm nhận trực tiếp sau khi tự trải nghiệm → -더라고요.',
      whyWrong: '② hối tiếc; ③ đồng nghiệp chưa đi nên không dùng 잖아요; ④ không phải giải thích lý do.',
      studyTip: 'Cứ kể lại "hôm qua tôi thử đi/ăn/xem thấy nó rất..." cho người chưa trải nghiệm → chọn -더라고요!'
    },
    {
      id: 'ex-gp11-17', book: 'grammar', lessonId: 'bai-11', source: 'practice',
      examRef: 'Luyện mở rộng · Hội thoại', type: 'Hội thoại & Văn viết', level: 'Cấp 4',
      pattern: 'Hội thoại ứng dụng -거든요 (Giải thích lý do chưa biết)',
      stem: 'A: 지영 씨, 요즘 점심시간마다 도시락을 싸 오시네요?\nB: 네, 요즘 건강 관리를 시작해서 직접 저염식으로 (          ).',
      translation: 'A: Jiyoung dạo này trưa nào cũng mang cơm hộp theo nhỉ? / B: Vâng, tại dạo này tôi bắt đầu giữ sức khỏe nên tự nấu đồ ít muối mang đi ấy mà.',
      opts: ['챙겨 다니거든요', '챙겨 다니잖아요', '챙겨 다닐 걸 그랬어요', '챙겨 다니더니요'], ans: 0,
      whyRight: 'Giải thích lý do mới cho câu hỏi tò mò của A → -거든요.',
      whyWrong: '② A chưa biết nên cấm -잖아요; ③ hối tiếc; ④ sai ngữ pháp.',
      studyTip: 'Cuối câu giải thích thông tin mới + thái độ thân thiện → -거든요.'
    },
    {
      id: 'ex-gp11-18', book: 'grammar', lessonId: 'bai-11', source: 'practice',
      examRef: 'Luyện mở rộng · Hội thoại', type: 'Hội thoại & Văn viết', level: 'Cấp 4',
      pattern: 'Hội thoại ứng dụng -잖아요 (Trấn an / Nhắc khéo)',
      stem: 'A: 내일 발표를 잘할 수 있을지 너무 떨려요.\nB: 민수 씨는 지난주부터 몇 번이나 리허설을 (          ). 분명히 잘할 거예요!',
      translation: 'A: Tôi hồi hộp quá không biết ngày mai thuyết trình có tốt không. / B: Minsu chẳng phải đã diễn tập bao nhiêu lần từ tuần trước rồi sao! Chắc chắn sẽ làm tốt mà.',
      opts: ['했잖아요', '했거든요', '할 걸 그랬잖아요', '했더라고요'], ans: 0,
      whyRight: 'Nhắc lại nỗ lực mà cả 2 đều biết rõ để trấn an đối phương → -잖아요.',
      whyWrong: '② Minsu tự biết mình đã tập rồi nên không dùng -거든요; ③④ sai nghĩa.',
      studyTip: 'Trong phần Nghe, -잖아요 dùng để khuyên nhủ, trấn an hoặc trách yêu rất tự nhiên.'
    },
    {
      id: 'ex-gp11-19', book: 'grammar', lessonId: 'bai-11', source: 'practice',
      examRef: 'Luyện mở rộng · Hội thoại', type: 'Hội thoại & Văn viết', level: 'Cấp 4',
      pattern: 'Hội thoại ứng dụng -(으)ㄹ 걸 그랬어요',
      stem: 'A: 아, 할인 행사가 어제로 끝났대요!\nB: 정말요? 며칠 전에 볼 때 그냥 바로 (          ). 너무 아쉽네요.',
      translation: 'A: Á, nghe nói chương trình giảm giá kết thúc hôm qua rồi! / B: Thật sao? Biết thế mấy hôm trước lúc thấy cứ mua luôn rồi. Tiếc quá đi.',
      opts: ['살 걸 그랬어요', '사지 말 걸 그랬어요', '사더라고요', '사거든요'], ans: 0,
      whyRight: 'Tiếc vì lúc đó KHÔNG mua ngay ("너무 아쉽네요") → 살 걸 그랬어요.',
      whyWrong: '② "biết thế đừng mua" (ngược nghĩa); ③④ sai nghĩa.',
      studyTip: 'Nghe thấy "너무 아쉽네요 / 후회돼요" → kiểm tra ngay -(으)ㄹ 걸 그랬어요.'
    },
    {
      id: 'ex-gp11-20', book: 'grammar', lessonId: 'bai-11', source: 'practice',
      examRef: 'Luyện mở rộng · Văn viết', type: 'Hội thoại & Văn viết', level: 'Cấp 4–5',
      pattern: 'Văn viết hồi tưởng: Dùng -던 / -았/었던 trong văn nghị luận',
      stem: 'Hoàn thiện câu mở bài Câu 54: "과거에는 일부 계층만 (          ) 해외여행이 이제는 누구나 즐기는 보편적인 여가 활동이 되었다."',
      translation: 'Du lịch nước ngoài vốn trước đây chỉ một bộ phận tầng lớp tận hưởng thì nay đã trở thành hoạt động giải trí phổ biến ai cũng yêu thích.',
      opts: ['누리던', '누릴', '누리거든요', '누리잖아요'], ans: 0,
      whyRight: 'Hồi tưởng trạng thái kéo dài trong quá khứ ("과거에는..." — trước kia từng...) đối chiếu với hiện tại ("이제는...") → -던 (누리던) dùng cực sang trong văn viết Câu 54!',
      whyWrong: '② tương lai; ③④ đuôi khẩu ngữ.',
      studyTip: 'Khung đối chiếu Quá khứ ↔ Hiện tại cho mở bài Câu 54: 과거에는 ~던 [Chủ đề]이/가 이제는 ~게 되었다.'
    },

    // =========================================================================
    // BÀI 12: VĂN VIẾT HỌC THUẬT (문어체) & TỔNG ÔN TOPIK II (20 CÂU MỞ RỘNG)
    // =========================================================================
    {
      id: 'ex-gp12-01', book: 'grammar', lessonId: 'bai-12', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 4',
      pattern: 'Chia đuôi văn viết hiện tại -는다 / -ㄴ다 / -다',
      stem: 'Chọn cụm động từ chia ĐÚNG đuôi văn viết hiện tại (문어체) cho Câu 52–54: "규칙적인 독서는 어휘력을 (키우다)뿐만 아니라 집중력도 (높이다 → kết câu)."',
      translation: 'Đọc sách đều đặn không chỉ phát triển vốn từ mà còn nâng cao khả năng tập trung.',
      opts: ['높인다', '높이다', '높이는다', '높이에요'], ans: 0,
      whyRight: '높이다 là ĐỘNG TỪ (không patchim) → chia đuôi hiện tại văn viết gắn -ㄴ다 = 높인다!',
      whyWrong: '② giữ nguyên dạng nguyên thể (chỉ Tính từ mới giữ -다); ③ chỉ động từ CÓ patchim mới gắn -는다; ④ văn nói.',
      studyTip: 'Bảng chia hiện tại 문어체: V có patchim → -는다 (먹는다) | V không patchim → -ㄴ다 (간다, 높인다) | A & 있다/없다 → -다 (크다, 있다).'
    },
    {
      id: 'ex-gp12-02', book: 'grammar', lessonId: 'bai-12', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 4–5',
      pattern: 'Khuôn mở bài biểu đồ Câu 53',
      stem: 'Hoàn thiện câu mở đầu chuẩn Câu 53: "한국문화원에서 성인 1,000명을 (          ) 여가 활동 현황에 대해 설문 조사를 실시하였다."',
      translation: 'Trung tâm Văn hóa Hàn Quốc đã tiến hành khảo sát 1.000 người trưởng thành về hiện trạng hoạt động giải trí.',
      opts: ['대상으로', '대신에', '비해', '통해'], ans: 0,
      whyRight: 'Cụm cố định chỉ đối tượng khảo sát: "[Đối tượng]을/를 대상으로" (lấy ... làm đối tượng).',
      whyWrong: '② thay vì; ③ so với; ④ thông qua.',
      studyTip: 'Công thức mở bài Câu 53 1 dòng ăn điểm: [Cơ quan]에서 [Đối tượng]을 대상으로 [Chủ đề]에 대해 조사하였다.'
    },
    {
      id: 'ex-gp12-03', book: 'grammar', lessonId: 'bai-12', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 4–5',
      pattern: 'Khuôn nêu nguyên nhân biểu đồ Câu 53',
      stem: 'Hoàn thiện câu phân tích nguyên nhân Câu 53: "이러한 변화의 원인으로는 첫째, 1인 가구가 증가한 (          ) 들 수 있다."',
      translation: 'Về nguyên nhân của sự thay đổi này, thứ nhất có thể kể đến việc hộ gia đình 1 người gia tăng.',
      opts: ['점을', '것으로', '바를', '셈을'], ans: 0,
      whyRight: 'Mẫu học thuật chuẩn Câu 53: "원인으로는 -(으)ㄴ/는 점을 들 수 있다" (Về nguyên nhân có thể kể đến điểm rằng...).',
      whyWrong: '②③④ không kết hợp tự nhiên với động từ "들 수 있다" (kể đến).',
      studyTip: 'Thuộc cặp nguyên nhân Câu 53: 첫째, ~한 점을 들 수 있다. 둘째, ~기 때문이다.'
    },
    {
      id: 'ex-gp12-04', book: 'grammar', lessonId: 'bai-12', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 4–5',
      pattern: 'Khuôn xếp hạng tỷ lệ Câu 53 (이어 / 뒤를 이어)',
      stem: 'Hoàn thiện câu liệt kê thứ hạng Câu 53: "응답 중 ‘건강 관리’가 45%로 1위를 차지했고, 그 (          ) ‘자기 계발’(28%)과 ‘친목 도모’(15%)가 차지했다."',
      translation: 'Trong các câu trả lời, "quản lý sức khỏe" đứng thứ 1 với 45%, tiếp theo sau đó là "phát triển bản thân" (28%) và "giao lưu kết nối" (15%).',
      opts: ['뒤를 이어', '반면에', '탓에', '대신에'], ans: 0,
      whyRight: '그 뒤를 이어 / 다음으로 (tiếp nối ngay sau đó) là mẫu chuyển tiếp thứ hạng 1 → 2 → 3 mượt nhất cho biểu đồ tròn/cột Câu 53.',
      whyWrong: '② đối lập; ③ đổ lỗi; ④ thay thế.',
      studyTip: 'Thứ hạng Câu 53: 1위 (가장 높게 나타났다) → 2위 (그 뒤를 이어 / 다음으로) → 3위 (순으로 나타났다).'
    },
    {
      id: 'ex-gp12-05', book: 'grammar', lessonId: 'bai-12', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 5',
      pattern: 'Khuôn giải pháp 2 tầng Câu 54 (개인적·사회적 차원)',
      stem: 'Hoàn thiện câu giải pháp Câu 54: "저출산 문제를 해결하기 위해서는 개인적 노력뿐만 아니라 (          ) 차원의 실질적인 지원이 뒷받침되어야 한다."',
      translation: 'Để giải quyết vấn đề tỷ lệ sinh thấp, không chỉ nỗ lực cá nhân mà sự hỗ trợ thực chất ở cấp độ xã hội/chính phủ cũng phải hậu thuẫn.',
      opts: ['사회적·정부적', '갑작스러운', '소극적인', '일시적인'], ans: 0,
      whyRight: 'Tách giải pháp 2 tầng "개인적 차원 (cá nhân) + 사회적·정부적 차원 (xã hội/chính phủ)" giúp bài Câu 54 sâu sắc và dễ đủ 650 chữ.',
      whyWrong: '② đột ngột; ③ thụ động; ④ nhất thời — đều lệch nghĩa giải pháp bền vững.',
      studyTip: 'Khung 2 tầng giải pháp cho mọi đề Câu 54: 개인적 차원에서는 ~해야 하며, 사회적 차원에서는 ~을 마련해야 한다.'
    },
    {
      id: 'ex-gp12-06', book: 'grammar', lessonId: 'bai-12', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 4–5',
      pattern: 'Đuôi kết luận đề xuất (-는 것이 바람직하다)',
      stem: 'Hoàn thiện câu kết bài Câu 54: "따라서 기술 발전에 발맞추어 올바른 윤리 의식을 함께 (          )."',
      translation: 'Do đó, cùng với nhịp phát triển công nghệ, việc xây dựng song hành ý thức đạo đức đúng đắn là điều đáng khuyến khích.',
      opts: ['함양하는 것이 바람직하다', '함양하면 좋겠어요', '함양해야 해요', '함양합시다'], ans: 0,
      whyRight: '-는 것이 바람직하다 (việc... là điều đáng khuyến khích/nên làm) là đuôi kết luận học thuật mềm mại và chuẩn mực nhất cho Câu 54.',
      whyWrong: '②③ văn nói -아요/어요; ④ -ㅂ시다 là kêu gọi trực tiếp không hợp phong cách văn nghị luận khách quan.',
      studyTip: '3 đuôi kết bài Câu 54 ăn điểm: -아야/어야 할 것이다 | -는 것이 바람직하다 | -는 노력이 필요하다.'
    },
    {
      id: 'ex-gp12-07', book: 'grammar', lessonId: 'bai-12', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 4',
      pattern: 'Bẫy chia -는다 với Tính từ và 있다/없다 trong văn viết',
      stem: 'Chọn câu viết ĐÚNG đuôi văn viết (문어체) cho Câu 52–54:',
      opts: ['현대인들은 다양한 방식으로 여가를 즐기고 있다.', '현대인들은 다양한 방식으로 여가를 즐기고 있는다.', '온라인 쇼핑은 매우 편리한다.', '최근 청년 실업 문제가 심각한다.'], ans: 0,
      whyRight: '있다/없다 và Tính từ (편리하다, 심각하다) ở thì hiện tại văn viết GIỮ NGUYÊN -다 (있다, 편리하다, 심각하다), tuyệt đối không gắn -ㄴ/는다!',
      whyWrong: '② 있는다 (SAI!); ③ 편리한다 (SAI!); ④ 심각한다 (SAI!).',
      studyTip: 'Lỗi mất điểm ngớ ngẩn hay gặp nhất: KHÔNG bao giờ viết 있는다, 없는다, 좋다→좋는다, 크다→크는다!'
    },
    {
      id: 'ex-gp12-08', book: 'grammar', lessonId: 'bai-12', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 4',
      pattern: 'Bẫy trộn lẫn thể đuôi câu (-습니다 và -는다) trong cùng 1 bài',
      stem: 'Chọn đoạn văn Câu 53 KHÔNG mắc lỗi trộn thể đuôi câu:',
      opts: ['2020년 30%였던 비율이 2025년에는 55%로 증가하였다. 그 원인은 1인 가구가 늘었기 때문이다.', '2020년 30%였던 비율이 2025년에는 55%로 증가했습니다. 그 원인은 1인 가구가 늘었기 때문이다.', '2020년 30%였던 비율이 2025년에는 55%로 증가했어요. 그 원인은 1인 가구가 늘었다.', '2020년 30%였던 비율이 2025년에는 55%로 증가하였다. 앞으로도 더 늘어날 것입니다.'], ans: 0,
      whyRight: 'Cả 2 câu đều thống nhất 100% đuôi văn viết bình đẳng -다 (-증가하였다 / -기 때문이다).',
      whyWrong: '②④ trộn -습니다 và -다; ③ trộn văn nói -어요 và -다.',
      studyTip: 'Luật bất di bất dịch Câu 52–53–54: Từ câu đầu tới câu cuối đồng nhất 100% đuôi -는다/ㄴ다/다!'
    },
    {
      id: 'ex-gp12-09', book: 'grammar', lessonId: 'bai-12', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 4',
      pattern: 'Bẫy dùng khẩu ngữ (근데, 엄청, 좀, 너무) trong Câu 53–54',
      stem: 'Chọn câu KHÔNG chứa từ khẩu ngữ (구어체) bị trừ điểm trong Câu 54:',
      opts: ['그러나 이러한 정책은 단기적인 효과에 그칠 가능성이 크다.', '근데 이러한 정책은 효과가 엄청 떨어지는 것 같다.', '그래서 좀 더 많은 예산이 들어가야 된다고 생각한다.', '진짜로 환경 문제가 너무 심각해서 큰일이다.'], ans: 0,
      whyRight: '그러나, 이러한, 단기적인 효과, 가능성이 크다 hoàn toàn chuẩn mực văn viết học thuật.',
      whyWrong: '② 근데, 엄청 (khẩu ngữ); ③ 좀, 들어가야 된다 (khẩu ngữ); ④ 진짜로, 너무, 큰일이다 (khẩu ngữ).',
      studyTip: 'Thay ngay khẩu ngữ trước khi viết: 근데→그러나 | 엄청/진짜/너무→매우/크게/상당히 | 좀→다소 | 요즘→최근.'
    },
    {
      id: 'ex-gp12-10', book: 'grammar', lessonId: 'bai-12', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 4',
      pattern: 'Bẫy ngôi xưng hô (여러분, 저, 나는) trong Câu 54',
      stem: 'Trong bài luận Câu 54, câu nào giữ đúng ngôi xưng hô khách quan chuẩn học thuật?',
      opts: ['따라서 우리는 일상 속 작은 실천부터 시작해야 한다.', '여러분, 오늘부터 환경을 함께 지킵시다!', '제가 생각하기에는 이 정책이 별로인 것 같습니다.', '당신이 쓰레기를 줄이면 지구가 깨끗해진다.'], ans: 0,
      whyRight: 'Trong Câu 54, tránh xưng "저/나/여러분/당신"; hãy dùng chủ ngữ khách quan như "우리" (chúng ta), "현대인" (người hiện đại), "개인" (cá nhân), "사회" (xã hội).',
      whyWrong: '② 여러분 + -ㅂ시다 (văn diễn thuyết); ③ 제가/별로/-습니다 (khẩu ngữ chủ quan); ④ 당신 (xưng hô trực tiếp thiếu khách quan).',
      studyTip: 'Tuyệt đối không viết "여러분" hay "저는 ~라고 생각합니다" trong Câu 54!'
    },
    {
      id: 'ex-gp12-11', book: 'grammar', lessonId: 'bai-12', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 4–5',
      pattern: 'Bẫy Câu 51 (Lịch sự giao tiếp) vs Câu 52 (Văn viết trần thuật)',
      stem: 'So sánh đuôi câu chuẩn giữa Câu 51 (thông báo/email) và Câu 52 (đoạn văn giải thích). Nhận định nào ĐÚNG?',
      translation: 'So sánh quy tắc chọn đuôi câu cho Câu 51 và Câu 52.',
      opts: ['Câu 51 dùng -습니다/-ㅂ니다 (hoặc -아요/어요 tùy ngữ cảnh); Câu 52 dùng -는다/-ㄴ다/-다', 'Cả Câu 51 và Câu 52 đều bắt buộc dùng -는다/-ㄴ다/-다', 'Câu 51 dùng -는다/-ㄴ다; Câu 52 dùng -습니다/-ㅂ니다', 'Cả hai câu đều viết tự do miễn đúng nghĩa'], ans: 0,
      whyRight: 'Câu 51 là văn bản giao tiếp thực dụng (thư, email, thông báo) nên khớp đúng đuôi -습니다/-ㅂ니다 (hoặc -아요/어요 nếu văn bản thân mật); Câu 52 là đoạn văn giải thích khoa học/xã hội nên dùng -는다/-ㄴ다/-다.',
      whyWrong: '②③④ sai quy tắc chấm điểm chính thức của TOPIK II.',
      studyTip: 'Luôn nhìn câu liền trước và liền sau chỗ trống ở Câu 51–52 để đồng bộ chính xác thể đuôi câu!'
    },
    {
      id: 'ex-gp12-12', book: 'grammar', lessonId: 'bai-12', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 4',
      pattern: 'Chuyển khẩu ngữ sang văn viết học thuật (요즘 → 최근)',
      stem: 'Nâng cấp câu sau sang văn viết Câu 53: "요즘 온라인으로 물건을 사는 사람들이 엄청 많아졌어요."',
      translation: 'Gần đây số người mua sắm trực tuyến đã tăng lên đáng kể.',
      opts: ['최근 온라인 쇼핑 이용자 수가 크게 증가하였다.', '요즘 온라인으로 물건을 사는 사람들이 엄청 많아졌다.', '최근 온라인으로 물건을 사는 사람들이 많이 늘었어요.', '요즘 온라인 쇼핑 이용자 수가 늘어나고 있습니다.'], ans: 0,
      whyRight: 'Đổi toàn bộ sang từ Hán-Hàn học thuật + đuôi -다: 요즘→최근, 사는 사람들→이용자 수, 엄청 많아졌어요→크게 증가하였다.',
      whyWrong: '② còn 요즘/엄청; ③ đuôi -어요; ④ đuôi -습니다 và 요즘.',
      studyTip: '3 bước nâng cấp câu: ① Đổi từ khẩu ngữ sang Hán-Hàn ② Danh từ hóa cụm dài ③ Chốt đuôi -는다/ㄴ다/다.'
    },
    {
      id: 'ex-gp12-13', book: 'grammar', lessonId: 'bai-12', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 4–5',
      pattern: 'Chuyển câu liệt kê sang cấu trúc song song học thuật (첫째 / 둘째)',
      stem: 'Cách sắp xếp nào mạch lạc và đạt điểm Bố cục (구성) cao nhất khi nêu 2 nguyên nhân trong Câu 53–54?',
      translation: 'Cách trình bày 2 nguyên nhân chuẩn bố cục TOPIK II.',
      opts: ['원인으로는 첫째, ~한 점을 들 수 있다. 둘째, ~기 때문이다.', '원인은 이거랑 저거랑 다 있어서 그렇다.', '원인이 많은데 그냥 두 가지만 말해 보겠다.', '첫째 원인은 ~하고, 그리고 또 ~해서 그래요.'], ans: 0,
      whyRight: 'Sử dụng từ nối đánh dấu thứ tự rõ ràng (첫째 ... 둘째 ...) kết hợp biến đổi cấu trúc câu tránh lặp lại.',
      whyWrong: '②③④ dùng khẩu ngữ (-이랑, 그냥, 그래요) và thiếu cấu trúc học thuật.',
      studyTip: 'Đa dạng hóa câu khi có 2 ý: Ý 1 dùng "~한 점을 들 수 있다", Ý 2 dùng "~기 때문이다" hoặc "또한 ~도 영향을 미쳤다".'
    },
    {
      id: 'ex-gp12-14', book: 'grammar', lessonId: 'bai-12', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 4–5',
      pattern: 'Chuyển câu văn nói sang dạng dự báo Câu 53 (-을 것으로 전망된다)',
      stem: 'Nâng cấp câu dự báo sau cho Câu 53: "앞으로도 배달 시장이 계속 커질 것 같아요."',
      translation: 'Dự báo trong tương lai thị trường giao đồ ăn sẽ tiếp tục mở rộng.',
      opts: ['향후에도 배달 시장은 지속적으로 확대될 것으로 전망된다.', '앞으로도 배달 시장이 계속 커질 것 같았다.', '앞으로도 배달 시장이 계속 커지나 보다.', '향후에도 배달 시장은 커질 테니까요.'], ans: 0,
      whyRight: '앞으로→향후, 계속→지속적으로, 커지다→확대되다, -ㄹ 것 같아요→-(으)ㄹ 것으로 전망된다.',
      whyWrong: '② sai thì quá khứ; ③④ khẩu ngữ.',
      studyTip: 'Câu chốt dự báo Câu 53: 향후에도 이러한 추세는 지속될 / 확대될 것으로 전망된다.'
    },
    {
      id: 'ex-gp12-15', book: 'grammar', lessonId: 'bai-12', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 4–5',
      pattern: 'Chuyển câu hỏi tu từ làm mở bài hấp dẫn Câu 54',
      stem: 'Đâu là câu hỏi dẫn dắt mở bài chuẩn văn viết (문어체) cho Câu 54?',
      translation: 'Vậy đâu mới là thái độ đúng đắn mà chúng ta cần có?',
      opts: ['그렇다면 우리가 지녀야 할 올바른 태도는 무엇인가?', '그렇다면 우리가 가져야 할 태도는 뭐예요?', '그렇다면 우리 태도는 무엇입니까?', '그렇다면 우리가 어떤 태도를 가져야 할까요?'], ans: 0,
      whyRight: 'Trong văn viết bình đẳng (해라체), câu hỏi dẫn dắt dùng đuôi -는가? / -(으)ㄴ가? (무엇인가?, 필요한가?) cực kỳ chuẩn mực!',
      whyWrong: '②③④ đều lệch thể văn nói / trang trọng -습니다.',
      studyTip: 'Câu hỏi mở bài cực sang cho Câu 54: ~은/는 과연 바람직한가? / ~의 원인은 무엇인가?'
    },
    {
      id: 'ex-gp12-16', book: 'grammar', lessonId: 'bai-12', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 4–5',
      pattern: 'Chuyển câu điều kiện sang Danh từ hóa (-(으)ㄹ 경우)',
      stem: 'Nâng cấp "규칙을 어기면 벌금을 내야 한다" sang văn viết học thuật hơn:',
      translation: 'Trường hợp vi phạm quy định thì phải nộp tiền phạt.',
      opts: ['규칙을 위반할 경우 벌금을 부과받게 된다.', '규칙을 어기거든 벌금을 내세요.', '규칙을 어길 걸 그랬다.', '규칙을 어기길래 벌금을 낸다.'], ans: 0,
      whyRight: '-(으)면 → -(으)ㄹ 경우 (trường hợp...); 어기다 → 위반하다; 내다 → 부과받다.',
      whyWrong: '②③④ khẩu ngữ và lệch nghĩa.',
      studyTip: 'Thay -(으)면 bằng -(으)ㄹ 경우 hoặc -(ㄴ/는)다면 để tăng điểm ngữ pháp trung-cao cấp.'
    },
    {
      id: 'ex-gp12-17', book: 'grammar', lessonId: 'bai-12', source: 'practice',
      examRef: 'Luyện mở rộng · Văn viết', type: 'Hội thoại & Văn viết', level: 'Cấp 4–5',
      pattern: 'Tổng ôn Câu 51 (Thư từ/Thông báo trang trọng)',
      stem: 'Hoàn thiện chỗ trống trong thông báo Câu 51: "도서관 시설 보수 공사로 인해 5월 10일 하루 동안 휴관하오니 이용에 착오 없으시(          )."',
      translation: 'Do công trình sửa chữa cơ sở vật chất thư viện, chúng tôi đóng cửa ngày 10/5, mong quý khách lưu ý tránh nhầm lẫn khi sử dụng.',
      opts: ['기 바랍니다', '면 된다', '는 편이다', '더라고요'], ans: 0,
      whyRight: 'Cụm kết thông báo trang trọng kinh điển Câu 51: 이용에 착오 없으시기 바랍니다 / 양해해 주시기 바랍니다.',
      whyWrong: '②③④ lệch thể văn viết và sai phép lịch sự của thông báo.',
      studyTip: 'Thuộc 3 câu chốt Câu 51: 양해 부탁드립니다 · 참고하시기 바랍니다 · 많은 참여 바랍니다.'
    },
    {
      id: 'ex-gp12-18', book: 'grammar', lessonId: 'bai-12', source: 'practice',
      examRef: 'Luyện mở rộng · Văn viết', type: 'Hội thoại & Văn viết', level: 'Cấp 4–5',
      pattern: 'Tổng ôn Câu 52 (Điền mệnh đề liên kết logic)',
      stem: 'Hoàn thiện Câu 52: "물은 우리 몸의 70%를 차지할 만큼 필수적이다. 그러나 한꺼번에 너무 많은 물을 마시면 오히려 건강을 (          )."',
      translation: 'Nước thiết yếu đến mức chiếm 70% cơ thể. Tuy nhiên nếu uống quá nhiều nước cùng một lúc thì ngược lại có thể gây hại cho sức khỏe.',
      opts: ['해칠 수 있다', '해칠 수 있어요', '해칠 수 있습니다', '해치더라고요'], ans: 0,
      whyRight: 'Câu liền trước kết thúc bằng "-필수적이다" (문어체 -다) + có "그러나 ... 오히려" (đảo chiều) → 해칠 수 있다.',
      whyWrong: '②③④ sai thể đuôi câu so với câu liền trước!',
      studyTip: 'Mẹo Câu 52: Thấy "그러나 ... 오히려" → điền ý trái ngược với câu trước + chốt đuôi -(으)ㄹ 수 있다 / -게 된다.'
    },
    {
      id: 'ex-gp12-19', book: 'grammar', lessonId: 'bai-12', source: 'practice',
      examRef: 'Luyện mở rộng · Văn viết', type: 'Hội thoại & Văn viết', level: 'Cấp 4–5',
      pattern: 'Tổng ôn Câu 53 (Diễn tả tốc độ tăng/giảm)',
      stem: 'Nếu số liệu tăng từ 12% (năm 2015) lên 37% (năm 2020) — tức tăng hơn 3 lần trong 5 năm, cụm nào diễn đạt CHÍNH XÁC nhất?',
      translation: 'Tăng hơn 3 lần chỉ trong vòng 5 năm.',
      opts: ['5년 만에 3배 이상 급증한 것으로 나타났다.', '5년 동안 소폭 감소한 것으로 나타났다.', '5년 동안 비슷한 수준을 유지하였다.', '5년 만에 절반 이하로 줄어들었다.'], ans: 0,
      whyRight: 'Từ 12% lên 37% là hơn 3 lần (12 × 3 = 36 < 37) → "5년 만에 3배 이상 급증한 것으로 나타났다".',
      whyWrong: '② giảm nhẹ; ③ giữ nguyên; ④ giảm xuống dưới một nửa — đều sai số liệu.',
      studyTip: 'Tính nhanh tỷ số ở Câu 53: gấp đôi (2배), gấp ba (3배 이상), giảm một nửa (절반으로 감소) giúp bài viết chính xác và ấn tượng.'
    },
    {
      id: 'ex-gp12-20', book: 'grammar', lessonId: 'bai-12', source: 'practice',
      examRef: 'Luyện mở rộng · Văn viết', type: 'Hội thoại & Văn viết', level: 'Cấp 5',
      pattern: 'Tổng ôn Câu 54 (Liên kết Mở → Thân → Kết)',
      stem: 'Hoàn thiện câu bản lề chuyển sang đoạn Giải pháp của Câu 54: "이러한 문제점을 해결하고 긍정적인 효과를 극대화하기 위해서는 (          ) 노력이 필요하다."',
      translation: 'Để giải quyết các vấn đề này và tối đa hóa hiệu quả tích cực, cần có những nỗ lực như sau.',
      opts: ['다음과 같은', '아무런', '지나친', '소극적인'], ans: 0,
      whyRight: '"다음과 같은 노력이 필요하다" (cần những nỗ lực như sau đây) là câu bản lề mở đoạn giải pháp kinh điển để dẫn vào 첫째 / 둘째!',
      whyWrong: '② không có chút nào; ③ quá mức; ④ thụ động.',
      studyTip: 'Ghi nhớ khung chuyển đoạn Câu 54: 이러한 문제를 해결하기 위해서는 다음과 같은 노력이 필요하다. 먼저(첫째)... 다음으로(둘째)...'
    },
  ]);
})();

/**
 * Extended Inferred Intermediate Korean Grammar Practice Bank — Part 1 (Bài 01 -> Bài 03 · 60 Exercises)
 * 20 varied exercises per lesson:
 *  - 6 Luyện ứng dụng · Điền câu
 *  - 5 Bắt lỗi ngữ pháp
 *  - 5 Biến đổi câu
 *  - 4 Hội thoại & Văn viết
 */
(function () {
  window.TOPIK_GRAMMAR_DRILLS = (window.TOPIK_GRAMMAR_DRILLS || []).concat([
    // =========================================================================
    // BÀI 01: 7 BẤT QUY TẮC (불규칙) & ĐỊNH NGỮ THÌ (20 CÂU MỞ RỘNG)
    // =========================================================================
    {
      id: 'ex-gp01-01', book: 'grammar', lessonId: 'bai-01', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 3',
      pattern: 'Bất quy tắc ㅂ (돕다 → 도와요)',
      stem: '어려운 일이 있을 때마다 옆에서 묵묵히 (          ) 친구가 있어서 정말 고맙다.',
      translation: 'Tôi rất biết ơn vì có người bạn luôn âm thầm giúp đỡ bên cạnh mỗi khi gặp chuyện khó khăn.',
      opts: ['도와주는', '도워주는', '돕아주는', '도오주는'], ans: 0,
      whyRight: '돕다 là 1 trong 2 từ đặc biệt của bất quy tắc ㅂ (돕다, 곱다): gặp -아/어 thì ㅂ biến thành 오 rồi gộp thành 도와 → 도와주는.',
      whyWrong: '② 도워주는 sai vì nhầm sang quy tắc chung ㅂ→우; ③ 돕아주는 quên biến đổi ㅂ; ④ 도오주는 chưa gộp nguyên âm ㅗ+ㅏ.',
      studyTip: 'Chỉ có 2 từ 돕다 và 곱다 đổi ㅂ→오 khi gặp -아/어 (도와요, 고와요); gặp -(으)면 vẫn đổi thành 우 (도우면).'
    },
    {
      id: 'ex-gp01-02', book: 'grammar', lessonId: 'bai-01', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 3',
      pattern: 'Bất quy tắc ㄷ (걷다 → 걸어서)',
      stem: '날씨가 선선해서 집까지 버스를 타지 않고 천천히 (          ) 왔어요.',
      translation: 'Trời mát mẻ nên tôi không đi xe buýt mà thong thả đi bộ về nhà.',
      opts: ['걸어서', '걷어서', '걸아서', '걷아서'], ans: 0,
      whyRight: '걷다 (đi bộ) là bất quy tắc ㄷ: gặp nguyên âm -어 đổi ㄷ thành ㄹ → 걸어서.',
      whyWrong: '② 걷어서 quên đổi ㄷ→ㄹ; ③④ dùng -아 sai hòa âm nguyên âm (ㅓ đi với 어).',
      studyTip: 'Nhóm ㄷ bất quy tắc hay gặp nhất: 듣다(들어요), 걷다(걸어요), 묻다(물어요 - hỏi), 싣다(실어요 - chất hàng).'
    },
    {
      id: 'ex-gp01-03', book: 'grammar', lessonId: 'bai-01', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 3–4',
      pattern: 'Bất quy tắc ㅅ (짓다 → 지은)',
      stem: '건축가가 자연과 조화를 이루도록 정성껏 (          ) 한옥이 관광객들에게 인기가 많다.',
      translation: 'Ngôi nhà Hanok do kiến trúc sư dày công xây dựng hài hòa với thiên nhiên rất được du khách ưa chuộng.',
      opts: ['지은', '짓은', '진', '지은은'], ans: 0,
      whyRight: '짓다 (xây dựng / nấu cơm / đặt tên) là bất quy tắc ㅅ: gặp -(으)ㄴ thì bỏ ㅅ và giữ nguyên 은 → 지은.',
      whyWrong: '② 짓은 quên bỏ ㅅ; ③ 진 gộp sai (bất quy tắc ㅅ KHÔNG gộp nguyên âm); ④ lặp đuôi.',
      studyTip: '5 từ bất quy tắc ㅅ wajib thuộc: 낫다(khỏi), 짓다(xây/nấu), 붓다(sưng/rót), 젓다(khuấy), 긋다(kẻ).'
    },
    {
      id: 'ex-gp01-04', book: 'grammar', lessonId: 'bai-01', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 3–4',
      pattern: 'Bất quy tắc ㅎ (빨갛다 / 파랗다)',
      stem: '가을이 되니 산 전체가 단풍으로 (          ) 물들어 장관을 이루었다.',
      translation: 'Thu về khiến cả ngọn núi nhuộm đỏ rực màu lá phong, tạo nên khung cảnh ngoạn mục.',
      opts: ['빨갛게', '빨개서', '빨간게', '빨갈게'], ans: 0,
      whyRight: 'Trước phụ âm -게, bất quy tắc ㅎ KHÔNG biến đổi mà giữ nguyên patchim ㅎ → 빨갛게 (nhuộm đỏ).',
      whyWrong: '② 빨개서 là "vì đỏ nên" (sai cấu trúc "물들다" đòi trạng từ -게); ③④ chia sai hình thái.',
      studyTip: 'Bất quy tắc ㅎ chỉ rụng ㅎ khi gặp nguyên âm hoặc -(으)ㄴ/-(으)면 (빨간, 빨개요); gặp phụ âm (-고, -게, -지만) giữ nguyên ㅎ!'
    },
    {
      id: 'ex-gp01-05', book: 'grammar', lessonId: 'bai-01', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 3',
      pattern: 'Bất quy tắc 르 (다르다 → 달라요)',
      stem: '직접 살아 보니 책에서 읽었던 내용과는 생각보다 많이 (          ).',
      translation: 'Sống thực tế mới thấy khác khá nhiều so với những gì tôi đọc trong sách.',
      opts: ['달랐어요', '다르었어요', '다렀어요', '달었어요'], ans: 0,
      whyRight: '다르다 thuộc bất quy tắc 르: bỏ ㅡ, nhân đôi ㄹ sang âm tiết trước (다→달), nguyên âm trước là ㅏ nên gắn -랐어요 → 달랐어요.',
      whyWrong: '② chưa bỏ ㅡ và chưa nhân đôi ㄹ; ③ thiếu một ㄹ; ④ dùng -었 sai hòa âm (ㅏ phải đi với ㅏ).',
      studyTip: 'Công thức 르 불규칙: âm tiết trước có ㅏ/ㅗ → ㄹ라 (달라요, 몰라요); nguyên âm khác → ㄹ러 (빨러 X → 빨라요, 불러요, 흘러요).'
    },
    {
      id: 'ex-gp01-06', book: 'grammar', lessonId: 'bai-01', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 3–4',
      pattern: 'Lược bỏ ㅡ (예쁘다 / 쓰다 / 고프다)',
      stem: '점심을 거르고 계속 일했더니 저녁 무렵에는 배가 너무 (          ) 집중이 안 되었다.',
      translation: 'Bỏ bữa trưa làm việc liên tục nên đến xế chiều bụng đói cồn cào không tập trung nổi.',
      opts: ['고파서', '고프아서', '고퍼서', '곱아서'], ans: 0,
      whyRight: '고프다 bỏ ㅡ, nhìn nguyên âm âm tiết liền trước là ㅗ → chia -아 → 고파서.',
      whyWrong: '② quên bỏ ㅡ; ③ chia -어 sai hòa âm (trước ㅡ là ㅗ phải đi với 아); ④ nhầm gốc từ.',
      studyTip: 'Với ㅡ 탈락 (바쁘다, 아프다, 고프다, 예쁘다, 슬프다): bỏ ㅡ rồi xét nguyên âm âm tiết đứng ngay trước nó!'
    },
    {
      id: 'ex-gp01-07', book: 'grammar', lessonId: 'bai-01', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 3–4',
      pattern: 'Ngoại lệ quy tắc của nhóm ㅂ (입다/잡다/좁다)',
      stem: 'Chọn câu chia ĐÚNG quy tắc (không rơi vào bẫy chia nhầm ngoại lệ ㅂ):',
      opts: ['골목길이 너무 좁아서 큰 차가 못 들어가요.', '골목길이 너무 조와서 큰 차가 못 들어가요.', '어제 추워서 두꺼운 코트를 이웠어요.', '손을 꼭 자우고 길을 건넜어요.'], ans: 0,
      whyRight: '좁다 (hẹp), 입다 (mặc), 잡다 (nắm), 씹다 (nhai) là NGOẠI LỆ QUY TẮC: giữ nguyên ㅂ → 좁아서, 입었어요, 잡았어요.',
      whyWrong: '② 좁다 không biến đổi thành 조와; ③ 입다 phải là 입었어요; ④ 잡다 phải là 잡고/잡아서.',
      studyTip: 'Câu thần chú 4 ngoại lệ ㅂ giữ nguyên: "Mặc(입다) áo chật(좁다) nắm(잡다) tay nhai(씹다) cơm"!'
    },
    {
      id: 'ex-gp01-08', book: 'grammar', lessonId: 'bai-01', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 3–4',
      pattern: 'Ngoại lệ quy tắc của nhóm ㄷ (믿다/받다/닫다/얻다)',
      stem: 'Chọn câu SAI ngữ pháp vì biến đổi sai nhóm ㄷ:',
      opts: ['창문을 달고 에어컨을 켰어요.', '선생님의 말씀을 끝까지 잘 들었어요.', '길을 몰라서 지나가는 분께 물었어요.', '어제 친구에게서 생일 선물을 받았어요.'], ans: 0,
      whyRight: '닫다 (đóng) là ĐỘNG TỪ QUY TẮC, giữ nguyên ㄷ khi chia (닫고 / 닫았어요). Viết "달고" là sai hoàn toàn!',
      whyWrong: '② 듣다→들었어요 (đúng); ③ 묻다(hỏi)→물었어요 (đúng); ④ 받다→받았어요 (đúng).',
      studyTip: 'Ngoại lệ ㄷ giữ nguyên: 닫다(đóng), 받다(nhận), 믿다(tin), 얻다(đạt được), 묻다(chôn/dính bẩn).'
    },
    {
      id: 'ex-gp01-09', book: 'grammar', lessonId: 'bai-01', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 3–4',
      pattern: 'Ngoại lệ quy tắc của nhóm ㅅ (웃다/씻다/벗다)',
      stem: 'Chọn câu ĐÚNG ngữ pháp:',
      opts: ['집에 들어오자마자 신발을 벗고 손을 씻었어요.', '아기가 너무 예뻐서 자꾸 우어요.', '식사하기 전에 손을 꼭 씨어야 해요.', '외투를 버어서 옷걸이에 걸어 두었어요.'], ans: 0,
      whyRight: '웃다 (cười), 씻다 (rửa), 벗다 (cởi), 빗다 (chải), 빼앗다 (cướp) giữ nguyên ㅅ → 웃어요, 씻었어요, 벗어서.',
      whyWrong: '② phải là 웃어요; ③ phải là 씻어야; ④ phải là 벗어서.',
      studyTip: 'Mẹo nhớ ngoại lệ giữ nguyên ㅅ: "Cười(웃다) rửa(씻다) cởi(벗다) chải(빗다) đều giữ ㅅ".'
    },
    {
      id: 'ex-gp01-10', book: 'grammar', lessonId: 'bai-01', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 4',
      pattern: 'Bẫy 외 lệ 따르다 (ㅡ 탈락) vs 르 불규칙',
      stem: 'Chọn câu ĐÚNG chính tả tiếng Hàn:',
      opts: ['규정에 따라 신청서를 작성해 주십시오.', '규정에 딸라 신청서를 작성해 주십시오.', '친구가 추천해 준 노래를 불었어요.', '강물이 바다로 흘어요.'], ans: 0,
      whyRight: '따르다 (tuân theo) chia theo ㅡ 탈락 → 따라 (KHÔNG nhân đôi ㄹ!). Ngược lại 부르다→불렀어요, 흐르다→흘러요.',
      whyWrong: '② 딸라 sai chính tả; ③ 부르다 phải là 불렀어요; ④ 흐르다 phải là 흘러요.',
      studyTip: 'Trong TOPIK II, "N에 따라(서)" (tùy theo / tuân theo) xuất hiện dày đặc — luôn là 따라, không bao giờ viết 딸라!'
    },
    {
      id: 'ex-gp01-11', book: 'grammar', lessonId: 'bai-01', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 3–4',
      pattern: 'Bẫy Định ngữ 있다/없다 & ㄹ 탈락',
      stem: 'Chọn câu SAI ngữ pháp:',
      opts: ['어제 친구와 같이 재미있은 영화를 봤어요.', '서울에서 사는 외국인 학생이 점점 늘고 있어요.', '내일 발표할 자료를 미리 정리해 두었어요.', '시간이 없는 직장인들을 위해 야간 강좌를 열었어요.'], ans: 0,
      whyRight: '재미있다 kết thúc bằng 있다 → định ngữ hiện tại BẮT BUỘC chia -는 (재미있는 영화), không tồn tại dạng 재미있은.',
      whyWrong: '② 살다+는→사는 (đúng ㄹ 탈락); ③ 발표할 (tương lai đúng); ④ 없는 (đúng).',
      studyTip: 'Mọi tính từ chứa 있다/없다 (맛있다, 멋있다, 의미 있다, 쓸모없다) ở hiện tại đều gắn -는!'
    },
    {
      id: 'ex-gp01-12', book: 'grammar', lessonId: 'bai-01', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 3',
      pattern: 'Biến đổi Định ngữ Động từ (Quá khứ vs Hiện tại vs Tương lai)',
      stem: 'Gộp hai câu thành cụm danh từ: "어제 서점에서 책을 샀어요." → "어제 서점에서 (          ) 책"',
      translation: 'Cuốn sách tôi đã mua ở hiệu sách hôm qua.',
      opts: ['산', '사는', '살', '샀는'], ans: 0,
      whyRight: 'Hành động đã hoàn thành hôm qua (어제) + động từ 사다 (không patchim) → định ngữ quá khứ -(으)ㄴ = 산.',
      whyWrong: '② 사는 là hiện tại; ③ 살 là tương lai; ④ không bao giờ gắn -는 sau -았/었-.',
      studyTip: 'Động từ chia định ngữ: Quá khứ -(으)ㄴ | Hiện tại -는 | Tương lai -(으)ㄹ. Không có dạng -았/었는!'
    },
    {
      id: 'ex-gp01-13', book: 'grammar', lessonId: 'bai-01', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 3–4',
      pattern: 'Biến đổi ㄹ 탈락 trước -(으)세요 / -(으)ㄴ / -ㅂ니다',
      stem: 'Chuyển câu sau sang dạng kính ngữ lịch sự -(으)세요: "여기에 이름을 쓰지 말고 연필로 그림을 (그리다 / 만들다 → 만들다)."',
      translation: 'Đừng viết tên ở đây mà hãy làm mô hình bằng giấy đi ạ (chọn dạng đúng của 만들다 + -(으)세요).',
      opts: ['만드세요', '만들으세요', '만들세요', '만드으세요'], ans: 0,
      whyRight: 'Gốc ㄹ gặp phụ âm ㅅ trong -(으)세요 thì rụng ㄹ và KHÔNG thêm 으 → 만드세요 (살다→사세요, 알다→아세요).',
      whyWrong: '②③ giữ ㄹ nên sai; ④ thừa nguyên âm 으.',
      studyTip: 'Với gốc ㄹ: gặp ㄴ/ㅂ/ㅅ → rụng ㄹ (사는, 삽니다, 사세요); gặp -(으)면 / -(으)ㄹ → giữ ㄹ và bỏ 으 (살면, 살 거예요).'
    },
    {
      id: 'ex-gp01-14', book: 'grammar', lessonId: 'bai-01', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 3–4',
      pattern: 'Biến đổi Tính từ bất quy tắc ㅎ sang Định ngữ',
      stem: 'Chuyển tính từ trong ngoặc sang dạng bổ nghĩa danh từ: "(하얗다) 눈이 밤새 내려 온 세상이 깨끗해졌다."',
      translation: 'Tuyết trắng rơi suốt đêm khiến cả thế giới trở nên tinh khôi.',
      opts: ['하얀', '하얗은', '하얘', '하얄'], ans: 0,
      whyRight: 'Tính từ bất quy tắc ㅎ (하얗다, 까맣다, 노랗다, 이렇다, 그렇다) khi gắn -(으)ㄴ thì rụng ㅎ và gắn ㄴ trực tiếp → 하얀.',
      whyWrong: '② giữ ㅎ là sai (chỉ 좋다 giữ ㅎ → 좋은); ③ 하얘 là đuôi câu -아/어; ④ 하얄 là tương lai.',
      studyTip: 'Phân biệt ngay: 좋다 (quy tắc) → 좋은 | 하얗다/그렇다/이렇다 (bất quy tắc ㅎ) → 하얀, 그런, 이런.'
    },
    {
      id: 'ex-gp01-15', book: 'grammar', lessonId: 'bai-01', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 3–4',
      pattern: 'Biến đổi ㅂ 불규칙 sang Định ngữ & -(으)면',
      stem: 'Kết hợp động/tính từ (가깝다) với -(으)면: "집이 회사에서 (          ) 출퇴근하기가 훨씬 편할 텐데요."',
      translation: 'Nếu nhà gần công ty thì đi làm chắc sẽ tiện hơn nhiều.',
      opts: ['가까우면', '가깝으면', '가까오면', '가까워면'], ans: 0,
      whyRight: '가깝다 gặp -(으)면 đổi ㅂ thành 우 rồi gắn 면 → 가까우면.',
      whyWrong: '② quên biến đổi ㅂ; ③ chỉ 돕다/곱다 mới có 오 (và chỉ khi gặp 아/어); ④ gắn sai dạng -워.',
      studyTip: 'Mọi bất quy tắc ㅂ (kể cả 돕다!) khi gắn -(으)면 / -(으)ㄴ / -(으)ㄹ đều đổi thành 우: 도우면, 추운, 어려운, 가까울.'
    },
    {
      id: 'ex-gp01-16', book: 'grammar', lessonId: 'bai-01', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 4',
      pattern: 'Gắn đuôi ㅅ 불규칙 trước -(으)니까',
      stem: 'Biến đổi (붓다 - sưng) với -(으)니까: "어젯밤에 라면을 먹고 잤더니 아침에 얼굴이 많이 (          ) 사진 찍기가 싫어요."',
      translation: 'Tối qua ăn mì rồi đi ngủ nên sáng nay mặt sưng lên, tôi chẳng muốn chụp ảnh.',
      opts: ['부어서', '붓어서', '부아서', '부셔서'], ans: 0,
      whyRight: '붓다 (sưng / rót) là bất quy tắc ㅅ: gặp nguyên âm -어 thì rụng ㅅ và giữ nguyên 어 → 부어서.',
      whyWrong: '② quên bỏ ㅅ; ③ sai hòa âm (ㅜ đi với 어); ④ nhầm sang kính ngữ 시.',
      studyTip: 'Phân biệt: 붓다(sưng/rót) → 부어요 | 붙다(dính) → 붙어요 (quy tắc).'
    },
    {
      id: 'ex-gp01-17', book: 'grammar', lessonId: 'bai-01', source: 'practice',
      examRef: 'Luyện mở rộng · Hội thoại', type: 'Hội thoại & Văn viết', level: 'Cấp 3',
      pattern: 'Hội thoại ứng dụng ㄷ / ㅂ / 르',
      stem: 'A: 이 가방이 생각보다 무겁네요. 제가 좀 들어 드릴까요?\nB: 괜찮아요. 집까지 멀지 않아서 조금만 더 (          ) 도착해요.',
      translation: 'A: Túi này nặng hơn tưởng tượng đấy. Để tôi xách giúp nhé? / B: Không sao đâu, về nhà không xa nên đi bộ thêm chút nữa là tới.',
      opts: ['걸으면', '걷으면', '걸으시면', '걷면'], ans: 0,
      whyRight: '걷다 (đi bộ) gặp -(으)면 → ㄷ đổi thành ㄹ → 걸으면.',
      whyWrong: '② quên đổi ㄷ→ㄹ; ③ không dùng kính ngữ -시- cho chính mình; ④ thiếu 으.',
      studyTip: 'Học 1 cặp nhớ 2 thì: 걷다 → 걸어요 / 걸으면 / 걸은 (cả 3 đều đổi ㄷ→ㄹ).'
    },
    {
      id: 'ex-gp01-18', book: 'grammar', lessonId: 'bai-01', source: 'practice',
      examRef: 'Luyện mở rộng · Hội thoại', type: 'Hội thoại & Văn viết', level: 'Cấp 3–4',
      pattern: 'Hội thoại ứng dụng ㅎ 불규칙 (어떻다 → 어때요)',
      stem: 'A: 새로 옮긴 부서 분위기는 좀 (          )?\nB: 동료들이 다 친절해서 금방 적응했어요.',
      translation: 'A: Bầu không khí ở phòng ban mới chuyển sang thế nào? / B: Đồng nghiệp đều thân thiện nên tôi thích nghi rất nhanh.',
      opts: ['어때요', '어떻어요', '어떤요', '어떠해요'], ans: 0,
      whyRight: '어떻다 (như thế nào) là bất quy tắc ㅎ: gặp -아/어요 thì rụng ㅎ và ㅓ+ㅏ/ㅓ biến thành ㅐ → 어때요.',
      whyWrong: '② giữ nguyên ㅎ sai; ③ 어떤 là định ngữ đứng trước danh từ; ④ không tồn tại dạng 어떠해요.',
      studyTip: 'Bộ 4 câu cửa miệng bất quy tắc ㅎ: 어때요 (thế nào), 그래요 (vậy à), 이래요 (thế này), 저래요 (thế kia).'
    },
    {
      id: 'ex-gp01-19', book: 'grammar', lessonId: 'bai-01', source: 'practice',
      examRef: 'Luyện mở rộng · Văn viết', type: 'Hội thoại & Văn viết', level: 'Cấp 4',
      pattern: 'Văn viết học thuật với ㄹ 탈락 (열다 / 알다 / 길다)',
      stem: 'Hoàn thiện câu chuẩn văn viết TOPIK II: "오랜 기간에 걸쳐 (          ) 연구 끝에 새로운 치료법이 개발되었다." (이어지다 / 길다 → chọn dạng đúng cho "kéo dài" với 길다)',
      translation: 'Sau quá trình nghiên cứu dài lâu suốt thời gian dài, phương pháp điều trị mới đã được phát triển.',
      opts: ['긴', '길은', '길는', '길던'], ans: 0,
      whyRight: '길다 (dài) là tính từ gốc ㄹ: gặp -(으)ㄴ thì rụng ㄹ và gắn ㄴ trực tiếp → 긴 (긴 시간, 긴 연구).',
      whyWrong: '② giữ ㄹ sai; ③ tính từ không gắn -는; ④ 길던 sai sắc thái.',
      studyTip: 'Tính từ gốc ㄹ chia định ngữ: 길다→긴, 멀다→먼, 달다→단, 힘들다→힘든.'
    },
    {
      id: 'ex-gp01-20', book: 'grammar', lessonId: 'bai-01', source: 'practice',
      examRef: 'Luyện mở rộng · Văn viết', type: 'Hội thoại & Văn viết', level: 'Cấp 4',
      pattern: 'Tổng hợp Định ngữ & Bất quy tắc trong câu dài',
      stem: 'Điền đúng dạng bất quy tắc để hoàn chỉnh câu báo chí: "기후 변화로 인해 여름철 기온이 예년보다 훨씬 (          ) 전망된다." (덥다 + -아/어지다 + -(으)ㄹ 것으로)',
      translation: 'Dự báo nhiệt độ mùa hè sẽ trở nên nóng hơn nhiều so với mọi năm do biến đổi khí hậu.',
      opts: ['더워질 것으로', '덥어질 것으로', '더울 것으로', '더운 것으로'], ans: 0,
      whyRight: '덥다 (nóng) + -아/어지다 (trở nên) → ㅂ đổi thành 우 + 어 = 더워지다, gắn định ngữ tương lai -(으)ㄹ 것으로 → 더워질 것으로.',
      whyWrong: '② quên biến đổi ㅂ→우; ③ 더울 것으로 thiếu nghĩa "trở nên (-어지다)" theo đề; ④ 더운 là hiện tại không khớp 전망된다 (dự báo tương lai).',
      studyTip: 'Cụm dự báo Câu 53: 덥다→더워지다, 어렵다→어려워지다, 쉽다→쉬워지다 + -(으)ㄹ 것으로 전망된다.'
    },

    // =========================================================================
    // BÀI 02: PHỎNG ĐOÁN & DỰ ĐOÁN (추측 · 예상) (20 CÂU MỞ RỘNG)
    // =========================================================================
    {
      id: 'ex-gp02-01', book: 'grammar', lessonId: 'bai-02', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 3–4',
      pattern: '-나 보다 (Động từ & Quá khứ)',
      stem: '현관에 우산이 그대로 놓여 있는 걸 보니 동생이 우산을 안 가져(          ).',
      translation: 'Thấy ô vẫn đặt nguyên ở lối vào, chắc em tôi quên không mang theo ô rồi.',
      opts: ['갔나 봐요', '가는가 봐요', '갈 테니까요', '갔을 리가 없어요'], ans: 0,
      whyRight: 'Động từ quá khứ (-았/었-) dựa trên bằng chứng mắt thấy ("놓여 있는 걸 보니") luôn chia -나 보다 → 갔나 봐요.',
      whyWrong: '② thì hiện tại không khớp việc em đã ra khỏi nhà; ③ -테니까 là ý chí; ④ "không đời nào" trái logic.',
      studyTip: 'Mọi thì quá khứ (kể cả Tính từ quá khứ như 바빴다!) đều gắn -나 보다: 바빴나 봐요, 갔나 봐요.'
    },
    {
      id: 'ex-gp02-02', book: 'grammar', lessonId: 'bai-02', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 4',
      pattern: '-(으)ㄴ가 보다 (Tính từ hiện tại)',
      stem: '아이가 계속 눈을 비비고 하품을 하는 걸 보니 많이 (          ).',
      translation: 'Thấy bé cứ dụi mắt ngáp liên tục, có vẻ bé buồn ngủ lắm rồi.',
      opts: ['졸린가 봐요', '졸리나 봐요', '졸릴 테니까요', '졸릴 리가 없어요'], ans: 0,
      whyRight: '졸리다 là tính từ ở thì hiện tại → gắn -(으)ㄴ가 보다 → 졸린가 봐요.',
      whyWrong: '② tính từ hiện tại chuẩn ngữ pháp TOPIK II dùng -(으)ㄴ가 보다; ③ -테니까 sai chức năng; ④ trái nghĩa.',
      studyTip: 'Phân loại gắn -나 보다 vs -(으)ㄴ가 보다: Động từ / 있다·없다 / Quá khứ → -나 보다 | Tính từ hiện tại → -(으)ㄴ가 보다 | Danh từ → -(이)ㄴ가 보다.'
    },
    {
      id: 'ex-gp02-03', book: 'grammar', lessonId: 'bai-02', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 4',
      pattern: '-(으)ㄹ 모양이다 (Tương lai có căn cứ)',
      stem: '뉴스에서 강풍 특보가 내려졌다고 하니 오늘 배편이 모두 (          ).',
      translation: 'Tin tức nói đã ban bố cảnh báo gió giật mạnh nên xem chừng hôm nay các chuyến tàu thủy sẽ bị hủy hết.',
      opts: ['결항될 모양이에요', '결항되나 봐요', '결항될 테니까요', '결항될 리가 없어요'], ans: 0,
      whyRight: '-(으)ㄹ 모양이다 diễn tả phỏng đoán sự việc SẮP xảy ra (tương lai) dựa trên dấu hiệu rõ ràng. (-나 보다 không có dạng tương lai -(으)ㄹ나 보다).',
      whyWrong: '② -나 보다 không diễn tả dự đoán tương lai sắp tới rõ bằng -(으)ㄹ 모양이다; ③ ý chí; ④ trái nghĩa.',
      studyTip: 'Ưu thế của 모양이다 so với -나 보다: chia được cả 3 thì quá khứ -(으)ㄴ, hiện tại -는, tương lai -(으)ㄹ!'
    },
    {
      id: 'ex-gp02-04', book: 'grammar', lessonId: 'bai-02', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 4',
      pattern: '-(으)ㄹ 테니까 (Ý chí ngôi 1 + Đề nghị vế 2)',
      stem: '제가 먼저 식당에 가서 자리를 잡아 놓을 (          ) 천천히 준비하고 나오세요.',
      translation: 'Để tôi ra quán giữ chỗ trước cho, bạn cứ thong thả chuẩn bị rồi ra sau nhé.',
      opts: ['테니까', '텐데', '모양이니까', '지도 모르니까'], ans: 0,
      whyRight: 'Ngôi 1 (제가) cam kết làm hành động vế 1 → đưa lời đề nghị mệnh lệnh -(으)세요 ở vế 2 → chuẩn mực dùng -(으)ㄹ 테니까.',
      whyWrong: '② -(으)ㄹ 텐데 dùng mở nền lo lắng/phỏng đoán, không mạnh bằng lý do phân công việc; ③④ sai ngữ pháp và sắc thái.',
      studyTip: 'Công thức phân công việc cực tự nhiên: 제가 A-(으)ㄹ 테니까, (상대방)은/는 B-(으)세요 / -(으)ㅂ시다.'
    },
    {
      id: 'ex-gp02-05', book: 'grammar', lessonId: 'bai-02', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 4',
      pattern: '-(으)ㄹ 텐데 (Phỏng đoán chắc + Quan tâm/Tiếc nuối)',
      stem: '요즘 프로젝트 마감 때문에 눈코 뜰 새 없이 (          ) 제 생일까지 챙겨 줘서 정말 고마워요.',
      translation: 'Dạo này chắc bạn bận tối mắt tối mũi vì hạn chót dự án mà vẫn nhớ sinh nhật tôi, cảm ơn nhiều lắm.',
      opts: ['바쁠 텐데', '바쁠 테니까', '바쁘나 봐서', '바쁠 리가 없는데'], ans: 0,
      whyRight: '-(으)ㄹ 텐데 vừa phỏng đoán chắc chắn tình trạng của người nghe ("chắc bận lắm") vừa tạo nền tương phản/cảm kích cho vế sau.',
      whyWrong: '② -테니까 không dùng cảm ơn sự việc đã xảy ra; ③ không dùng -나 봐서; ④ trái nghĩa.',
      studyTip: '-(으)ㄹ 텐데 mang 2 vai trò: ① Lo lắng/khuyên nhủ (추울 텐데 옷 입으세요) ② Cảm kích/tương phản (바쁠 텐데 와 줘서 고마워요).'
    },
    {
      id: 'ex-gp02-06', book: 'grammar', lessonId: 'bai-02', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 4–5',
      pattern: '-(으)ㄹ 리가 없다 (Không đời nào)',
      stem: '평소에 시간 약속을 칼같이 지키는 민수 씨가 아무 연락도 없이 (          ).',
      translation: 'Minsu vốn luôn giữ đúng giờ như đồng hồ, không đời nào lại trễ hẹn mà chẳng nhắn tin gì.',
      opts: ['늦을 리가 없다', '늦을지도 모른다', '늦나 보다', '늦을 테니까'], ans: 0,
      whyRight: 'Dựa trên tính cách chắc chắn của Minsu để bác bỏ mạnh mẽ khả năng trễ hẹn → -(으)ㄹ 리가 없다 (không đời nào).',
      whyWrong: '② "biết đâu sẽ trễ" (trái ý bác bỏ); ③ "có vẻ trễ"; ④ -테니까 sai ngữ cảnh.',
      studyTip: 'Thang phủ định mạnh nhất ~0%: -(으)ㄹ 리가 없다 (không đời nào) ↔ khả năng thấp ~35%: -(으)ㄹ지도 모르다.'
    },
    {
      id: 'ex-gp02-07', book: 'grammar', lessonId: 'bai-02', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 4',
      pattern: 'Bẫy ngôi 1 với -나 보다 / -(으)ㄴ 모양이다',
      stem: 'Chọn câu ĐÚNG ngữ pháp tiếng Hàn:',
      opts: ['열이 나는 걸 보니 내가 감기에 걸린 것 같아요.', '열이 나는 걸 보니 내가 감기에 걸렸나 봐요.', '배가 고픈 걸 보니 내가 아직 점심을 안 먹은 모양이에요.', '오늘 내가 시험에 합격할 테니까 걱정하지 마세요.'], ans: 0,
      whyRight: 'Khi nói về chính mình (ngôi 1 내가), dùng -(으)ㄹ/ㄴ 것 같다 để phỏng đoán mềm mại. CẤM dùng -나 보다 / 모양이다 cho ngôi 1!',
      whyWrong: '② 내가 + -나 보다 (sai ngôi 1); ③ 내가 + 모양이다 (sai ngôi 1); ④ 합격하다 là kết quả ngoài tầm kiểm soát ý chí, không chia ngôi 1 với -테니까 (chỉ dùng cho việc mình chủ động làm được).',
      studyTip: 'Luật sắt ngôi 1: Tự đoán bản thân chỉ dùng -(으)ㄹ/ㄴ 것 같다; KHÔNG dùng -나 보다 hay 모양이다.'
    },
    {
      id: 'ex-gp02-08', book: 'grammar', lessonId: 'bai-02', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 4',
      pattern: 'Bẫy vế sau của -(으)ㄹ 테니까',
      stem: 'Chọn câu SAI ngữ pháp khi dùng -(으)ㄹ 테니까:',
      opts: ['내일 비가 올 테니까 어제 우산을 샀어요.', '지금 출발하면 길이 막힐 테니까 지하철을 탑시다.', '내가 저녁을 만들 테니까 너는 설거지를 해 줘.', '박물관에 사람이 많을 테니까 미리 예매하세요.'], ans: 0,
      whyRight: 'Vế sau của -(으)ㄹ 테니까 KHÔNG THỂ là trần thuật quá khứ (어제 샀어요); phải là mệnh lệnh, thỉnh dụ hoặc đề nghị cho hiện tại/tương lai.',
      whyWrong: '② thỉnh dụ -ㅂ시다 (đúng); ③ yêu cầu -아/어 줘 (đúng); ④ mệnh lệnh -(으)세요 (đúng).',
      studyTip: 'Kiểm tra vế 2 của -(으)ㄹ 테니까: phải có -(으)세요 / -(으)ㅂ시다 / -자 / -(으)ㄹ게요 / -아/어야 해요.'
    },
    {
      id: 'ex-gp02-09', book: 'grammar', lessonId: 'bai-02', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 4',
      pattern: 'Bẫy chia thì quá khứ với -(으)ㄴ가 보다',
      stem: 'Chọn câu chia ĐÚNG dạng quá khứ của -나 보다:',
      opts: ['어제 회의가 늦게까지 이어져서 다들 피곤했나 봐요.', '어제 회의가 늦게까지 이어져서 다들 피곤했은가 봐요.', '어제 비가 많이 왔은가 봐요.', '그 식당이 예전에 유명했은가 봐요.'], ans: 0,
      whyRight: 'Dù là tính từ (피곤하다, 유명하다), một khi đã gắn thì quá khứ -았/었- thì BẮT BUỘC đi với -나 보다 → 피곤했나 봐요.',
      whyWrong: '②③④ dạng -았/었은가 보다 KHÔNG tồn tại trong tiếng Hàn!',
      studyTip: 'Công thức chống sai: Thấy -았/었- thì 100% gắn -나 보다 (không bao giờ có -았/었은가 보다).'
    },
    {
      id: 'ex-gp02-10', book: 'grammar', lessonId: 'bai-02', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 4',
      pattern: 'Bẫy Danh từ đi với 모양이다 / -나 보다',
      stem: 'Chọn câu ĐÚNG ngữ pháp khi gắn sau Danh từ (학생, 대학생, 휴일):',
      opts: ['가게 문이 닫힌 걸 보니 오늘이 정기 휴일인 모양이에요.', '가게 문이 닫힌 걸 보니 오늘이 정기 휴일 모양이에요.', '저분은 우리 학교 교수님나 봐요.', '내일이 공휴일가 봐요.'], ans: 0,
      whyRight: 'Danh từ + 이다 chia định ngữ hiện tại là -(이)ㄴ → 휴일인 모양이에요 (hoặc 휴일인가 봐요).',
      whyWrong: '② thiếu -인; ③④ thiếu -인- (phải là 교수님인가 봐요, 공휴일인가 봐요).',
      studyTip: 'Danh từ luôn thêm 인 trước 모양이다 / 가 보다: 학생인 모양이에요, 휴일인가 봐요.'
    },
    {
      id: 'ex-gp02-11', book: 'grammar', lessonId: 'bai-02', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 4',
      pattern: 'Phân biệt -(으)ㄹ 것 같다 vs -(으)ㄹ지도 모르다',
      stem: 'Chọn câu có sắc thái KHÔNG tự nhiên với phó từ đứng trước:',
      opts: ['확실히 내일 회의가 취소될지도 몰라요.', '혹시 길이 미끄러울지도 모르니 조심해서 걸으세요.', '아마 이번 주말에 친구를 만날 것 같아요.', '그렇게 성실한 사람이 거짓말을 했을 리가 없어요.'], ans: 0,
      whyRight: '확실히 (chắc chắn 100%) mâu thuẫn hoàn toàn với -(으)ㄹ지도 모르다 (biết đâu, không chắc chắn ~35%).',
      whyWrong: '② 혹시 + -(으)ㄹ지도 모르다 (rất khớp); ③ 아마 + -(으)ㄹ 것 같다 (tự nhiên); ④ -(으)ㄹ 리가 없다 (chuẩn).',
      studyTip: 'Cặp phó từ tương thích: 혹시 → -(으)ㄹ지도 모르다 | 틀림없이/분명히 → -(으)ㄹ 텐데 / -을 것이다.'
    },
    {
      id: 'ex-gp02-12', book: 'grammar', lessonId: 'bai-02', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 4',
      pattern: 'Chuyển đổi -나 보다 ↔ -(으)ㄴ/는 모양이다',
      stem: 'Câu nào có nghĩa gần nhất với: "수진 씨가 표정이 어두운 걸 보니 면접 결과가 좋지 않았나 봐요."',
      translation: 'Thấy sắc mặt Sujin trầm buồn, chắc kết quả phỏng vấn không được tốt rồi.',
      opts: ['면접 결과가 좋지 않았던 모양이에요.', '면접 결과가 좋지 않을 테니까요.', '면접 결과가 좋지 않을 리가 없어요.', '면접 결과가 좋지 않기로 했어요.'], ans: 0,
      whyRight: 'Cả -았/었나 봐요 và -(으)ㄴ/았던 모양이에요 đều diễn tả suy đoán quá khứ từ dấu hiệu bên ngoài (vẻ mặt trầm buồn).',
      whyWrong: '② ý chí/lý do; ③ không đời nào (trái nghĩa); ④ quyết định.',
      studyTip: 'Khi gặp câu gạch chân -나 봐요 ở Đọc Câu 3–4, ưu tiên tìm ngay -(으)ㄴ/는 모양이다 hoặc -(으)ㄴ/는 것 같다.'
    },
    {
      id: 'ex-gp02-13', book: 'grammar', lessonId: 'bai-02', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 4',
      pattern: 'Chuyển đổi -(으)ㄹ지도 모르다 ↔ -(으)ㄹ 수도 있다',
      stem: 'Viết lại phần gạch chân sao cho giữ nguyên nghĩa: "연휴 기간이라서 숙소를 구하기 <u>어려울 수도 있어요</u>."',
      translation: 'Vì là kỳ nghỉ lễ nên có thể sẽ khó tìm chỗ ở đấy.',
      opts: ['어려울지도 몰라요', '어려울 리가 없어요', '어려울 테니까요', '어려운가 봐요'], ans: 0,
      whyRight: '-(으)ㄹ 수도 있다 = -(으)ㄹ지도 모르다 (có khả năng xảy ra, không chắc chắn tuyệt đối).',
      whyWrong: '② trái nghĩa; ③ không dùng kết thúc câu trần thuật kiểu này; ④ -ㄴ가 봐요 đòi dấu hiệu mắt thấy hiện tại.',
      studyTip: 'Bộ 3 đồng nghĩa khả năng: -(으)ㄹ지도 모르다 = -(으)ㄹ 수도 있다 = -(으)ㄹ 가능성이 있다.'
    },
    {
      id: 'ex-gp02-14', book: 'grammar', lessonId: 'bai-02', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 4',
      pattern: 'Biến đổi phỏng đoán sang bác bỏ mạnh (-(으)ㄹ 리가 없다)',
      stem: 'Câu nào diễn đạt chính xác ý: "Không đời nào anh ấy lại quên ngày kỷ niệm quan trọng như thế"?',
      translation: 'Không đời nào anh ấy quên một ngày kỷ niệm quan trọng như vậy.',
      opts: ['그가 그렇게 중요한 기념일을 잊었을 리가 없다.', '그가 그렇게 중요한 기념일을 잊었을지도 모른다.', '그가 그렇게 중요한 기념일을 잊었나 보다.', '그가 그렇게 중요한 기념일을 잊었을 텐데.'], ans: 0,
      whyRight: 'Quá khứ + bác bỏ tuyệt đối → -았/었을 리가 없다 (잊었을 리가 없다).',
      whyWrong: '② biết đâu đã quên; ③ có vẻ đã quên; ④ chắc đã quên rồi nhưng...',
      studyTip: 'Chú ý thì quá khứ: -(으)ㄹ 리가 없다 (hiện tại/tương lai) vs -았/었을 리가 없다 (đã không đời nào làm).'
    },
    {
      id: 'ex-gp02-15', book: 'grammar', lessonId: 'bai-02', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 4',
      pattern: 'Gộp hai câu dùng -(으)ㄹ 테니까',
      stem: 'Gộp 2 câu: "내가 발표 자료를 이메일로 보내 줄게요." + "미리 한번 읽어 보세요."',
      translation: 'Tôi sẽ gửi tài liệu thuyết trình qua email cho nên bạn hãy đọc trước một lượt nhé.',
      opts: ['내가 발표 자료를 이메일로 보내 줄 테니까 미리 한번 읽어 보세요.', '내가 발표 자료를 이메일로 보내 준 모양이니까 미리 읽어 보세요.', '내가 발표 자료를 이메일로 보내 줄지도 모르니까 읽어 보세요.', '내가 발표 자료를 이메일로 보내 주나 봐서 읽어 보세요.'], ans: 0,
      whyRight: 'Vế 1 là lời hứa/ý chí của người nói (-ㄹ게요) + vế 2 là lời đề nghị (-(으)세요) → nối chuẩn bằng -(으)ㄹ 테니까.',
      whyWrong: '②③④ sai hoàn toàn chức năng phỏng đoán thay vì ý chí.',
      studyTip: 'Thấy vế 1 có -(으)ㄹ게요 muốn gộp với vế 2 mệnh lệnh → thay -(으)ㄹ게요 bằng -(으)ㄹ 테니까!'
    },
    {
      id: 'ex-gp02-16', book: 'grammar', lessonId: 'bai-02', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 4',
      pattern: 'Chuyển -(으)ㄹ 텐데 cuối câu diễn tả tiếc nuối/lo lắng',
      stem: 'Câu "그때 조금만 더 연습했더라면 상을 받았을 텐데요." mang sắc thái gì?',
      translation: 'Giá lúc đó tập thêm chút nữa thì chắc đã nhận được giải rồi (tiếc quá).',
      opts: ['Hối tiếc về kết quả tốt đã không xảy ra trong quá khứ', 'Khẳng định chắc chắn bản thân đã nhận giải', 'Đề nghị người nghe đi tập ngay lập tức', 'Phủ nhận khả năng đạt giải'], ans: 0,
      whyRight: '-(으)ㄹ 텐데(요) đứng cuối câu sau câu điều kiện giả định quá khứ (-았/었더라면) biểu thị sự tiếc nuối sâu sắc.',
      whyWrong: '② thực tế KHÔNG nhận giải; ③ không phải mệnh lệnh; ④ không phải phủ nhận.',
      studyTip: 'Cặp tiếc nuối kinh điển: -(았/었)다면 ... -(았/었)을 텐데 (Giá như đã... thì hẳn đã...).'
    },
    {
      id: 'ex-gp02-17', book: 'grammar', lessonId: 'bai-02', source: 'practice',
      examRef: 'Luyện mở rộng · Hội thoại', type: 'Hội thoại & Văn viết', level: 'Cấp 3–4',
      pattern: 'Hội thoại mềm mại với -(으)ㄹ 것 같다',
      stem: 'A: 과장님, 이 디자인 시안 어때요?\nB: 전체적으로 깔끔한데 글자 색깔을 조금 더 진하게 바꾸면 더 (          ).',
      translation: 'A: Trưởng phòng ơi, bản thiết kế này thế nào ạ? / B: Tổng thể gọn gàng nhưng nếu đổi màu chữ đậm hơn chút thì có vẻ sẽ đẹp hơn.',
      opts: ['좋을 것 같아요', '좋나 봐요', '좋을 리가 없어요', '좋은 모양이에요'], ans: 0,
      whyRight: 'Trong giao tiếp công sở Hàn Quốc, -(으)ㄹ 것 같아요 được dùng để đưa ra ý kiến/góp ý lịch sự, mềm mại nhất.',
      whyWrong: '②④ -나 봐요 / 모양이다 không dùng khi nêu quan điểm cá nhân; ③ bác bỏ.',
      studyTip: 'Ý kiến cá nhân nhẹ nhàng (theo tôi thì...) → luôn dùng -(으)ㄹ/ㄴ 것 같아요.'
    },
    {
      id: 'ex-gp02-18', book: 'grammar', lessonId: 'bai-02', source: 'practice',
      examRef: 'Luyện mở rộng · Hội thoại', type: 'Hội thoại & Văn viết', level: 'Cấp 4',
      pattern: 'Hội thoại an ủi / lo lắng với -(으)ㄹ 텐데',
      stem: 'A: 오늘 밤 비행기로 출장 가야 해서 지금 짐 싸고 있어요.\nB: 어제도 야근해서 많이 (          ) 건강 조심해서 잘 다녀오세요.',
      translation: 'A: Tối nay tôi phải bay đi công tác nên đang xếp hành lý. / B: Hôm qua tăng ca rồi chắc mệt lắm, nhớ giữ sức khỏe đi đường bình an nhé.',
      opts: ['피곤할 텐데', '피곤할 테니까', '피곤한가 봐서', '피곤할 리가 없는데'], ans: 0,
      whyRight: 'Lo lắng cho đối phương ("chắc mệt lắm") rồi gửi lời chúc/dặn dò → -(으)ㄹ 텐데.',
      whyWrong: '② -테니까 không dùng để thể hiện sự thông cảm kiểu này; ③ sai ngữ pháp; ④ trái nghĩa.',
      studyTip: 'Cụm cửa miệng hay ra Nghe TOPIK II: 힘들 텐데, 바쁠 텐데, 추울 텐데, 배고플 텐데.'
    },
    {
      id: 'ex-gp02-19', book: 'grammar', lessonId: 'bai-02', source: 'practice',
      examRef: 'Luyện mở rộng · Văn viết', type: 'Hội thoại & Văn viết', level: 'Cấp 4–5',
      pattern: 'Nâng cấp phỏng đoán sang Văn viết TOPIK II',
      stem: 'Hoàn thiện câu phân tích xu hướng chuẩn Văn viết: "저출산 현상이 지속된다면 향후 생산 가능 인구가 급격히 (          )."',
      translation: 'Nếu hiện tượng tỷ lệ sinh thấp tiếp diễn thì dân số trong độ tuổi lao động tương lai có khả năng sẽ giảm mạnh.',
      opts: ['감소할 것으로 보인다', '감소하나 봐요', '감소할 테니까요', '감소할 텐데요'], ans: 0,
      whyRight: 'Trong văn viết học thuật (Câu 53–54), thay -(으)ㄹ 것 같다 / -나 봐요 bằng -(으)ㄹ 것으로 보인다 / 예상된다 / 전망된다.',
      whyWrong: '②③④ đều là đuôi khẩu ngữ -아요/어요 không phù hợp văn viết học thuật.',
      studyTip: 'Bảng đổi khẩu ngữ → văn viết phỏng đoán: -(으)ㄹ 것 같다 → -(으)ㄹ 것으로 보인다 / 예상된다.'
    },
    {
      id: 'ex-gp02-20', book: 'grammar', lessonId: 'bai-02', source: 'practice',
      examRef: 'Luyện mở rộng · Văn viết', type: 'Hội thoại & Văn viết', level: 'Cấp 4–5',
      pattern: 'Phỏng đoán khả năng trong văn nghị luận',
      stem: 'Hoàn thiện câu nghị luận Câu 54: "인공지능에 지나치게 의존할 경우 인간의 창의력이 약화(          )."',
      translation: 'Trường hợp phụ thuộc quá mức vào AI, khả năng sáng tạo của con người biết đâu có thể bị suy yếu.',
      opts: ['될지도 모른다', '되나 보다', '될 테니까', '될 리가 없다'], ans: 0,
      whyRight: '-(으)ㄹ지도 모른다 dùng rất tự nhiên ở dạng văn viết (-다) để cảnh báo một rủi ro có thể xảy ra trong tương lai.',
      whyWrong: '② -나 보다 chỉ dùng khi có dấu hiệu mắt thấy hiện tại; ③ -테니까 là khẩu ngữ phân công; ④ phủ nhận rủi ro.',
      studyTip: 'Cảnh báo rủi ro Câu 54: V-(으)ㄹ지도 모른다 / V-(으)ㄹ 우려가 있다 (có lo ngại rằng sẽ...).'
    },

    // =========================================================================
    // BÀI 03: TƯƠNG PHẢN, NHƯỢNG BỘ & CHUYỂN Ý (대조 · 양보) (20 CÂU MỞ RỘNG)
    // =========================================================================
    {
      id: 'ex-gp03-01', book: 'grammar', lessonId: 'bai-03', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 4',
      pattern: '-(으)ㄴ/는데도 (Nhượng bộ sự thật đã xảy ra)',
      stem: '알람을 세 개나 맞춰 (          ) 너무 피곤해서 끝내 일어나지 못했다.',
      translation: 'Đã đặt tận 3 cái báo thức rồi vậy mà vì mệt quá cuối cùng vẫn không dậy nổi.',
      opts: ['놓았는데도', '놓더라도', '놓는 반면에', '놓기는 하지만'], ans: 0,
      whyRight: 'Sự việc đặt 3 báo thức là SỰ THẬT đã xảy ra, nhưng kết quả trái ngược hoàn toàn kỳ vọng → -(으)ㄴ/는데도.',
      whyWrong: '② -더라도 chỉ dùng cho giả định tương lai; ③ đối chiếu 2 đối tượng khác nhau; ④ -기는 하지만 nhẹ hơn, không đi mượt với kết quả bất ngờ quá khứ.',
      studyTip: 'Thấy sự thật đã/đang diễn ra + kết quả ngược đời (끝내 ~지 못했다, 여전히) → khóa ngay -(으)ㄴ/는데도.'
    },
    {
      id: 'ex-gp03-02', book: 'grammar', lessonId: 'bai-03', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 4',
      pattern: '-더라도 (Nhượng bộ giả định tương lai)',
      stem: '초기에 다소 시행착오를 (          ) 장기적으로는 새로운 시스템을 도입하는 편이 유리하다.',
      translation: 'Cho dù giai đoạn đầu có trải qua đôi chút thử và sai đi nữa, xét về dài hạn việc áp dụng hệ thống mới vẫn có lợi hơn.',
      opts: ['겪더라도', '겪었는데도', '겪고도', '겪는 반면에'], ans: 0,
      whyRight: 'Tình huống giả định chưa xảy ra ("cho dù có gặp thử sai") + khẳng định lập trường ở vế 2 → -더라도.',
      whyWrong: '② -는데도 dùng cho sự thật đã xảy ra; ③ -고도 là đã làm xong rồi vẫn...; ④ đối chiếu 2 mặt.',
      studyTip: 'Cặp giả định TOPIK II: 비록 / 아무리 ... -더라도 (Dẫu cho ... đi nữa).'
    },
    {
      id: 'ex-gp03-03', book: 'grammar', lessonId: 'bai-03', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 4',
      pattern: '-(으)ㄴ/는 반면에 (Đối chiếu 2 mặt / 2 nhóm)',
      stem: '온라인 강의는 시간과 장소의 제약이 없는 (          ) 집중력을 유지하기 어렵다는 단점이 있다.',
      translation: 'Khóa học trực tuyến không bị giới hạn thời gian và địa điểm, ngược lại có nhược điểm là khó duy trì sự tập trung.',
      opts: ['반면에', '데도', '더라도', '고도'], ans: 0,
      whyRight: 'Đối chiếu ưu điểm (không giới hạn thời gian/địa điểm) và nhược điểm (khó tập trung) → -(으)ㄴ/는 반면에.',
      whyWrong: '② nhượng bộ kết quả trái kỳ vọng; ③ giả định; ④ hành động xong vẫn không...',
      studyTip: 'Công thức vàng Câu 54 nêu 2 mặt: 장점 -(으)ㄴ/는 반면에, 단점 ~다는 단점이 있다.'
    },
    {
      id: 'ex-gp03-04', book: 'grammar', lessonId: 'bai-03', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 4',
      pattern: '-기는 하지만 (Thừa nhận vế 1 + Lật ý nhẹ)',
      stem: '그 노트북은 무게가 가벼워서 휴대하기 (          ) 화면이 작아서 작업할 때 조금 불편하다.',
      translation: 'Chiếc laptop đó nhẹ dễ mang theo thì có dễ thật, nhưng màn hình nhỏ nên lúc làm việc hơi bất tiện.',
      opts: ['좋기는 하지만', '좋더라도', '좋고도', '좋음에도 불구하고'], ans: 0,
      whyRight: 'Công nhận ưu điểm trước ("dễ mang thì có dễ") rồi nêu hạn chế ở vế 2 → -기는 하지만 (hoặc -기는 한데).',
      whyWrong: '② giả định; ③ -고도 chỉ dùng cho Động từ; ④ quá trang trọng và mang nghĩa bất chấp.',
      studyTip: 'Dùng -기는 하지만 / -기는 한데 khi muốn nói lịch sự: "Đúng là tốt đấy, nhưng mà...".'
    },
    {
      id: 'ex-gp03-05', book: 'grammar', lessonId: 'bai-03', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 4–5',
      pattern: '-고도 (Đã làm xong H1 vậy mà vẫn...)',
      stem: '지갑을 카페에 두고 온 사실을 (          ) 바빠서 가지러 가지 못했다.',
      translation: 'Biết rõ mình bỏ quên ví ở quán cà phê rồi vậy mà vì bận nên vẫn không quay lại lấy được.',
      opts: ['알고도', '알더라도', '아는 반면에', '알기는 하지만'], ans: 0,
      whyRight: 'Cùng chủ ngữ (S1 = S2 = tôi) + động từ 알다 đã xảy ra nhưng kết quả vế 2 trái ngược → -고도.',
      whyWrong: '② giả định; ③ đối chiếu 2 chủ thể; ④ không diễn tả sự trái ngược mạnh của hành động đã biết.',
      studyTip: 'Luật -고도: ① Chỉ gắn sau Động từ ② Bắt buộc S1 = S2 ③ Vế 1 xảy ra trước vế 2.'
    },
    {
      id: 'ex-gp03-06', book: 'grammar', lessonId: 'bai-03', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 5',
      pattern: 'N + 에도 불구하고 (Bất chấp — Văn viết)',
      stem: '잇따른 원자재 가격 상승(          ) 해당 기업은 제품 가격을 동결하기로 결정했다.',
      translation: 'Bất chấp giá nguyên vật liệu liên tục tăng, doanh nghiệp đó vẫn quyết định giữ nguyên giá sản phẩm.',
      opts: ['에도 불구하고', '더라도', '는 반면에', '고도'], ans: 0,
      whyRight: 'Đứng ngay sau cụm danh từ "원자재 가격 상승" trong văn báo chí → N + 에도 불구하고 (bất chấp).',
      whyWrong: '②③④ không gắn trực tiếp sau Danh từ mà phải có 이다 hoặc động từ.',
      studyTip: 'Động/Tính từ dùng -(으)ㅁ에도 불구하고; Danh từ gắn thẳng N + 에도 불구하고 (어려움에도 불구하고, 노력에도 불구하고).'
    },
    {
      id: 'ex-gp03-07', book: 'grammar', lessonId: 'bai-03', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 4',
      pattern: 'Bẫy -더라도 với sự thật đã xảy ra hôm qua',
      stem: 'Chọn câu SAI ngữ pháp tiếng Hàn:',
      opts: ['어제 약을 먹었더라도 아직 열이 안 내렸어요.', '내일 눈이 많이 오더라도 약속 장소에 꼭 나갈게요.', '아무리 바쁘더라도 가족과 식사할 시간은 내야 해요.', '어제 약을 먹었는데도 아직 열이 안 내렸어요.'], ans: 0,
      whyRight: 'Hành động đã thực sự xảy ra hôm qua ("어제 약을 먹었다") KHÔNG dùng -더라도 (giả định) mà phải dùng -(으)ㄴ/는데도 như câu ④.',
      whyWrong: '② giả định ngày mai (đúng); ③ đi với 아무리 (đúng); ④ sự thật dùng -는데도 (đúng).',
      studyTip: 'Quy tắc vàng: Sự thật đã/đang xảy ra → -(으)ㄴ/는데도 | Giả định chưa chắc xảy ra → -더라도.'
    },
    {
      id: 'ex-gp03-08', book: 'grammar', lessonId: 'bai-03', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 4',
      pattern: 'Bẫy dùng Tính từ hoặc Khác chủ ngữ với -고도',
      stem: 'Chọn câu ĐÚNG ngữ pháp khi dùng -고도:',
      opts: ['그는 실수를 저지르고도 사과 한마디 하지 않았다.', '어제 날씨가 춥고도 반팔을 입었어요.', '비가 많이 오고도 경기가 예정대로 진행되었다.', '가격이 비싸고도 손님이 줄을 서서 먹는다.'], ans: 0,
      whyRight: '저지르다 là Động từ và cùng chủ ngữ (그는 phạm lỗi → 그는 không xin lỗi) → dùng -고도 chuẩn 100%.',
      whyWrong: '② 춥다 là Tính từ (cấm -고도); ③ khác chủ ngữ (비 ≠ 경기); ④ 비싸다 là Tính từ (phải dùng 비싼데도).',
      studyTip: 'Đừng bao giờ gắn -고도 sau Tính từ! Gặp Tính từ hãy dùng -(으)ㄴ데도.'
    },
    {
      id: 'ex-gp03-09', book: 'grammar', lessonId: 'bai-03', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 4',
      pattern: 'Bẫy chia định ngữ trước 반면에',
      stem: 'Chọn câu chia ĐÚNG hình thái của -(으)ㄴ/는 반면에:',
      opts: ['형은 성격이 활발한 반면에 동생은 조용한 편이다.', '형은 성격이 활발하는 반면에 동생은 조용한 편이다.', '작년에는 매출이 증가하는 반면에 올해는 줄었다.', '서울은 집값이 비싸는 반면에 지방은 저렴하다.'], ans: 0,
      whyRight: '활발하다 là tính từ hiện tại → chia -(으)ㄴ 반면에 = 활발한 반면에.',
      whyWrong: '②④ tính từ không gắn -는 (phải là 활발한, 비싼); ③ 작년에는 (quá khứ) phải là 증가한 반면에.',
      studyTip: 'Kiểm tra hình thái 반면에: Tính từ hiện tại -(으)ㄴ | Động từ hiện tại -는 | Động từ quá khứ -(으)ㄴ.'
    },
    {
      id: 'ex-gp03-10', book: 'grammar', lessonId: 'bai-03', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 4–5',
      pattern: 'Bẫy Danh từ + -(으)ㅁ에도 불구하고',
      stem: 'Chọn câu ĐÚNG cấu trúc -(으)ㅁ에도 불구하고:',
      opts: ['체력이 부족함에도 불구하고 끝까지 마라톤을 완주했다.', '체력이 부족에도 불구하고 끝까지 마라톤을 완주했다.', '체력이 부족하는에도 불구하고 끝까지 완주했다.', '체력이 부족하더라도 불구하고 끝까지 완주했다.'], ans: 0,
      whyRight: '부족하다 là tính từ → danh từ hóa bằng -(으)ㅁ → 부족함에도 불구하고.',
      whyWrong: '② 부족하다 chưa danh từ hóa; ③④ sai hoàn toàn hình thái.',
      studyTip: 'Động/Tính từ gắn -ㅁ/음에도 불구하고 (바쁨에도, 노력했음에도); Danh từ gắn thẳng 에도 불구하고 (반대에도).'
    },
    {
      id: 'ex-gp03-11', book: 'grammar', lessonId: 'bai-03', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 4',
      pattern: 'Phân biệt -는데 (Mở nền) vs -는데도 (Mặc dù)',
      stem: 'Chọn câu dùng SAI sắc thái giữa -는데 và -는데도:',
      opts: ['지금 잠깐 시간 있으신데도 질문 하나 드려도 될까요?', '열심히 설명해 주었는데도 이해가 잘 안 된다.', '어제 백화점에 갔는데 사람이 정말 많았어요.', '이 식당은 값이 싼데도 재료가 아주 신선해요.'], ans: 0,
      whyRight: 'Khi mở nền lịch sự ("Anh có rảnh chút không, cho tôi hỏi một câu được không?") phải dùng -는데 (있으신데), KHÔNG dùng -는데도 ("mặc dù anh rảnh nhưng vẫn...").',
      whyWrong: '②③④ dùng đúng sắc thái.',
      studyTip: '-는데 = mở nền / bối cảnh nhẹ nhàng | -는데도 = nhấn mạnh bất ngờ "vậy mà vẫn".'
    },
    {
      id: 'ex-gp03-12', book: 'grammar', lessonId: 'bai-03', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 4–5',
      pattern: 'Nâng cấp -(으)ㄴ/는데도 → -(으)ㅁ에도 불구하고',
      stem: 'Chuyển câu sau sang văn viết trang trọng nhất giữ nguyên nghĩa: "규제를 강화했는데도 불법 주차가 줄지 않고 있다."',
      translation: 'Bất chấp việc đã siết chặt quy định, tình trạng đỗ xe trái phép vẫn không giảm.',
      opts: ['규제를 강화했음에도 불구하고 불법 주차가 줄지 않고 있다.', '규제를 강화하더라도 불법 주차가 줄지 않고 있다.', '규제를 강화하는 반면에 불법 주차가 줄지 않고 있다.', '규제를 강화하기는 하지만 불법 주차가 줄지 않는다.'], ans: 0,
      whyRight: '-았/었는데도 nâng cấp chuẩn văn viết học thuật thành -았/었음에도 불구하고.',
      whyWrong: '② sai vì đổi sang giả định; ③ đổi thành đối chiếu 2 mặt; ④ sắc thái yếu hơn nhiều.',
      studyTip: 'Công thức nâng cấp Câu 54: -(으)ㄴ/는데도 → -(으)ㅁ에도 불구하고!'
    },
    {
      id: 'ex-gp03-13', book: 'grammar', lessonId: 'bai-03', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 4',
      pattern: 'Chuyển đổi -아/어도 ↔ -더라도',
      stem: 'Câu nào đồng nghĩa sát nhất với: "아무리 사소한 약속이라도 반드시 지켜야 신뢰를 얻을 수 있다."',
      translation: 'Cho dù là lời hứa nhỏ nhặt đến mấy cũng nhất định phải giữ thì mới có được sự tin tưởng.',
      opts: ['아무리 사소한 약속이더라도 반드시 지켜야 신뢰를 얻을 수 있다.', '아무리 사소한 약속인데도 반드시 지켜야 신뢰를 얻을 수 있다.', '사소한 약속인 반면에 반드시 지켜야 신뢰를 얻을 수 있다.', '사소한 약속이고도 반드시 지켜야 신뢰를 얻을 수 있다.'], ans: 0,
      whyRight: 'Với Danh từ: -(이)라도 ≈ -(이)더라도 (cho dù là...).',
      whyWrong: '② không đi với 아무리; ③④ sai nghĩa và ngữ pháp.',
      studyTip: 'Danh từ + (이)더라도 (학생이더라도, 작은 실수더라도) nhấn mạnh giả định mạnh hơn -(이)라도.'
    },
    {
      id: 'ex-gp03-14', book: 'grammar', lessonId: 'bai-03', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 4',
      pattern: 'Gộp 2 câu đối lập dùng -(으)ㄴ/는 반면에',
      stem: 'Gộp 2 câu sau cho bài viết biểu đồ Câu 53: "2015년에는 독서 인구가 65%였다." + "2025년에는 48%로 감소했다."',
      translation: 'Trong khi năm 2015 dân số đọc sách là 65% thì năm 2025 đã giảm xuống 48%.',
      opts: ['2015년에는 독서 인구가 65%였던 반면에 2025년에는 48%로 감소했다.', '2015년에는 독서 인구가 65%였더라도 2025년에는 48%로 감소했다.', '2015년에는 독서 인구가 65%였고도 2025년에는 48%로 감소했다.', '2015년에는 독서 인구가 65%였기 때문에 2025년에는 48%로 감소했다.'], ans: 0,
      whyRight: 'So sánh 2 mốc thời gian trái ngược (65% vs 48%) → -였던 반면에.',
      whyWrong: '② giả định sai; ③ sai ngữ pháp; ④ quan hệ nhân quả sai logic.',
      studyTip: 'Trong Câu 53, cặp "A는 증가한 반면에 B는 감소했다" là khung so sánh ăn điểm chắc chắn.'
    },
    {
      id: 'ex-gp03-15', book: 'grammar', lessonId: 'bai-03', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 4',
      pattern: 'Rút gọn -기는 하지만 → -긴 하지만 / -기는 한데',
      stem: 'Câu "이 방법이 효과적이기는 하지만 비용이 너무 많이 든다." có ý nghĩa trọng tâm nằm ở vế nào?',
      translation: 'Phương pháp này hiệu quả thì có hiệu quả thật nhưng tốn quá nhiều chi phí.',
      opts: ['Nhấn mạnh trở ngại ở vế 2 (chi phí quá cao)', 'Khẳng định nên áp dụng ngay vì rất hiệu quả', 'Phủ nhận hoàn toàn tính hiệu quả của phương pháp', 'Giả định chi phí trong tương lai sẽ giảm'], ans: 0,
      whyRight: 'Trong cấu trúc nhượng bộ A-기는 하지만 B, vế A chỉ là bước đệm thừa nhận, trọng tâm lập luận của người nói luôn nằm ở vế B!',
      whyWrong: '②③④ hiểu ngược trọng tâm lập luận của câu.',
      studyTip: 'Mẹo Đọc hiểu TOPIK II: Thấy -기는 하지만 / -지만 / -(으)ㄴ/는데도 → ý chính tác giả nằm ở VẾ SAU.'
    },
    {
      id: 'ex-gp03-16', book: 'grammar', lessonId: 'bai-03', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 4',
      pattern: 'Chuyển đổi -고도 ↔ -았/었는데도',
      stem: 'Viết lại câu sau dùng -고도: "분명히 경고를 들었는데도 무시하고 계속 진행했다."',
      translation: 'Rõ ràng đã nghe cảnh báo rồi vậy mà vẫn phớt lờ tiếp tục tiến hành.',
      opts: ['분명히 경고를 듣고도 무시하고 계속 진행했다.', '분명히 경고를 듣더라도 무시하고 계속 진행했다.', '분명히 경고를 듣는 반면에 무시하고 계속 진행했다.', '분명히 경고를 듣기는 하지만 무시하고 진행했다.'], ans: 0,
      whyRight: 'Cùng chủ ngữ + động từ 듣다 đã hoàn thành → đổi -었/았는데도 thành -고도 (듣고도) rất gọn và sắc nét.',
      whyWrong: '② giả định; ③ đối chiếu; ④ sai thì và yếu sắc thái.',
      studyTip: 'Không chia thì quá khứ 았/었 trước -고도! Phải viết 듣고도 (không viết 들었고도).'
    },
    {
      id: 'ex-gp03-17', book: 'grammar', lessonId: 'bai-03', source: 'practice',
      examRef: 'Luyện mở rộng · Hội thoại', type: 'Hội thoại & Văn viết', level: 'Cấp 4',
      pattern: 'Hội thoại ứng dụng -기는 하지만',
      stem: 'A: 새로 산 운동화 어때요? 디자인이 정말 멋지네요!\nB: 디자인이 (          ) 발볼이 좀 좁아서 오래 걸으면 발이 아파요.',
      translation: 'A: Đôi giày thể thao mới mua thế nào? Thiết kế đẹp quá! / B: Thiết kế đẹp thì có đẹp nhưng mũi giày hơi hẹp nên đi lâu bị đau chân.',
      opts: ['예쁘기는 하지만', '예쁘더라도', '예쁘고도', '예쁨에도 불구하고'], ans: 0,
      whyRight: 'Lặp lại lời khen của A (thừa nhận nhẹ) rồi nêu điểm chưa ưng ở vế 2 → -기는 하지만.',
      whyWrong: '② giả định; ③ tính từ cấm -고도; ④ quá cứng nhắc cho hội thoại đời thường.',
      studyTip: 'Trong hội thoại, thường lặp lại đúng tính từ/động từ đối phương vừa nói + -기는 한데 / -기는 하지만.'
    },
    {
      id: 'ex-gp03-18', book: 'grammar', lessonId: 'bai-03', source: 'practice',
      examRef: 'Luyện mở rộng · Hội thoại', type: 'Hội thoại & Văn viết', level: 'Cấp 4',
      pattern: 'Hội thoại ứng dụng -(으)ㄴ/는데도',
      stem: 'A: 지훈 씨, 오늘 휴가라고 하지 않았어요? 왜 출근했어요?\nB: 급한 업무가 생겨서요. 팀장님이 쉬라고 (          ) 마음이 편치 않아서 나왔어요.',
      translation: 'A: Jihun, hôm nay chẳng phải anh nghỉ phép sao? Sao lại đi làm? / B: Có việc gấp ạ. Trưởng nhóm bảo cứ nghỉ đi vậy mà lòng không yên nên tôi vẫn lên công ty.',
      opts: ['하셨는데도', '하시더라도', '하시는 반면에', '하시고도'], ans: 0,
      whyRight: 'Khác chủ ngữ (팀장님 ≠ tôi) + sự thật đã xảy ra (trưởng nhóm đã bảo nghỉ) → bắt buộc dùng -(으)ㄴ/는데도.',
      whyWrong: '② giả định sai thì; ③ đối chiếu; ④ khác chủ ngữ cấm dùng -고도.',
      studyTip: 'Khi S1 ≠ S2 mà muốn nói "mặc dù... vậy mà..." → dùng -(으)ㄴ/는데도, KHÔNG dùng -고도.'
    },
    {
      id: 'ex-gp03-19', book: 'grammar', lessonId: 'bai-03', source: 'practice',
      examRef: 'Luyện mở rộng · Văn viết', type: 'Hội thoại & Văn viết', level: 'Cấp 5',
      pattern: 'Văn viết Câu 54: -(으)ㅁ에도 불구하고',
      stem: 'Hoàn thiện câu mở đoạn thân bài Câu 54: "건강에 대한 관심이 높아졌(          ) 여전히 불규칙한 식습관을 유지하는 현대인이 많다."',
      translation: 'Bất chấp sự quan tâm về sức khỏe đã tăng cao, vẫn còn nhiều người hiện đại duy trì thói quen ăn uống thất thường.',
      opts: ['음에도 불구하고', '더라도', '는 반면에', '고도'], ans: 0,
      whyRight: 'Mệnh đề 1 là thực trạng đã tăng cao (높아졌다) tương phản mạnh với vế 2 ("여전히 vẫn còn nhiều...") → -았/었음에도 불구하고.',
      whyWrong: '② giả định không khớp thực trạng đã xảy ra; ③ không phải so sánh 2 nhóm song song; ④ sai ngữ pháp.',
      studyTip: 'Gặp phó từ "여전히" (vẫn như cũ) ở vế 2 là dấu hiệu cực mạnh của -(으)ㅁ에도 불구하고 / -(으)ㄴ/는데도.'
    },
    {
      id: 'ex-gp03-20', book: 'grammar', lessonId: 'bai-03', source: 'practice',
      examRef: 'Luyện mở rộng · Văn viết', type: 'Hội thoại & Văn viết', level: 'Cấp 4–5',
      pattern: 'Văn viết Câu 54: Kết hợp -더라도 nêu giải pháp',
      stem: 'Hoàn thiện câu kết luận Câu 54: "당장 눈에 띄는 성과가 (          ) 꾸준한 교육과 캠페인을 이어 나가야 할 것이다."',
      translation: 'Cho dù trước mắt chưa xuất hiện thành quả rõ rệt đi nữa, vẫn cần tiếp tục duy trì giáo dục và các chiến dịch đều đặn.',
      opts: ['나타나지 않더라도', '나타나지 않았는데도', '나타나지 않는 반면에', '나타나지 않고도'], ans: 0,
      whyRight: 'Nhượng bộ giả định hướng tới tương lai + lời kêu gọi hành động (-아야/어야 할 것이다) → -더라도.',
      whyWrong: '② sự thật quá khứ không khớp "당장" (trước mắt/tương lai); ③④ lệch logic.',
      studyTip: 'Mẫu câu nghị luận điểm cao: 당장은 비용이 들더라도 / 시간이 걸리더라도 ~해야 한다.'
    },
  ]);
})();

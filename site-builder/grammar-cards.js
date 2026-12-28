/**
 * Interactive Grammar Practice Studio for all 12 Intermediate Korean Grammar Lessons (bai-01..bai-12).
 * Features:
 *  1. 3D Formula Flip Cards (Công thức + Ràng buộc + Phát âm Hàn ko-KR + Đánh dấu Đã thuộc)
 *  2. Instant TOPIK II Multiple-Choice Drills with detailed explanations
 *  3. 30-Second Visual Cheat Wall (Pastel summary cards for rapid pre-exam review)
 * Zero external dependencies — persists mastery in localStorage.
 */
(function () {
  const STORAGE_KNOWN_GR = 'topik_known_grammar_cards_v1';

  const GRAMMAR_DECKS = {
    'bai-01': {
      cards: [
        { id: 'g01-1', tag: 'BẤT QUY TẮC ㅂ', pattern: 'ㅂ → 우 / 오', meaning: 'Bỏ ㅂ đổi thành 우 (riêng 돕다/곱다 → 오 khi gặp 아/어)', rule: 'Chỉ biến đổi khi gặp nguyên âm. Ngoại lệ giữ nguyên: 입다, 잡다, 좁다!', exKr: '날씨가 추울 것 같아서 따뜻한 옷을 입었어요.', exVi: 'Hình như trời sẽ lạnh nên tôi mặc áo ấm.', tone: 'sage' },
        { id: 'g01-2', tag: 'BẤT QUY TẮC ㄷ', pattern: 'ㄷ → ㄹ', meaning: 'Gặp nguyên âm đổi ㄷ thành ㄹ (듣다→들어요, 걷다→걸어요)', rule: 'Ngoại lệ giữ nguyên: 닫다 (đóng), 받다 (nhận), 믿다 (tin), 얻다!', exKr: '음악을 들으면 기분이 좋아져요.', exVi: 'Hễ nghe nhạc là tâm trạng tốt lên.', tone: 'sky' },
        { id: 'g01-3', tag: 'BẤT QUY TẮC ㅅ', pattern: 'ㅅ → ∅ (không gộp)', meaning: 'Mất ㅅ trước nguyên âm nhưng KHÔNG gộp nguyên âm (낫다→나아요)', rule: 'Ngoại lệ giữ nguyên: 웃다 (cười), 씻다 (rửa), 벗다 (cởi)!', exKr: '약을 먹었더니 감기가 금방 나았어요.', exVi: 'Uống thuốc xong bệnh cảm khỏi ngay.', tone: 'honey' },
        { id: 'g01-4', tag: 'BẤT QUY TẮC 르', pattern: '르 → ㄹ + 라/러', meaning: 'Xóa ㅡ và nhân đôi ㄹ sang âm tiết trước (모르다→몰라요)', rule: 'Bẫy duy nhất: 따르다 → 따라요 (theo nhóm ㅡ, KHÔNG phải 딸라요!).', exKr: '한국어 문법이 생각보다 달라요.', exVi: 'Ngữ pháp tiếng Hàn khác hơn tôi nghĩ.', tone: 'peach' },
        { id: 'g01-5', tag: 'LƯỢC BỎ ㄹ', pattern: 'ㄹ + ㄴ/ㅂ/ㅅ → mất ㄹ', meaning: 'Mất ㄹ khi gặp ㄴ, ㅂ, ㅅ (살다→사는, 삽니다, 사세요)', rule: 'Khi gặp -(으)면 / -(으)ㄹ thì bỏ 으: 살면, 만들 것 같다.', exKr: '어머니가 만드는 음식은 다 맛있어요.', exVi: 'Món mẹ nấu món nào cũng ngon.', tone: 'lav' },
        { id: 'g01-6', tag: 'ĐỊNH NGỮ THÌ', pattern: 'V: -(으)ㄴ / -는 / -(으)ㄹ', meaning: 'Quá khứ -(으)ㄴ · Hiện tại -는 · Tương lai -(으)ㄹ', rule: 'Bẫy: 있다/없다 (재미있다, 맛있다) ở hiện tại chia -는 (재미있는)!', exKr: '어제 본 영화가 정말 재미있는 작품이에요.', exVi: 'Bộ phim xem hôm qua thật sự là tác phẩm hay.', tone: 'sage' },
      ],
      drills: [
        { q: '요즘 날씨가 많이 (__________) 것 같아요. (춥다)', opts: ['춥을', '추울', '추운', '춥는'], ans: 1, exp: '춥다 là bất quy tắc ㅂ → gặp -(으)ㄹ đổi ㅂ thành 우 → 추울 것 같아요.' },
        { q: '친구를 (__________) 일이 정말 보람차요. (돕다 + -는 / hoặc chia -아/어요: "친구를 _____")', opts: ['도워요', '도와요', '돕아요', '도오요'], ans: 1, exp: '돕다 là 1 trong 2 từ đặc biệt của ㅂ 불규칙: khi gặp -아/어 đổi thành 오 → 도와요! (Nhưng gặp -(으)면 vẫn là 도우면).' },
        { q: '한국 친구가 (__________) 음식을 먹어 봤어요. (만들다 - hiện tại)', opts: ['만들는', '만드는', '만든는', '만드은'], ans: 1, exp: 'ㄹ 탈락: gặp phụ âm ㄴ trong -는 thì ㄹ biến mất → 만드는.' },
        { q: '선생님의 말씀을 잘 (__________) 공부했어요. (따르다 + -아/어)', opts: ['딸라서', '따라서', '따르어서', '딸러서'], ans: 1, exp: '따르다 là ngoại lệ chia theo ㅡ 탈락 (không nhân đôi ㄹ) → 따라서.' },
      ],
    },

    'bai-02': {
      cards: [
        { id: 'g02-1', tag: 'PHỎNG ĐOÁN ~60%', pattern: '-(으)ㄹ 것 같다', meaning: 'Hình như, có vẻ sẽ (phỏng đoán mềm mại nhất)', rule: 'Dùng được cho CẢ ngôi 1 ("Tôi") để nói giảm nói tránh.', exKr: '내일은 눈이 많이 올 것 같아요.', exVi: 'Hình như ngày mai tuyết sẽ rơi nhiều.', tone: 'sky' },
        { id: 'g02-2', tag: 'CÓ DẤU HIỆU ~75%', pattern: '-나 보다 / -(으)ㄴ가 보다', meaning: 'Có vẻ như / Chắc là (nhìn/nghe dấu hiệu khách quan)', rule: 'CẤM dùng cho ngôi 1! V & quá khứ dùng -나 보다; A hiện tại dùng -(으)ㄴ가 보다.', exKr: '불이 꺼진 걸 보니 집에 아무도 없나 봐요.', exVi: 'Thấy tắt đèn chắc không có ai ở nhà.', tone: 'honey' },
        { id: 'g02-3', tag: 'VĂN VIẾT ~78%', pattern: '-(으)ㄴ/는/ㄹ 모양이다', meaning: 'Trông có vẻ như (dựa vào dấu hiệu bên ngoài)', rule: 'CẤM dùng ngôi 1; trang trọng hơn -나 보다 và dùng được cho tương lai -(으)ㄹ.', exKr: '줄이 긴 걸 보니 맛집인 모양이에요.', exVi: 'Thấy xếp hàng dài chắc là quán ngon.', tone: 'lav' },
        { id: 'g02-4', tag: 'CHẮC + LO LẮNG ~90%', pattern: '-(으)ㄹ 텐데', meaning: 'Chắc hẳn là... nên/nhưng... (làm nền gợi ý vế 2)', rule: 'Cực hay ra Nghe TOPIK II: vế 1 phỏng đoán chắc, vế 2 lo lắng/khuyên nhủ.', exKr: '많이 피곤할 텐데 얼른 들어가서 쉬세요.', exVi: 'Chắc bạn mệt lắm rồi, mau vào nghỉ đi.', tone: 'sage' },
        { id: 'g02-5', tag: 'Ý CHÍ / PHÂN CÔNG', pattern: '-(으)ㄹ 테니까', meaning: 'Vì tôi sẽ làm... nên bạn hãy... / Vì chắc sẽ...', rule: 'Vế 2 BẮT BUỘC là mệnh lệnh -(으)세요, thỉnh dụ -(으)ㅂ시다 hoặc khuyên nhủ.', exKr: '제가 자료를 준비할 테니까 발표를 맡아 주세요.', exVi: 'Để tôi chuẩn bị tài liệu cho nên bạn phụ trách thuyết trình nhé.', tone: 'peach' },
        { id: 'g02-6', tag: 'KHẢ NĂNG THẤP ~35%', pattern: '-(으)ㄹ지도 모르다', meaning: 'Biết đâu, có thể sẽ (không chắc chắn)', rule: 'Thường đi cặp với phó từ 혹시, 아마.', exKr: '차가 막혀서 회의에 늦을지도 몰라요.', exVi: 'Có thể sẽ trễ họp vì kẹt xe đấy.', tone: 'sky' },
      ],
      drills: [
        { q: '사람들이 우산을 쓰고 걸어가는 걸 보니 밖에 비가 (__________).', opts: ['오나 봐요', '온가 봐요', '오는가 봐요', '올 테니까요'], ans: 0, exp: '오다 là động từ hiện tại → đi với -나 보다 (오나 봐요) để đoán dựa trên dấu hiệu thấy mọi người che ô.' },
        { q: '제가 청소할 (__________) 민수 씨는 잠깐 쉬고 계세요.', opts: ['나 보다', '모양이다', '테니까', '지도 몰라요'], ans: 2, exp: 'Ngôi 1 thể hiện ý chí làm vế 1 + vế 2 là lời đề nghị -(으)세요 → dùng -(으)ㄹ 테니까.' },
        { q: '어제 밤을 새워서 오늘 많이 (__________) 좀 자고 오세요.', opts: ['피곤할 텐데', '피곤하나 봐요', '피곤할지도 몰라요', '피곤한 모양이에요'], ans: 0, exp: 'Phỏng đoán khá chắc tình trạng của người nghe + đưa lời khuyên ở vế 2 → -(으)ㄹ 텐데.' },
        { q: 'Câu nào SAI ngữ pháp?', opts: ['내가 감기에 걸린 것 같아요.', '내가 감기에 걸렸나 봐요.', '민수가 감기에 걸렸나 봐요.', '비가 올지도 몰라요.'], ans: 1, exp: '-나 보다 không dùng để đoán trạng thái/hành động chủ quan của chính ngôi 1 (내가).' },
      ],
    },

    'bai-03': {
      cards: [
        { id: 'g03-1', tag: 'NHƯỢNG BỘ THỰC TẾ', pattern: '-(으)ㄴ/는데도', meaning: 'Mặc dù (sự thật đã/đang xảy ra)... vậy mà...', rule: 'Vế 1 PHẢI là sự thật; kết quả vế 2 trái ngược kỳ vọng.', exKr: '약을 먹었는데도 열이 안 내려요.', exVi: 'Đã uống thuốc rồi vậy mà vẫn không hạ sốt.', tone: 'sage' },
        { id: 'g03-2', tag: 'NHƯỢNG BỘ GIẢ ĐỊNH', pattern: '-더라도', meaning: 'Cho dù có... đi nữa (giả thiết tương lai)', rule: 'Thường đi cặp với 아무리 (dù đến mấy). Không dùng kể sự thật hôm qua.', exKr: '아무리 바쁘더라도 아침은 꼭 챙겨 드세요.', exVi: 'Dù bận đến mấy cũng nhớ ăn sáng đầy đủ.', tone: 'peach' },
        { id: 'g03-3', tag: 'ĐỐI CHIẾU CÂU 53–54', pattern: '-(으)ㄴ/는 반면에', meaning: 'Ngược lại, trong khi đó (so sánh 2 mặt)', rule: 'Dùng cực hay để đối chiếu ưu – nhược điểm hoặc 2 nhóm số liệu.', exKr: '대중교통은 저렴한 반면에 출퇴근 시간에는 복잡하다.', exVi: 'Giao thông công cộng rẻ, ngược lại giờ cao điểm rất đông.', tone: 'sky' },
        { id: 'g03-4', tag: 'THỪA NHẬN + LẬT Ý', pattern: '-기는 하지만', meaning: 'Tuy đúng là có... nhưng...', rule: 'Công nhận vế 1 trước rồi nêu mặt hạn chế ở vế 2.', exKr: '이 옷이 예쁘기는 하지만 가격이 너무 비싸요.', exVi: 'Áo này đẹp thì có đẹp nhưng giá đắt quá.', tone: 'honey' },
        { id: 'g03-5', tag: 'VĂN VIẾT HỌC THUẬT', pattern: '-(으)ㅁ에도 불구하고', meaning: 'Bất chấp... (dạng trang trọng Câu 54)', rule: 'Danh từ gắn trực tiếp: 경기 침체에도 불구하고.', exKr: '어려운 환경에도 불구하고 끝내 성공하였다.', exVi: 'Bất chấp hoàn cảnh khó khăn, cuối cùng đã thành công.', tone: 'lav' },
        { id: 'g03-6', tag: 'HÀNH ĐỘNG NGƯỢC', pattern: '-고도', meaning: 'Đã làm... vậy mà vẫn...', rule: 'Chỉ dùng với Động từ & cùng chủ ngữ (S1 = S2).', exKr: '그 사실을 알고도 아무 말도 하지 않았다.', exVi: 'Biết rõ sự thật đó vậy mà vẫn không nói lời nào.', tone: 'peach' },
      ],
      drills: [
        { q: '아무리 힘들(__________) 끝까지 포기하지 않겠습니다.', opts: ['는데도', '더라도', '는 반면에', '고도'], ans: 1, exp: 'Có phó từ nhận diện vàng 아무리 + giả định tương lai → chắc chắn chọn -더라도.' },
        { q: '20대는 온라인 쇼핑 비율이 높은 (__________) 60대는 오프라인을 선호한다.', opts: ['더라도', '반면에', '고도', '탓에'], ans: 1, exp: 'Đối chiếu 2 nhóm số liệu trái ngược nhau (20대 vs 60대) → -(으)ㄴ/는 반면에.' },
        { q: '열심히 연습했(__________) 대회에서 좋은 성적을 거두지 못했다.', opts: ['더라도', '는 반면에', '는데도', '기 위해서'], ans: 2, exp: 'Vế 1 là sự thật đã xảy ra (đã luyện chăm) nhưng kết quả ngược kỳ vọng → -(으)ㄴ/는데도.' },
      ],
    },

    'bai-04': {
      cards: [
        { id: 'g04-1', tag: 'NGUYÊN NHÂN (-) CHỦ Ý', pattern: '-느라고', meaning: 'Mải làm việc A nên lỡ/không làm được B', rule: '3 LUẬT VÀNG: Chỉ Động từ · S1 = S2 · CẤM chia quá khứ 았/었 trước nó!', exKr: '보고서를 쓰느라고 밤을 새웠어요.', exVi: 'Mải viết báo cáo nên tôi thức trắng đêm.', tone: 'peach' },
        { id: 'g04-2', tag: 'NGUYÊN NHÂN (-) BẤT NGỜ', pattern: '-는 바람에', meaning: 'Vì bỗng dưng / bất ngờ... nên (hậu quả xấu)', rule: 'Chỉ Động từ · Khác chủ ngữ OK · Vế 2 thường chia QUÁ KHỨ.', exKr: '갑자기 정전이 되는 바람에 저장을 못 했어요.', exVi: 'Tự dưng mất điện nên không kịp lưu file.', tone: 'honey' },
        { id: 'g04-3', tag: 'ĐỔ LỖI / VĂN VIẾT (-)', pattern: '-(으)ㄴ/는 탓에', meaning: 'Tại vì / Đổ lỗi cho nguyên nhân tiêu cực', rule: 'Dùng được cả Danh từ (날씨 탓에), Tính từ (게으른 탓에), Động từ.', exKr: '경기가 침체된 탓에 소비가 줄었다.', exVi: 'Tại kinh tế suy thoái nên tiêu dùng giảm.', tone: 'lav' },
        { id: 'g04-4', tag: 'NGUYÊN NHÂN TÍCH CỰC (+)', pattern: '-(으)ㄴ/는 덕분에', meaning: 'Nhờ có... (kết quả tốt đẹp, biết ơn)', rule: 'CHỈ dùng cho kết quả tích cực; gắn được N / V / A.', exKr: '매일 복습한 덕분에 TOPIK 4급에 합격했어요.', exVi: 'Nhờ ôn mỗi ngày nên tôi đậu TOPIK 4.', tone: 'sage' },
        { id: 'g04-5', tag: 'HỘI THOẠI S1≠TÔI', pattern: '-길래', meaning: 'Thấy... nên tôi mới làm...', rule: 'Vế 1 CẤM ngôi 1 (내가); vế 2 là hành động của ngôi 1 (tôi).', exKr: '과일이 싱싱하길래 한 상자 샀어요.', exVi: 'Thấy hoa quả tươi nên tôi mua 1 thùng.', tone: 'sky' },
        { id: 'g04-6', tag: 'VĂN VIẾT TRANG TRỌNG', pattern: '-(으)므로 / -(으)로 인해', meaning: 'Bởi vì / Do... (chuẩn Câu 53–54 & thông báo)', rule: '-(으)로 인해 chỉ gắn sau Danh từ; -(으)므로 cấm câu hỏi/mệnh lệnh trực tiếp.', exKr: '스마트폰 보급으로 인해 생활이 편리해졌다.', exVi: 'Do phổ cập smartphone nên cuộc sống tiện lợi hơn.', tone: 'sage' },
      ],
      drills: [
        { q: '갑자기 폭설이 내리(__________) 비행기가 결항되었다.', opts: ['느라고', '는 바람에', '는 덕분에', '길래'], ans: 1, exp: 'Tuyết rơi bất ngờ (S1 = tuyết ≠ S2 = chuyến bay) gây hậu quả xấu ở quá khứ → -는 바람에.' },
        { q: '밀린 업무를 처리하(__________) 점심을 거르고 말았다.', opts: ['는 바람에', '느라고', '덕분에', '므로'], ans: 1, exp: 'Mải xử lý việc (S1 = S2 = tôi, động từ có chủ ý) nên bỏ bữa → -느라고.' },
        { q: '의료 기술이 발달(__________) 평균 수명이 크게 늘어났다.', opts: ['한 탓에', '하느라고', '한 덕분에', '하는 바람에'], ans: 2, exp: 'Kết quả tích cực (tuổi thọ trung bình tăng) → -(으)ㄴ 덕분에.' },
        { q: 'Câu nào SAI ngữ pháp?', opts: ['어제 늦게 자느라고 지각했어요.', '어제 늦게 잤느라고 지각했어요.', '날씨 탓에 행사가 취소되었다.', '옷이 예쁘길래 하나 샀어요.'], ans: 1, exp: 'TUYỆT ĐỐI KHÔNG chia quá khứ 았/었 trước -느라고! Phải là 자느라고.' },
      ],
    },

    'bai-05': {
      cards: [
        { id: 'g05-1', tag: 'GIẢ ĐỊNH THẤP', pattern: '-(ㄴ/는)다면', meaning: 'Nếu giả sử rằng... (tình huống khó xảy ra)', rule: 'Đi với 만약. V: -ㄴ/는다면 · A: -다면 · N: -(이)라면.', exKr: '만약 시간을 되돌릴 수 있다면 더 열심히 살 텐데.', exVi: 'Giá như quay ngược thời gian được thì tôi đã sống chăm hơn.', tone: 'lav' },
        { id: 'g05-2', tag: 'ĐIỀU KIỆN + MỆNH LỆNH', pattern: '-거든', meaning: 'Nếu có xảy ra thì hãy... (nối giữa câu)', rule: 'Vế 2 BẮT BUỘC mệnh lệnh -(으)세요, thỉnh dụ hoặc ý chí! Khác -거든요 cuối câu.', exKr: '집에 도착하거든 꼭 연락해 주세요.', exVi: 'Nếu về tới nhà thì nhớ liên lạc nhé.', tone: 'honey' },
        { id: 'g05-3', tag: 'ĐIỀU KIỆN LẶP LẠI', pattern: '-기만 하면', meaning: 'Hễ cứ... là... / Chỉ cần... là đủ', rule: 'Nhấn mạnh chỉ cần điều kiện 1 là vế 2 luôn xảy ra.', exKr: '두 사람은 만나기만 하면 사소한 일로 싸워요.', exVi: 'Hai người đó hễ gặp nhau là cãi nhau chuyện vặt.', tone: 'peach' },
        { id: 'g05-4', tag: 'MỞ RỘNG CÙNG CHIỀU', pattern: '-(으)ㄹ 뿐만 아니라', meaning: 'Không những... mà còn... (tủ Câu 54)', rule: '2 vế PHẢI cùng chiều (tốt+tốt hoặc xấu+xấu), vế 2 đi kèm -도.', exKr: '운동은 건강에 좋을 뿐만 아니라 스트레스 해소에도 도움이 된다.', exVi: 'Tập thể dục không chỉ tốt cho sức khỏe mà còn giúp giảm stress.', tone: 'sage' },
        { id: 'g05-5', tag: 'GIỚI HẠN ĐIỀU KIỆN', pattern: '-(으)ㄴ/는 한', meaning: 'Chừng nào mà / Miễn là / Trong phạm vi...', rule: 'Rất hay gặp: 가능한 한 (hết sức có thể).', exKr: '원인을 해결하지 않는 한 문제는 반복된다.', exVi: 'Chừng nào chưa giải quyết nguyên nhân thì vấn đề còn lặp lại.', tone: 'sky' },
        { id: 'g05-6', tag: 'TẤT YẾU KHÔNG LỰA CHỌN', pattern: '-(으)ㄹ 수밖에 없다', meaning: 'Đành phải / Không còn cách nào khác ngoài...', rule: 'Rất hay dùng để kết luận tình huống bất khả kháng.', exKr: '막차가 끊겨서 택시를 탈 수밖에 없었어요.', exVi: 'Hết xe cuối nên đành phải bắt taxi.', tone: 'peach' },
      ],
      drills: [
        { q: '이 제품은 디자인이 세련됐(__________) 기능도 매우 뛰어나다.', opts: ['을 뿐만 아니라', '거든', '는 반면에', '기만 하면'], ans: 0, exp: '2 ưu điểm cùng chiều + có 도 ở vế 2 → -(으)ㄹ 뿐만 아니라.' },
        { q: '혹시 모르는 단어가 나오(__________) 사전에서 찾아보세요.', opts: ['거든요', '거든', '는 한', '을 수밖에'], ans: 1, exp: 'Đứng giữa câu nối điều kiện với vế 2 mệnh lệnh 찾아보세요 → -거든.' },
        { q: '내가 힘이 닿(__________) 끝까지 너를 응원할게.', opts: ['는 한', '을 뿐만 아니라', '거든', '더라도'], ans: 0, exp: 'Trong phạm vi sức mình còn vươn tới → -(으)ㄴ/는 한.' },
      ],
    },

    'bai-06': {
      cards: [
        { id: 'g06-1', tag: 'MỤC ĐÍCH CÁ NHÂN', pattern: '-(으)려고', meaning: 'Để / Định làm... (ý định bản thân)', rule: 'S1 = S2 & CẤM vế 2 mệnh lệnh -(으)세요 / thỉnh dụ -(으)ㅂ시다!', exKr: '한국 회사에 취직하려고 TOPIK을 준비해요.', exVi: 'Tôi ôn TOPIK để xin vào công ty Hàn Quốc.', tone: 'sky' },
        { id: 'g06-2', tag: 'MỤC ĐÍCH TRANG TRỌNG', pattern: '-기 위해(서)', meaning: 'Vì mục đích... (chuẩn văn viết Câu 54)', rule: 'Dùng tốt với mệnh lệnh/nghĩa vụ & danh từ (환경을 위해).', exKr: '환경을 보호하기 위해서는 실천이 필요하다.', exVi: 'Để bảo vệ môi trường cần có hành động thực tế.', tone: 'sage' },
        { id: 'g06-3', tag: 'MỤC ĐÍCH LINH HOẠT', pattern: '-도록', meaning: 'Sao cho / Để cho / Đến mức...', rule: 'Dùng được khi S1 ≠ S2, phủ định (-지 않도록) và mệnh lệnh!', exKr: '아기가 깨지 않도록 조용히 걸으세요.', exVi: 'Hãy đi khẽ để em bé không thức giấc.', tone: 'honey' },
        { id: 'g06-4', tag: 'BIẾN ĐỔI KHÁCH QUAN', pattern: '-게 되다', meaning: 'Trở nên / Dẫn đến việc (do hoàn cảnh)', rule: 'Gắn sau Động từ (khác -아/어지다 gắn sau Tính từ).', exKr: '회사 발령으로 서울에서 살게 되었어요.', exVi: 'Do công ty điều chuyển nên tôi chuyển lên Seoul sống.', tone: 'lav' },
        { id: 'g06-5', tag: 'THÓI QUEN LẶP LẠI', pattern: '-곤 하다', meaning: 'Thường hay / Vẫn thường làm gì', rule: 'Chỉ dùng cho hành động lặp lại nhiều lần, KHÔNG dùng cho việc xảy ra 1 lần.', exKr: '어릴 때 주말마다 할머니 댁에 가곤 했어요.', exVi: 'Hồi nhỏ cứ cuối tuần tôi hay sang nhà bà.', tone: 'peach' },
        { id: 'g06-6', tag: 'QUY LUẬT TẤT YẾU', pattern: '-기 마련이다', meaning: 'Đương nhiên sẽ / Ắt hẳn là (Câu 54)', rule: 'Diễn tả quy luật tự nhiên ai cũng công nhận.', exKr: '꾸준히 노력하면 좋은 결과를 얻기 마련이다.', exVi: 'Nỗ lực đều đặn thì đương nhiên sẽ đạt kết quả tốt.', tone: 'sage' },
      ],
      drills: [
        { q: '뒤에 앉은 사람도 잘 들을 수 있(__________) 크게 말씀해 주세요.', opts: ['으려고', '도록', '곤 해서', '기 마련이다'], ans: 1, exp: 'Chủ ngữ vế 1 (người ngồi sau) ≠ chủ ngữ vế 2 (bạn) + mệnh lệnh → bắt buộc dùng -도록.' },
        { q: '과로가 쌓이다 보면 결국 건강을 해치(__________).', opts: ['기 마련이다', '려고 한다', '곤 했다', '게 되세요'], ans: 0, exp: 'Quy luật tất yếu tự nhiên ("làm quá sức tích tụ thì ắt hại sức khỏe") → -기 마련이다.' },
        { q: 'Câu nào ĐÚNG ngữ pháp?', opts: ['합격하려고 열심히 공부하세요.', '합격하기 위해서 열심히 공부하세요.', '어제 처음 제주도에 가곤 했어요.', '날씨가 따뜻하게 되었어요.'], ans: 1, exp: '-(으)려고 cấm mệnh lệnh; -곤 하다 cấm sự việc 1 lần; Tính từ 따뜻하다 phải dùng -아/어지다 → chỉ câu 2 đúng!' },
      ],
    },

    'bai-07': {
      cards: [
        { id: 'g07-1', tag: 'TỨC THÌ', pattern: '-자마자', meaning: 'Ngay sau khi... (không có độ trễ)', rule: 'Không chia quá khứ 았/었 trước -자마자.', exKr: '집에 도착하자마자 씻고 침대에 누웠어요.', exVi: 'Vừa về đến nhà là tôi tắm rồi nằm ngay xuống giường.', tone: 'sky' },
        { id: 'g07-2', tag: 'TIỆN ĐƯỜNG', pattern: '-는 길에', meaning: 'Nhân tiện trên đường đi đâu đó...', rule: 'CHỈ dùng với động từ di chuyển (가다, 오다, 출근하다, 퇴근하다).', exKr: '퇴근하는 길에 빵집에 들러 케이크를 샀어요.', exVi: 'Trên đường tan làm tôi ghé tiệm bánh mua bánh kem.', tone: 'sage' },
        { id: 'g07-3', tag: 'GIÁN ĐOẠN GIỮA CHỪNG', pattern: '-는 도중에', meaning: 'Đang làm giữa chừng thì có sự cố chen vào', rule: 'Dùng được với danh từ: 회의 도중에, 식사 도중에.', exKr: '발표하는 도중에 갑자기 마이크가 꺼졌어요.', exVi: 'Đang thuyết trình giữa chừng thì micro tắt ngúm.', tone: 'honey' },
        { id: 'g07-4', tag: 'GIỮ TRẠNG THÁI', pattern: '-(으)ㄴ 채로', meaning: 'Trong trạng thái vẫn còn nguyên... (S1 = S2)', rule: 'Khác -(으)면서 (2 hành động): 채로 là giữ nguyên kết quả H1.', exKr: '안경을 쓴 채로 소파에서 잠이 들었어요.', exVi: 'Tôi ngủ thiếp trên sofa trong khi vẫn đeo kính.', tone: 'lav' },
        { id: 'g07-5', tag: 'SUÝT XẢY RA', pattern: '-(으)ㄹ 뻔하다', meaning: 'Suýt chút nữa thì... (may mà không xảy ra)', rule: 'Luôn chia quá khứ 뻔했다; hay đi cặp với 하마터면.', exKr: '하마터면 비행기를 놓칠 뻔했어요.', exVi: 'Suýt chút nữa thì tôi lỡ chuyến bay.', tone: 'peach' },
        { id: 'g07-6', tag: 'PHÂN BIỆT -다가', pattern: '-다가 vs -았/었다가', meaning: '-다가: đang dở 50% | -았/었다가: xong 100% rồi đảo chiều', rule: 'Đi tới trường rồi mới về = 갔다가; đang đi giữa đường gặp bạn = 가다가.', exKr: '창문을 열었다가 추워서 다시 닫았어요.', exVi: 'Mở cửa sổ ra rồi thấy lạnh nên đóng lại.', tone: 'sage' },
      ],
      drills: [
        { q: '빙판길에서 미끄러져서 하마터면 크게 다(__________).', opts: ['칠 뻔했다', '친 채로였다', '치는 길이었다', '치자마자였다'], ans: 0, exp: 'Từ khóa vàng 하마터면 luôn đi cặp với -(으)ㄹ 뻔했다 (suýt bị thương nặng).' },
        { q: '불을 켠 (__________) 자면 숙면을 취하기 어렵다.', opts: ['길에', '채로', '도중에', '다가'], ans: 1, exp: 'Giữ nguyên trạng thái đèn đang bật khi đi ngủ → -(으)ㄴ 채로.' },
        { q: '외투를 입(__________) 날씨가 생각보다 따뜻해서 다시 벗었다.', opts: ['다가', '었다가', '는 길에', '자마자'], ans: 1, exp: 'Đã mặc áo vào xong xuôi (100%) rồi thực hiện hành động đảo chiều (cởi ra lại) → -았/었다가.' },
      ],
    },

    'bai-08': {
      cards: [
        { id: 'g08-1', tag: 'SO SÁNH CÂU 53', pattern: 'N + 에 비해(서)', meaning: 'So với N thì... (chuẩn văn viết & biểu đồ)', rule: 'Chỉ gắn sau Danh từ (năm cũ, nhóm tuổi, sản phẩm A).', exKr: '작년에 비해 올해 수출액이 20% 증가했다.', exVi: 'So với năm ngoái, kim ngạch xuất khẩu năm nay tăng 20%.', tone: 'sage' },
        { id: 'g08-2', tag: 'TỶ LỆ THUẬN/NGHỊCH', pattern: '-(으)ㄹ수록', meaning: 'Càng... càng... (câu ăn điểm Câu 53 & 54)', rule: 'Có thể nhấn mạnh: V-(으)면 V-(으)ㄹ수록.', exKr: '연령이 높을수록 이용률이 낮아지는 것으로 나타났다.', exVi: 'Cho thấy tuổi càng cao tỷ lệ sử dụng càng giảm.', tone: 'sky' },
        { id: 'g08-3', tag: 'MỨC ĐỘ CỰC CAO', pattern: '-(으)ㄹ 정도로', meaning: 'Đến mức mà... (đưa ví dụ minh họa mức độ)', rule: 'Rất mạnh khi miêu tả sự chênh lệch lớn hoặc cảm xúc sâu.', exKr: '눈을 뜰 수 없을 정도로 바람이 세게 불었다.', exVi: 'Gió thổi mạnh đến mức không mở nổi mắt.', tone: 'honey' },
        { id: 'g08-4', tag: 'TƯƠNG XỨNG', pattern: '-(으)ㄴ/는/ㄹ 만큼', meaning: 'Bằng / Đúng như / Vì... đến vậy nên...', rule: 'Dùng hay trong Câu 54: 기대가 큰 만큼 실망도 크다.', exKr: '노력한 만큼 반드시 좋은 결과가 따를 것이다.', exVi: 'Nỗ lực bao nhiêu ắt sẽ có kết quả tốt tương xứng.', tone: 'lav' },
        { id: 'g08-5', tag: 'THAY THẾ / BÙ TRỪ', pattern: '-는 대신에', meaning: 'Thay vì làm A / Bù lại thì...', rule: 'Khi thay thế hoàn toàn 1 vật bằng vật khác chỉ dùng 대신에 (không dùng 반면에).', exKr: '집이 조금 좁은 대신에 지하철역에서 아주 가까워요.', exVi: 'Nhà hơi nhỏ nhưng bù lại rất gần ga tàu điện ngầm.', tone: 'sage' },
        { id: 'g08-6', tag: 'THÀ B CÒN HƠN A', pattern: '-(으)ㄹ 바에야 / -느니', meaning: 'Thà chọn vế 2 còn hơn chịu vế 1', rule: 'Thường đi kèm từ khóa 차라리 (thà rằng) ở vế 2.', exKr: '대충 할 바에야 차라리 처음부터 안 하는 게 낫다.', exVi: 'Làm qua loa thế thì thà từ đầu đừng làm còn hơn.', tone: 'peach' },
      ],
      drills: [
        { q: '이렇게 2시간을 기다리(__________) 차라리 다른 식당에 갑시다.', opts: ['느니', '는 대신에', '을수록', '에 비해'], ans: 0, exp: 'Có từ khóa vàng 차라리 → chọn -느니 hoặc -(으)ㄹ 바에야.' },
        { q: '경험이 쌓(__________) 일 처리 속도가 빨라진다.', opts: ['일수록', '일 바에야', '인 대신에', '일 정도로'], ans: 0, exp: 'Kinh nghiệm càng tích lũy thì tốc độ xử lý việc càng nhanh → -(으)ㄹ수록.' },
        { q: '10년 전(__________) 1인 가구 비율이 두 배 이상 늘었다.', opts: ['에 비해', '만큼', '느니', '정도로'], ans: 0, exp: 'So sánh 2 mốc thời gian (10년 전 vs hiện tại) chuẩn Câu 53 → N + 에 비해.' },
      ],
    },

    'bai-09': {
      cards: [
        { id: 'g09-1', tag: 'TRẦN THUẬT → RÚT GỌN', pattern: '-ㄴ/는다고 해요 → -ㄴ/는대요', meaning: 'Nói rằng... (Động từ hiện tại PHẢI có ㄴ/는)', rule: 'Tính từ giữ nguyên -대요 (바쁘대요); Danh từ -(이)래요 (학생이래요)!', exKr: '일기 예보에서 내일 비가 온대요.', exVi: 'Dự báo thời tiết bảo ngày mai trời mưa.', tone: 'sage' },
        { id: 'g09-2', tag: 'CÂU HỎI → RÚT GỌN', pattern: '-냐고 해요 → -냬요', meaning: 'Hỏi rằng... (Nghe hội thoại TOPIK II)', rule: 'Quá khứ: 먹었냬요; Hiện tại: 언제 오냬요.', exKr: '친구가 오늘 저녁에 시간 있냬요.', exVi: 'Bạn hỏi tối nay tôi có rảnh không.', tone: 'honey' },
        { id: 'g09-3', tag: 'MỆNH LỆNH → RÚT GỌN', pattern: '-(으)라고 해요 → -(으)래요', meaning: 'Bảo hãy làm gì / Đừng làm gì (-지 말래요)', rule: 'BẪY LỚN NHẤT: 주다 → cho người nói = 달래요; cho người thứ 3 = 주래요!', exKr: '선생님께서 내일까지 숙제를 제출하래요.', exVi: 'Thầy bảo nộp bài tập trước ngày mai.', tone: 'peach' },
        { id: 'g09-4', tag: 'THỈNH DỤ → RÚT GỌN', pattern: '-자고 해요 → -재요', meaning: 'Rủ cùng làm gì / Rủ đừng làm (-지 말재요)', rule: 'Rút gọn từ 같이 가자고 해요 → 같이 가재요.', exKr: '지수가 주말에 같이 등산 가재요.', exVi: 'Jisu rủ cuối tuần đi leo núi cùng.', tone: 'lav' },
        { id: 'g09-5', tag: 'XÁC NHẬN TIN NGHE', pattern: '-ㄴ/는다면서요?', meaning: 'Nghe nói... phải không?', rule: 'Dùng khi hỏi xác nhận điều mình đã nghe từ ai đó trước rồi.', exKr: '다음 달에 승진한다면서요? 정말 축하해요!', exVi: 'Nghe nói tháng sau bạn được thăng chức phải không? Chúc mừng nhé!', tone: 'sky' },
        { id: 'g09-6', tag: 'ĐỊNH NGỮ TRÍCH DẪN', pattern: '-ㄴ/는다는 + Danh từ', meaning: 'Tin tức / Suy nghĩ / Sự thật rằng... (Câu 54)', rule: 'Ví dụ: 경제가 회복된다는 소식, 환경을 지켜야 한다는 생각.', exKr: '새 정책이 시행된다는 소식을 들었어요.', exVi: 'Tôi nghe tin chính sách mới sắp được thi hành.', tone: 'sage' },
      ],
      drills: [
        { q: '엄마가 나에게 "물 좀 줘" → Chuyển sang gián tiếp rút gọn:', opts: ['엄마가 물 좀 주래요.', '엄마가 물 좀 달래요.', '엄마가 물 좀 준대요.', '엄마가 물 좀 주재요.'], ans: 1, exp: 'Mẹ yêu cầu đưa nước cho CHÍNH mẹ (người nói câu gốc) → phải đổi 주다 thành 달라고/달래요!' },
        { q: '민수: "내일 회의에 꼭 참석하세요" → 민수가 내일 회의에 꼭 (__________).', opts: ['참석한대요', '참석하래요', '참석하재요', '참석하냬요'], ans: 1, exp: 'Câu mệnh lệnh -(으)세요 → -(으)라고 해요 → -(으)래요 (참석하래요).' },
        { q: '친구가 "주말에 영화 보자" → 친구가 주말에 영화를 (__________).', opts: ['본대요', '보래요', '보재요', '보냬요'], ans: 2, exp: 'Câu rủ rê/thỉnh dụ -자 → -자고 해요 → -재요 (보재요).' },
      ],
    },

    'bai-10': {
      cards: [
        { id: 'g10-1', tag: 'TEST 3 GIÂY (BỊ ĐỘNG)', pattern: '피동: KHÔNG có 을/를', meaning: 'Chủ ngữ BỊ / ĐƯỢC tác động (-이/히/리/기-)', rule: 'Nhìn câu: không có tân ngữ trực tiếp 을/를 → 100% Bị động!', exKr: '창밖으로 높은 산이 선명하게 보여요.', exVi: 'Ngoài cửa sổ nhìn thấy ngọn núi cao rõ nét.', tone: 'sage' },
        { id: 'g10-2', tag: 'TEST 3 GIÂY (SAI KHIẾN)', pattern: '사동: CÓ tân ngữ 을/를', meaning: 'Làm cho / Cho ai làm gì (-이/히/리/기/우/구/추-)', rule: 'Luôn có tân ngữ trực tiếp (밥을 먹이다, 옷을 입히다, 사진을 보이다).', exKr: '엄마가 아기에게 따뜻한 옷을 입혔어요.', exVi: 'Mẹ mặc áo ấm cho em bé.', tone: 'peach' },
        { id: 'g10-3', tag: 'CẤM LẶP BỊ ĐỘNG', pattern: '쓰이다 ✓ (쓰여지다 ✗)', meaning: 'Không ghép 2 tầng bị động (-이/히/리/기 + -어지다)', rule: 'Hay sai nhất: 쓰여지다→쓰이다 · 잊혀지다→잊히다 · 열려지다→열리다.', exKr: '이 표현은 공식 문서에서 자주 쓰인다.', exVi: 'Cách diễn đạt này thường được dùng trong văn bản chính thức.', tone: 'honey' },
        { id: 'g10-4', tag: 'NGẮN vs DÀI (SAI KHIẾN)', pattern: '입히다 vs 입게 하다', meaning: '입히다: tự tay mặc giúp | 입게 하다: bảo tự mặc', rule: '-게 하다 chỉ mang nghĩa gián tiếp (yêu cầu/cho phép người kia tự làm).', exKr: '아이가 스스로 옷을 입게 했어요.', exVi: 'Tôi để bé tự mình mặc quần áo.', tone: 'lav' },
        { id: 'g10-5', tag: 'BỊ ĐỘNG 하다 → 되다', pattern: '사용하다 → 사용되다', meaning: 'Đổi 하다 thành 되다 cho động từ Hán-Hàn (Câu 53–54)', rule: '해결되다, 개발되다, 포함되다, 시행되다, 확산되다.', exKr: '오랜 노력 끝에 문제가 원만히 해결되었다.', exVi: 'Sau nhiều nỗ lực, vấn đề đã được giải quyết ổn thỏa.', tone: 'sky' },
      ],
      drills: [
        { q: 'Câu nào là câu SAI KHIẾN (사동)?', opts: ['문이 바람에 저절로 닫혔어요.', '경찰에게 도둑이 잡혔어요.', '선생님이 학생들에게 책을 읽혔어요.', '멀리서 기차 소리가 들려요.'], ans: 2, exp: 'Có tân ngữ trực tiếp 책을 (bắt học sinh đọc sách) → 읽히다 là Sai khiến!' },
        { q: 'Chọn câu KHÔNG mắc lỗi lặp bị động (이중 피동):', opts: ['그 사건은 아직도 잊혀지지 않는다.', '이 단어는 일상에서 널리 쓰여진다.', '이 단어는 일상에서 널리 쓰인다.', '굳게 닫혀진 문이 열려졌다.'], ans: 2, exp: '쓰이다 đã là bị động rồi, thêm -어지다 thành 쓰여지다 là lỗi lặp bị động!' },
        { q: '엄마가 울고 있는 아기를 품에 (__________) 달랬다. (안다)', opts: ['안겨서', '안아서', '안게 해서', '안히고'], ans: 1, exp: 'Chủ ngữ mẹ trực tiếp ôm em bé (아기를) → dùng chủ động 안아서! (Chỉ dùng 안기다 khi bé ĐƯỢC ôm vào lòng mẹ hoặc đưa bé cho người khác bế).' },
      ],
    },

    'bai-11': {
      cards: [
        { id: 'g11-1', tag: 'HỐI TIẾC NHẸ (NGÔI 1)', pattern: '-(으)ㄹ 걸 그랬다', meaning: 'Biết thế đã... rồi! (thực tế: KHÔNG làm)', rule: 'Chỉ dùng cho Ngôi 1 & Động từ. Lỡ làm thì dùng -지 말 걸 그랬다.', exKr: '아침에 우산을 챙겨 올 걸 그랬어요.', exVi: 'Biết thế sáng nay mang ô theo rồi (thực tế: không mang).', tone: 'peach' },
        { id: 'g11-2', tag: 'HỐI TIẾC NẶNG / NGHĨA VỤ', pattern: '-았/었어야 했는데', meaning: 'Lẽ ra phải... nhưng lại không...', rule: 'Mạnh hơn -(으)ㄹ 걸 그랬다 và dùng được cho mọi ngôi.', exKr: '미리 기차표를 예매했어야 했는데 놓쳤어요.', exVi: 'Lẽ ra phải đặt vé tàu trước nhưng lại lỡ mất.', tone: 'honey' },
        { id: 'g11-3', tag: 'NGHE CHƯA BIẾT', pattern: '-거든요', meaning: 'Là vì... đấy (đưa thông tin/lý do mới)', rule: 'Người nghe CHƯA biết lý do; dùng giải thích ở cuối câu.', exKr: '어제 못 갔어요. 갑자기 야근이 생겼거든요.', exVi: 'Hôm qua tôi không đi được, vì đột xuất phải tăng ca ấy mà.', tone: 'sky' },
        { id: 'g11-4', tag: 'CẢ 2 ĐÃ BIẾT', pattern: '-잖아요', meaning: 'Chẳng phải... sao! (nhắc lại điều hiển nhiên)', rule: 'Cả người nói và người nghe ĐỀU biết rõ; cấm dùng trong văn viết Câu 54.', exKr: '코트 입으세요, 오늘 영하 5도잖아요!', exVi: 'Mặc áo khoác đi, hôm nay âm 5 độ còn gì!', tone: 'sage' },
        { id: 'g11-5', tag: 'HỒI TƯỞNG ĐỊNH NGỮ', pattern: '-던 vs -았/었던', meaning: '-던: đang dở / thói quen | -았/었던: xong 100% đã hết', rule: '마시던 커피 (uống dở còn trên bàn) ≠ 마셨던 커피 (từng uống hết hôm trước).', exKr: '책상 위에 아까 마시던 커피가 남아 있어요.', exVi: 'Trên bàn vẫn còn ly cà phê vừa nãy đang uống dở.', tone: 'lav' },
        { id: 'g11-6', tag: 'KỂ TẬN MẮT THẤY', pattern: '-더라(고요)', meaning: 'Tôi thấy tận mắt là... (trải nghiệm trực tiếp)', rule: 'CẤM dùng cho hành động chủ động của chính ngôi 1 (내가 먹더라고요 ✗).', exKr: '그 식당 음식이 생각보다 훨씬 맛있더라고요.', exVi: 'Tôi ăn thử thấy đồ quán đó ngon hơn tưởng tượng nhiều!', tone: 'sage' },
      ],
      drills: [
        { q: 'A: 왜 그렇게 피곤해 보여요? / B: 어젯밤에 잠을 한숨도 못 잤(__________).', opts: ['잖아요', '거든요', '던데요', '다니요'], ans: 1, exp: 'A đang hỏi tức là A CHƯA biết lý do → B giải thích thông tin mới bằng -거든요.' },
        { q: '이 집이 제가 어릴 때 10년 동안 살(__________) 집이에요. (Hiện đã chuyển đi chỗ khác)', opts: ['았던', '는', '을', '거든요'], ans: 0, exp: 'Sự việc đã khép lại hoàn toàn trong quá khứ và hiện không còn sống ở đó nữa → -았/었던.' },
        { q: 'Nghe thấy "옷을 좀 따뜻하게 입을 걸 그랬어요" có nghĩa là gì?', opts: ['Người nói đã mặc rất ấm.', 'Người nói mặc mỏng nên thấy lạnh và hối hận.', 'Người nói sắp đi mua áo ấm.', 'Người nói khuyên bạn mặc ấm.'], ans: 1, exp: '-(으)ㄹ 걸 그랬어요 luôn thể hiện sự hối tiếc vì thực tế đã làm NGƯỢC LẠI (đã không mặc ấm).' },
      ],
    },

    'bai-12': {
      cards: [
        { id: 'g12-1', tag: 'ĐUÔI VĂN VIẾT CHUẨN', pattern: 'V: -ㄴ/는다 · A: -다 · N: -(이)다', meaning: 'Đuôi trần thuật học thuật (해라체) cho Câu 52–54', rule: 'GIỮ ĐỒNG NHẤT 100% cả bài; KHÔNG trộn lẫn -습니다 và -는다!', exKr: '최근 1인 가구 비율이 꾸준히 증가한다.', exVi: 'Gần đây tỷ lệ hộ 1 người tăng lên đều đặn.', tone: 'sage' },
        { id: 'g12-2', tag: 'MỞ BÀI CÂU 53', pattern: 'N에서 N을 대상으로 N에 대해 조사하였다', meaning: 'Cơ quan A khảo sát đối tượng B về chủ đề C', rule: 'Câu mở đầu an toàn ăn trọn điểm cấu trúc Câu 53.', exKr: '한국연구소에서 성인 500명을 대상으로 여가 활동에 대해 조사하였다.', exVi: 'Viện nghiên cứu Hàn Quốc đã khảo sát 500 người lớn về hoạt động giải trí.', tone: 'sky' },
        { id: 'g12-3', tag: 'KẾT QUẢ SỐ LIỆU CÂU 53', pattern: '-(으)ㄴ/는 것으로 나타났다', meaning: 'Kết quả cho thấy rằng... (khách quan)', rule: 'Ghép mượt với 크게 증가한 / 꾸준히 감소한 것으로 나타났다.', exKr: '이용자 수가 5년 만에 두 배 이상 증가한 것으로 나타났다.', exVi: 'Kết quả cho thấy số người dùng tăng hơn 2 lần chỉ trong 5 năm.', tone: 'honey' },
        { id: 'g12-4', tag: 'NGUYÊN NHÂN CÂU 53', pattern: '원인으로는 -(으)ㄴ/는 점을 들 수 있다', meaning: 'Về nguyên nhân có thể kể đến điểm là...', rule: 'Dùng cùng 첫째 (thứ nhất), 둘째 (thứ hai) cực kỳ mạch lạc.', exKr: '원인으로는 1인 가구가 증가한 점을 들 수 있다.', exVi: 'Về nguyên nhân có thể kể đến việc hộ gia đình 1 người gia tăng.', tone: 'lav' },
        { id: 'g12-5', tag: 'KẾT LUẬN CÂU 54', pattern: '-아야/어야 할 것이다 / -는 것이 바람직하다', meaning: 'Sẽ cần phải... / Việc... là điều đáng khuyến khích', rule: 'Tách giải pháp 2 tầng: 개인적 차원 (cá nhân) + 사회적 차원 (xã hội/chính phủ).', exKr: '개인의 실천과 정부의 제도적 지원이 병행되어야 할 것이다.', exVi: 'Cần song hành giữa hành động cá nhân và hỗ trợ chính sách của chính phủ.', tone: 'peach' },
      ],
      drills: [
        { q: 'Chọn câu viết chuẩn phong cách Văn viết (문어체) cho Câu 53:', opts: ['이용자가 엄청 많이 늘었어요.', '이용자 수가 크게 증가한 것으로 나타났다.', '이용자가 많이 늘었습니다는데...', '근데 이용자가 좀 늘었다.'], ans: 1, exp: 'Câu 53 dùng đuôi -다/-았다, từ Hán-Hàn học thuật (증가하다) và tránh khẩu ngữ (엄청, 근데, 좀).' },
        { q: 'Trong Câu 51 (thư/email/thông báo), đuôi câu nào được ưu tiên?', opts: ['-는다 / -ㄴ다', '-습니다 / -ㅂ니다', '-거든 / -잖아', '-대요 / -재요'], ans: 1, exp: 'Câu 51 là văn bản giao tiếp thực dụng (email, thông báo) → luôn dùng đuôi lịch sự -습니다/-ㅂ니다 (hoặc -아요/어요 nếu văn bản thân mật).' },
        { q: 'Để đạt điểm cao ở Câu 54 (600–700 chữ), điều quan trọng số 1 là gì?', opts: ['Viết dài quá 900 chữ', 'Trả lời ĐỦ cả 3 câu hỏi gợi ý trong đề bài', 'Dùng toàn câu đơn ngắn', 'Viết theo thể -아요/어요'], ans: 1, exp: 'Thiếu bất kỳ 1 trong 3 câu hỏi gợi ý của đề Câu 54 sẽ bị trừ rất nặng phần Nội dung (내용 및 과제 수행)!' },
      ],
    },
  };

  function readKnown() {
    try {
      const arr = JSON.parse(localStorage.getItem(STORAGE_KNOWN_GR) || '[]');
      return new Set(Array.isArray(arr) ? arr : []);
    } catch {
      return new Set();
    }
  }

  function saveKnown(set) {
    try {
      localStorage.setItem(STORAGE_KNOWN_GR, JSON.stringify(Array.from(set)));
    } catch {}
  }

  function speakKorean(text, btn) {
    if (window.TOPIK_TTS && typeof window.TOPIK_TTS.speak === 'function') {
      window.TOPIK_TTS.speak(text, btn);
      return;
    }
    if (!('speechSynthesis' in window) || !text) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'ko-KR';
      utter.rate = 0.92;
      window.speechSynthesis.speak(utter);
    } catch {}
  }

  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function mountGrammarStudio() {
    const host = document.getElementById('grammarPracticeStudio');
    if (!host) return;
    const lessonId = document.body.dataset.lessonId || '';
    const data = GRAMMAR_DECKS[lessonId];
    if (!data) return;

    let tab = 'deck'; // 'deck' | 'drill' | 'wall'
    let filterUnknown = false;
    let cardIdx = 0;
    let isFlipped = false;

    // Drill state: merge built-in drills + extended grammar practice bank for endless 10-question rounds
    function shuffleArr(arr) {
      const a = arr.slice();
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    }

    function randomizeDrill(item) {
      const perm = shuffleArr([0, 1, 2, 3].slice(0, item.opts.length));
      const newOpts = perm.map((idx) => item.opts[idx]);
      const newAns = perm.indexOf(item.ans);
      return { ...item, opts: newOpts, ans: newAns };
    }

    const extraDrills = (Array.isArray(window.TOPIK_GRAMMAR_DRILLS) ? window.TOPIK_GRAMMAR_DRILLS : [])
      .filter((x) => x.lessonId === lessonId)
      .map((x) => ({
        q: x.stem,
        tag: x.type || 'Luyện mở rộng',
        opts: x.opts,
        ans: x.ans,
        exp: `${x.whyRight}${x.studyTip ? ' · Ghi nhớ: ' + x.studyTip : ''}`,
      }));

    const fullDrillPool = data.drills
      .map((d) => ({ ...d, tag: 'Trắc nghiệm cốt lõi' }))
      .concat(extraDrills);

    let activeDrills = [];
    let dIdx = 0;
    let dScore = 0;
    let dAnswered = false;
    let dPicked = -1;

    function startNewDrillRound() {
      const roundSize = Math.min(10, fullDrillPool.length);
      activeDrills = shuffleArr(fullDrillPool).slice(0, roundSize).map(randomizeDrill);
      dIdx = 0;
      dScore = 0;
      dAnswered = false;
      dPicked = -1;
    }
    startNewDrillRound();

    function getActiveCards() {
      const known = readKnown();
      return filterUnknown ? data.cards.filter((c) => !known.has(c.id)) : data.cards;
    }

    function render() {
      const known = readKnown();
      const knownCount = data.cards.filter((c) => known.has(c.id)).length;
      const activeCards = getActiveCards();
      if (cardIdx >= activeCards.length) cardIdx = Math.max(0, activeCards.length - 1);
      let bodyHtml = '';

      if (tab === 'deck') {
        if (activeCards.length === 0) {
          bodyHtml = `
            <div style="text-align:center;padding:30px 14px;">
              <strong style="display:block;font-size:17px;color:var(--text-strong);margin-bottom:6px;">Đã thuộc toàn bộ ${data.cards.length} mẫu ngữ pháp của bài này</strong>
              <p style="margin:0 0 16px;color:var(--text-muted);font-size:14px;">Chuyển sang phần Luyện bài tập để kiểm tra phản xạ ngữ pháp.</p>
              <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
                <button type="button" class="btn btn-primary" data-gr-tab="drill">Làm bài tập nhanh</button>
                <button type="button" class="btn btn-secondary" data-gr-filter-off>Xem lại đủ ${data.cards.length} thẻ</button>
              </div>
            </div>`;
        } else {
        const c = activeCards[cardIdx];
        const isKnown = known.has(c.id);
        bodyHtml = `
          <div class="vc-deck-wrap">
            <div class="vc-scene" id="grFlipScene" title="Chạm vào thẻ hoặc nhấn Space để lật xem quy tắc & ví dụ">
              <div class="vc-card3d ${isFlipped ? 'is-flipped' : ''}">
                <div class="vc-face vc-face-front" style="background:var(--bg-card);border-color:var(--pastel-sage-bd);">
                  <div class="vc-face-top">
                    <span class="vc-day-tag" style="color:var(--emerald);">${esc(c.tag)}</span>
                    <span style="font-size:12px;font-weight:700;color:var(--text-muted);">Thẻ ${cardIdx + 1}/${activeCards.length}</span>
                  </div>
                  <div class="vc-word-center">
                    <div class="vc-kr-word" style="font-size:30px;">${esc(c.pattern)}</div>
                    <span class="vc-hanja-hint">${esc(c.meaning)}</span>
                  </div>
                  <div class="vc-flip-hint">Chạm thẻ hoặc nhấn <code>Space</code> xem <strong>Quy tắc dùng</strong> &amp; <strong>Câu mẫu</strong></div>
                </div>

                <div class="vc-face vc-face-back" style="background:var(--bg-card);border-color:var(--pastel-honey-bd);">
                  <div class="vc-face-top">
                    <span class="vc-day-tag" style="color:var(--amber);">QUY TẮC TRỌNG TÂM</span>
                    <button type="button" class="vc-tts-btn" data-gr-speak="${esc(c.exKr)}">🔊 Đọc câu mẫu (A)</button>
                  </div>
                  <div>
                    <div style="font-size:14.5px;font-weight:700;color:var(--text-strong);margin:6px 0 10px;line-height:1.5;">${esc(c.rule)}</div>
                    <div class="vc-example-box">
                      <div class="vc-example-kr">${esc(c.exKr)}</div>
                      <div class="vc-example-vi">${esc(c.exVi)}</div>
                    </div>
                  </div>
                  <div class="vc-flip-hint">Bấm lại để úp thẻ · Dùng <code>←</code> / <code>→</code> chuyển mẫu · <code>A</code> nghe đọc</div>
                </div>
              </div>
            </div>

            <div class="vc-deck-actions">
              <div class="vc-nav-group">
                <button type="button" class="vc-mini-btn" data-gr-prev>← Trước</button>
                <span class="vc-counter">${cardIdx + 1} / ${activeCards.length}</span>
                <button type="button" class="vc-mini-btn" data-gr-next>Sau →</button>
              </div>
              <button type="button" class="vc-know-btn ${isKnown ? 'is-known' : ''}" data-gr-toggle-known="${c.id}">
                ${isKnown ? '✓ Đã thuộc mẫu này' : '○ Đánh dấu đã thuộc'}
              </button>
            </div>
          </div>`;
        }
      } else if (tab === 'drill') {
        if (dIdx >= activeDrills.length) {
          const pct = Math.round((dScore / activeDrills.length) * 100);
          bodyHtml = `
            <div class="vc-quiz-box" style="text-align:center;padding:24px 10px;">
              <strong style="display:block;font-size:19px;color:var(--text-strong);margin-bottom:6px;">Kết quả: ${dScore} / ${activeDrills.length} câu đúng (${pct}%)</strong>
              <p style="margin:0 0 18px;color:var(--text-muted);font-size:14px;">${pct >= 80 ? 'Bạn đã nắm vững các quy tắc trọng tâm của bài này.' : 'Xem lại phần giải thích và rút thêm lượt câu mới để củng cố.'} (Kho bài này có tổng cộng ${fullDrillPool.length} câu hỏi nhanh)</p>
              <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
                <button type="button" class="btn btn-primary" data-gr-drill-reset>↺ Luyện 10 câu mới</button>
                <button type="button" class="btn btn-secondary" data-gr-tab="wall">Xem Bảng tóm tắt</button>
              </div>
            </div>`;
        } else {
          const item = activeDrills[dIdx];
          bodyHtml = `
            <div class="vc-quiz-box">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;font-size:13px;font-weight:700;color:var(--text-muted);">
                <span>Câu ${dIdx + 1} / ${activeDrills.length} · ${esc(item.tag || 'Luyện phản xạ')}</span>
                <span style="color:var(--emerald);">Đúng: ${dScore}</span>
              </div>
              <div class="vc-quiz-prompt" style="text-align:left;padding:18px 20px;">
                <div style="font-size:11.5px;font-weight:800;color:var(--amber);margin-bottom:6px;">CHỌN ĐÁP ÁN ĐÚNG</div>
                <div style="font-family:'Noto Sans KR',var(--font-sans);font-size:16.5px;font-weight:700;color:var(--text-strong);line-height:1.6;white-space:pre-line;">${esc(item.q)}</div>
              </div>
              <div class="vc-quiz-options">
                ${item.opts
                  .map((opt, oi) => {
                    let cls = '';
                    if (dAnswered) {
                      if (oi === item.ans) cls = 'is-correct';
                      else if (oi === dPicked) cls = 'is-wrong';
                    }
                    return `<button type="button" class="vc-opt-btn ${cls}" data-gr-opt="${oi}" ${dAnswered ? 'disabled' : ''}>${oi + 1}. ${esc(opt)}</button>`;
                  })
                  .join('')}
              </div>
              ${
                dAnswered
                  ? `<div class="vc-example-box" style="margin-top:14px;">
                       <div style="font-weight:700;color:${dPicked === item.ans ? 'var(--emerald)' : 'var(--rose)'};margin-bottom:4px;">
                         ${dPicked === item.ans ? '✓ Chính xác' : '✕ Chưa đúng — Đáp án đúng: ' + esc(item.opts[item.ans])}
                       </div>
                       <div style="font-size:13.5px;color:var(--text);">${esc(item.exp)}</div>
                     </div>
                     <div style="text-align:right;margin-top:12px;">
                       <button type="button" class="btn btn-primary" data-gr-drill-next>${dIdx + 1 < activeDrills.length ? 'Câu tiếp theo →' : 'Xem kết quả →'}</button>
                     </div>`
                  : ''
              }
            </div>`;
        }
      } else {
        bodyHtml = `
          <p style="margin:0 0 14px;font-size:13.2px;color:var(--text-muted);">
            Ôn nhanh toàn bộ công thức trọng tâm của bài — bấm <strong>🔊</strong> để nghe đọc câu mẫu.
          </p>
          <div class="vc-wall-grid">
            ${data.cards
              .map((c) => {
                const isKnown = known.has(c.id);
                return `
                  <div class="vc-tile tone-${c.tone} ${isKnown ? 'is-known' : ''}" style="cursor:default;">
                    <div>
                      <div class="vc-tile-head">
                        <span style="font-size:10.5px;font-weight:800;color:var(--text-muted);">${esc(c.tag)}</span>
                        <div style="display:flex;gap:5px;">
                          <button type="button" class="vc-tts-btn" style="padding:3px 8px;font-size:11.5px;" data-gr-speak="${esc(c.exKr)}" title="Nghe câu mẫu">🔊</button>
                          <button type="button" class="vc-tts-btn" style="padding:3px 8px;font-size:11.5px;${isKnown ? 'background:var(--emerald);color:#fff;border-color:var(--emerald);' : ''}" data-gr-toggle-known="${c.id}" title="Đánh dấu đã thuộc">${isKnown ? '✓' : '○'}</button>
                        </div>
                      </div>
                      <div class="vc-tile-kr" style="font-size:17.5px;margin-top:6px;">${esc(c.pattern)}</div>
                      <div class="vc-tile-vi" style="margin:3px 0;">${esc(c.meaning)}</div>
                      <div class="vc-tile-sub" style="margin-top:5px;">${esc(c.rule)}</div>
                    </div>
                    <div style="margin-top:6px;padding-top:7px;border-top:1px dashed var(--border-strong);font-size:12.4px;">
                      <div class="vc-example-kr">${esc(c.exKr)}</div>
                      <div class="vc-example-vi">${esc(c.exVi)}</div>
                    </div>
                  </div>`;
              })
              .join('')}
          </div>`;
      }

      host.innerHTML = `
        <div class="vc-studio" style="border-top-color:var(--emerald);">
          <div class="vc-top" style="background:var(--bg-soft);">
            <div>
              <div class="vc-kicker" style="color:var(--emerald);">ÔN TẬP &amp; LUYỆN NGỮ PHÁP</div>
              <h3 class="vc-heading">Thẻ công thức · Bài tập nhanh · Bảng tóm tắt</h3>
            </div>
            <span class="vc-mastery-pill">✓ Đã thuộc ${knownCount}/${data.cards.length} mẫu</span>
          </div>

          <div class="vc-mode-tabs">
            <div class="vc-tabs-left">
              <button type="button" class="vc-mode-btn ${tab === 'deck' ? 'active' : ''}" style="${tab === 'deck' ? 'background:var(--emerald);border-color:var(--emerald);' : ''}" data-gr-tab="deck">Thẻ công thức</button>
              <button type="button" class="vc-mode-btn ${tab === 'drill' ? 'active' : ''}" style="${tab === 'drill' ? 'background:var(--emerald);border-color:var(--emerald);' : ''}" data-gr-tab="drill">Bài tập nhanh (${fullDrillPool.length} câu)</button>
              <button type="button" class="vc-mode-btn ${tab === 'wall' ? 'active' : ''}" style="${tab === 'wall' ? 'background:var(--emerald);border-color:var(--emerald);' : ''}" data-gr-tab="wall">Bảng tóm tắt</button>
            </div>
            ${
              tab === 'deck'
                ? `<div class="vc-filter-row">
                     <button type="button" class="vc-mini-btn ${filterUnknown ? 'active' : ''}" data-gr-filter-toggle>Chưa thuộc</button>
                   </div>`
                : ''
            }
          </div>

          <div class="vc-body">${bodyHtml}</div>
        </div>
      `;

      host.querySelectorAll('[data-gr-tab]').forEach((btn) => {
        btn.addEventListener('click', () => {
          tab = btn.dataset.grTab;
          isFlipped = false;
          render();
        });
      });

      host.querySelectorAll('[data-gr-speak]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          speakKorean(btn.dataset.grSpeak, btn);
        });
      });

      const scene = host.querySelector('#grFlipScene');
      if (scene) {
        scene.addEventListener('click', () => {
          isFlipped = !isFlipped;
          const cardEl = scene.querySelector('.vc-card3d');
          if (cardEl) cardEl.classList.toggle('is-flipped', isFlipped);
        });
      }

      const fToggle = host.querySelector('[data-gr-filter-toggle]');
      if (fToggle) fToggle.addEventListener('click', () => { filterUnknown = !filterUnknown; cardIdx = 0; isFlipped = false; render(); });
      const fOff = host.querySelector('[data-gr-filter-off]');
      if (fOff) fOff.addEventListener('click', () => { filterUnknown = false; cardIdx = 0; isFlipped = false; render(); });

      const prev = host.querySelector('[data-gr-prev]');
      const next = host.querySelector('[data-gr-next]');
      if (prev) prev.addEventListener('click', () => { cardIdx = (cardIdx - 1 + activeCards.length) % activeCards.length; isFlipped = false; render(); });
      if (next) next.addEventListener('click', () => { cardIdx = (cardIdx + 1) % activeCards.length; isFlipped = false; render(); });

      host.querySelectorAll('[data-gr-toggle-known]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const id = btn.dataset.grToggleKnown;
          const set = readKnown();
          if (set.has(id)) set.delete(id);
          else {
            set.add(id);
            if (!filterUnknown && tab === 'deck' && cardIdx < activeCards.length - 1) cardIdx++;
          }
          saveKnown(set);
          isFlipped = false;
          render();
        });
      });

      host.querySelectorAll('[data-gr-opt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (dAnswered) return;
          dPicked = Number(btn.dataset.grOpt);
          dAnswered = true;
          if (dPicked === activeDrills[dIdx].ans) dScore++;
          render();
        });
      });

      const dNext = host.querySelector('[data-gr-drill-next]');
      if (dNext) dNext.addEventListener('click', () => { dIdx++; dAnswered = false; dPicked = -1; render(); });

      const dReset = host.querySelector('[data-gr-drill-reset]');
      if (dReset) dReset.addEventListener('click', () => { startNewDrillRound(); render(); });
    }

    document.addEventListener('keydown', (e) => {
      if (tab !== 'deck') return;
      const tag = (e.target && e.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      const activeCards = getActiveCards();
      if (!activeCards.length) return;
      if (e.code === 'Space' && !e.ctrlKey && !e.metaKey) {
        const rect = host.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          e.preventDefault();
          isFlipped = !isFlipped;
          const cardEl = host.querySelector('#grFlipScene .vc-card3d');
          if (cardEl) cardEl.classList.toggle('is-flipped', isFlipped);
        }
      } else if (e.key.toLowerCase() === 'a' && !e.ctrlKey && !e.metaKey) {
        const c = activeCards[cardIdx];
        if (c) speakKorean(c.exKr);
      } else if (e.key === 'ArrowRight') {
        cardIdx = (cardIdx + 1) % activeCards.length;
        isFlipped = false;
        render();
      } else if (e.key === 'ArrowLeft') {
        cardIdx = (cardIdx - 1 + activeCards.length) % activeCards.length;
        isFlipped = false;
        render();
      }
    });

    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountGrammarStudio);
  } else {
    mountGrammarStudio();
  }
})();

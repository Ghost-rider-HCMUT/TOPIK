/**
 * Interactive TOPIK II Writing Studio for Book 03 — 《TOPIK 쓰기의 모든 것》 (writing-01..writing-12).
 * Features:
 *  1. 72 3D Writing Formula Flip Cards (6/lesson x 12 lessons) + Korean TTS + Mastery Tracker
 *  2. Interactive 원고지 (20-cell/row) Live Writing Grid + Realtime TOPIK Character Counter
 *     + Automatic 구어체 (Spoken Error) & Double-Passive Linter + 20 Authentic Past-Exam Prompts
 *     + Side-by-Side Model Answer Comparison + Auto-Saved Drafts
 *  3. 30-Second Visual Formula Cheat Wall
 * Zero external dependencies.
 */
(function () {
  const STORAGE_KNOWN_WR = 'topik_known_writing_cards_v1';
  const STORAGE_DRAFTS = 'topik_writing_drafts_v1';

  const WRITING_DECKS = {
    'writing-01': {
      isFormal51: true,
      cards: [
        { id: 'w01-1', tag: 'LUẬT DẤU CÂU 51', front: 'Ô trống có dấu chấm (   ). cuối câu', formula: '-습니다 / -ㅂ니다 / -(으)십시오', note: 'BẮT BUỘC chia đuôi trang trọng Câu 51 (KHÔNG dùng -어요 hay -는다!).', exKr: '참가를 원하시는 분은 홈페이지에서 신청해 주시기 바랍니다.', exVi: 'Người muốn tham gia vui lòng đăng ký trên trang web.', tone: 'lav' },
        { id: 'w01-2', tag: 'HỎI ĐÁP (   )?', front: 'Ô trống kết thúc bằng dấu hỏi (?)', formula: 'V-(으)ㄹ 수 있습니까? / V-아/어도 됩니까?', note: 'Hỏi khả năng hoặc sự cho phép một cách trang trọng.', exKr: '주말에도 도서관 열람실을 이용할 수 있습니까?', exVi: 'Cuối tuần có thể sử dụng phòng đọc thư viện không ạ?', tone: 'sky' },
        { id: 'w01-3', tag: 'QUẢNG CÁO · THÔNG BÁO', front: 'Mời gọi đăng ký / tham gia sự kiện', formula: 'N을/를 모집합니다 · 많은 참여 부탁드립니다', note: 'Dùng chuẩn cho thông báo CLB, hội thảo, cuộc thi.', exKr: '한국 문화에 관심 있는 분들의 많은 참여 부탁드립니다.', exVi: 'Mong nhận được sự tham gia đông đảo của quý vị quan tâm văn hóa Hàn.', tone: 'sage' },
        { id: 'w01-4', tag: 'CẤM ĐOÁN LỊCH SỰ', front: 'Yêu cầu không làm việc gây phiền', formula: 'N을/를 삼가 주시기 바랍니다 / V-지 마시기 바랍니다', note: 'Lịch sự và chuẩn TOPIK hơn nhiều so với 하지 마세요.', exKr: '열람실 내에서는 전화 통화를 삼가 주시기 바랍니다.', exVi: 'Xin vui lòng hạn chế nghe điện thoại trong phòng đọc.', tone: 'peach' },
        { id: 'w01-5', tag: 'XIN LƯỢNG THỨ', front: 'Xin lỗi gây bất tiện & mong thông cảm', formula: '이용에 불편을 드려 죄송합니다 · 양해 부탁드립니다', note: 'Cặp câu tủ cho mọi thông báo sửa chữa/bảo trì.', exKr: '시설 점검으로 불편을 드려 죄송하며 많은 양해 부탁드립니다.', exVi: 'Xin lỗi vì bảo trì gây bất tiện và mong quý vị thông cảm.', tone: 'honey' },
        { id: 'w01-6', tag: 'THAY ĐỔI · HỦY', front: 'Thông báo đổi ngày/địa điểm hoặc hoãn', formula: 'A에서 B(으)로 변경되었습니다 / 연기되었습니다', note: 'Luôn kiểm tra bị động 변경되다 / 취소되다 / 연기되다.', exKr: '우천으로 인해 행사가 다음 주 토요일로 연기되었습니다.', exVi: 'Do trời mưa nên sự kiện đã được hoãn sang thứ Bảy tuần sau.', tone: 'lav' },
      ],
      prompts: [
        {
          id: 'p-w01-1', ref: 'Câu 51 · Dạng Thông báo & Hỏi đáp', minC: 20, maxC: 90,
          task: 'Hoàn thành 2 ô trống (ㄱ) và (ㄴ) bằng đuôi trang trọng Câu 51:\n[안내] 한국어 교실 신입생 모집\n한국어에 관심 있는 외국인이라면 누구나 ( ㄱ ). 수강 신청 방법에 대해 궁금한 점이 있으시면 언제든지 사무실로 ( ㄴ ).',
          sample: '(ㄱ) 신청할 수 있습니다 / 지원할 수 있습니다\n(ㄴ) 문의해 주시기 바랍니다 / 연락해 주시기 바랍니다',
        },
        {
          id: 'p-w01-2', ref: 'Câu 51 · Dạng Thay đổi & Xin lượng thứ', minC: 20, maxC: 90,
          task: 'Viết hoàn chỉnh 2 câu thông báo đổi lịch họp do bảo trì tòa nhà (dùng 변경되었습니다 và 양해 부탁드립니다):',
          sample: '건물 점검으로 인해 회의 장소가 3층에서 5층으로 변경되었습니다. 이용에 불편을 드려 죄송하며 많은 양해 부탁드립니다.',
        },
      ],
    },

    'writing-02': {
      isFormal51: true,
      cards: [
        { id: 'w02-1', tag: 'NHỜ VẢ LỊCH SỰ', front: 'Nhờ ai đó giúp đỡ một cách lịch sự nhất', formula: 'V-아/어 주시면 감사하겠습니다', note: 'Cụm ăn điểm số 1 trong email công việc & thư gửi giáo sư.', exKr: '첨부된 서류를 확인해 주시면 감사하겠습니다.', exVi: 'Nếu anh/chị kiểm tra giúp hồ sơ đính kèm tôi vô cùng cảm ơn.', tone: 'lav' },
        { id: 'w02-2', tag: 'TỪ CHỐI KHÉO', front: 'Từ chối lời mời vì bận đột xuất', formula: '꼭 참석하고 싶지만 ~때문에 어렵게 되었습니다', note: 'Luôn bày tỏ thiện chí trước rồi mới nêu lý do không đi được.', exKr: '꼭 참석하고 싶지만 갑작스러운 출장으로 가기 어렵게 되었습니다.', exVi: 'Rất muốn tham dự nhưng vì công tác đột xuất nên tôi khó đi được.', tone: 'peach' },
        { id: 'w02-3', tag: 'MỜI & CHÚC MỪNG', front: 'Mời tham dự lễ hoặc chúc mừng thành công', formula: 'N에 초대합니다 · N을/를 진심으로 축하드립니다', note: 'Nhớ kính ngữ 드리다 (chúc mừng bề trên/đồng nghiệp).', exKr: '졸업 작품 전시회에 여러분을 정중히 초대합니다.', exVi: 'Trân trọng kính mời quý vị tới triển lãm tác phẩm tốt nghiệp.', tone: 'sage' },
        { id: 'w02-4', tag: 'CẢM ƠN SÂU SẮC', front: 'Cảm ơn người giúp đỡ hoàn thành việc', formula: 'N 덕분에 무사히 마칠 수 있었습니다 · 감사드립니다', note: 'Kết hợp 덕분에 (tích cực) + -ㄹ 수 있었습니다.', exKr: '선배님 덕분에 발표를 무사히 마칠 수 있었습니다.', exVi: 'Nhờ có tiền bối mà tôi đã hoàn thành bài thuyết trình suôn sẻ.', tone: 'sky' },
        { id: 'w02-5', tag: 'XIN LỖI SỰ CỐ', front: 'Xin lỗi vì phải hủy hẹn / gây lỗi', formula: 'V-게 되어 정말 죄송합니다 · 주의하겠습니다', note: 'Dùng -게 되어 để thể hiện hoàn cảnh bất đắc dĩ rất tự nhiên.', exKr: '약속을 갑자기 취소하게 되어 정말 죄송합니다.', exVi: 'Thành thật xin lỗi vì đột ngột phải hủy cuộc hẹn.', tone: 'honey' },
        { id: 'w02-6', tag: 'KIẾN NGHỊ CẢI THIỆN', front: 'Góp ý, đề xuất nâng cấp dịch vụ/cơ sở', formula: 'V-아/어 주시면 좋겠습니다 / 개선해 주시기 바랍니다', note: 'Mềm mại hơn mệnh lệnh trực tiếp, rất hợp hòm thư góp ý.', exKr: '기숙사 세탁기를 몇 대 더 설치해 주시면 좋겠습니다.', exVi: 'Nếu lắp thêm vài máy giặt ở ký túc xá thì tốt quá ạ.', tone: 'lav' },
      ],
      prompts: [
        {
          id: 'p-w02-1', ref: 'Câu 51 · Email Từ chối khéo & Hẹn dịp khác', minC: 30, maxC: 110,
          task: 'Viết 2 câu từ chối lời mời tiệc tân gia của tiền bối vì trùng lịch thi và hẹn tuần sau ghé thăm (dùng -고 싶지만, -겠습니다):',
          sample: '초대해 주셔서 감사하며 꼭 참석하고 싶지만 그날 중요한 시험이 있어서 가기 어렵게 되었습니다. 다음 주에 시간이 되시면 제가 따로 찾아뵙겠습니다.',
        },
      ],
    },

    'writing-03': {
      isFormal51: false,
      cards: [
        { id: 'w03-1', tag: 'ĐUÔI VĂN VIẾT 52', front: 'Chia đuôi hiện tại cho Động từ & Tính từ', formula: 'V: -는다/-ㄴ다 (ㄹ탈락) · A / 있다: -다', note: 'CẤM viết 있는다 ❌ hay 크는다 ❌! Phải là 있다, 크다, 만든다.', exKr: '작은 습관이 쌓여 큰 변화를 만든다.', exVi: 'Thói quen nhỏ tích tụ tạo nên thay đổi lớn.', tone: 'lav' },
        { id: 'w03-2', tag: 'GIẢI THÍCH LÝ DO', front: 'Khi đầu câu có 왜냐하면 / 그 이유는', formula: 'V/A-기 때문이다 / N 때문이다', note: 'Bắt buộc khóa đuôi -기 때문이다 khi đầu câu có 왜냐하면!', exKr: '왜냐하면 따뜻한 물이 목을 보호해 주기 때문이다.', exVi: 'Bởi vì nước ấm giúp bảo vệ cổ họng.', tone: 'sky' },
        { id: 'w03-3', tag: 'CHUYỂN NGOẶT NGƯỢC', front: 'Sau 그러나 / 하지만 / 반면에', formula: '오히려 [Đảo nghĩa vế trước] + V-(으)ㄹ 수 있다', note: 'Thấy 그러나 → kiểm tra ngay từ trái nghĩa của câu liền trước.', exKr: '그러나 지나치게 많이 먹으면 오히려 건강을 해칠 수 있다.', exVi: 'Tuy nhiên nếu ăn quá mức thì ngược lại có thể hại sức khỏe.', tone: 'peach' },
        { id: 'w03-4', tag: 'KHUYNH HƯỚNG', front: 'Diễn tả xu hướng chung của con người', formula: 'V-는 경향이 있다 / V-기 쉽다', note: 'Rất hay gặp trong đoạn tâm lý học Câu 52.', exKr: '사람들은 비싼 물건이 더 좋을 것이라고 생각하기 쉽다.', exVi: 'Con người dễ nghĩ rằng đồ đắt sẽ tốt hơn.', tone: 'honey' },
        { id: 'w03-5', tag: 'CHỐT LỜI KHUYÊN', front: 'Khi đầu câu có 따라서 / 그러므로 + V-(으)려면', formula: 'V-아야/어야 한다 / V-는 것이 중요하다', note: 'Cặp vàng kết đoạn Câu 52.', exKr: '따라서 자신의 체력에 맞게 운동하는 것이 중요하다.', exVi: 'Do đó điều quan trọng là tập luyện phù hợp thể lực bản thân.', tone: 'sage' },
        { id: 'w03-6', tag: 'KẾT QUẢ TẤT YẾU', front: 'Diễn tả hệ quả tự nhiên sau 그 결과 / 결국', formula: 'V-게 된다 / N(으)로 이어진다', note: 'Cấu trúc học thuật thay cho văn nói.', exKr: '그 결과 불필요한 지출로 이어지게 된다.', exVi: 'Kết quả là dẫn tới những khoản chi tiêu không cần thiết.', tone: 'lav' },
      ],
      prompts: [
        {
          id: 'p-w03-1', ref: 'Câu 52 · Mô hình Chuyển ngoặt (Giấc ngủ trưa)', minC: 25, maxC: 100,
          task: 'Hoàn thành 2 ô trống theo văn viết -는다/ㄴ다/다:\n낮잠을 15~20분 정도 짧게 자면 피로가 풀리고 집중력이 높아진다. ( ㄱ ) 낮잠을 1시간 이상 길게 자면 오히려 밤에 잠이 잘 오지 않는다. 따라서 낮잠은 20분 이내로 ( ㄴ ).',
          sample: '(ㄱ) 그러나 / 하지만\n(ㄴ) 자는 것이 좋다 / 자야 한다',
        },
      ],
    },

    'writing-04': {
      isFormal51: false,
      cards: [
        { id: 'w04-1', tag: 'GIẢI NGHĨA TRÍCH DẪN', front: 'Sau câu tục ngữ / danh ngôn \'~\'라는 말이 있다', formula: '이는 V-(ㄴ/는)다는 뜻이다 / 의미한다', note: 'Dùng đúng định ngữ trích dẫn trần thuật -(ㄴ/는)다는.', exKr: '이는 작은 일부터 시작해야 한다는 뜻이다.', exVi: 'Điều này có nghĩa là phải bắt đầu từ việc nhỏ.', tone: 'lav' },
        { id: 'w04-2', tag: 'DẪN NGHIÊN CỨU', front: 'Trích dẫn kết quả thí nghiệm khoa học', formula: '연구 결과에 따르면 V-(ㄴ/는)다고 한다', note: 'Hoặc dùng V-는 것으로 나타났다.', exKr: '연구 결과에 따르면 웃음이 면역력을 높인다고 한다.', exVi: 'Theo kết quả nghiên cứu, tiếng cười giúp tăng miễn dịch.', tone: 'sky' },
        { id: 'w04-3', tag: 'ƯU – NHƯỢC ĐIỂM', front: 'Chuyển từ 장점이 있다 sang nhược điểm', formula: '반면에 ~는 단점도 있다 / 단점이 지적된다', note: 'Nhớ đối xứng cấu trúc danh từ hóa ~는다는 장점이 있다 ↔ 단점도 있다.', exKr: '반면에 노년층에게는 이용이 불편하다는 단점도 있다.', exVi: 'Ngược lại cũng có nhược điểm là gây bất tiện cho người cao tuổi.', tone: 'peach' },
        { id: 'w04-4', tag: 'SO SÁNH ĐỐI XỨNG', front: 'So sánh 2 nhóm A và B trái ngược', formula: 'A는 ~한 반면에 B는 [trái nghĩa A]-다', note: 'Kỹ thuật soi gương: mượn đúng khung từ vựng vế A rồi đảo nghĩa!', exKr: '아침형 인간은 오전에 효율이 높은 반면에 저녁형 인간은 밤에 집중이 잘된다.', exVi: 'Người kiểu sáng hiệu suất cao buổi sáng, ngược lại kiểu tối tập trung tốt ban đêm.', tone: 'sage' },
        { id: 'w04-5', tag: 'CHỐT CÂN BẰNG', front: 'Chốt giải pháp cho vấn đề 2 mặt', formula: '장점은 살리고 단점은 보완해야 한다', note: 'Câu chốt cực đẹp cho cả Câu 52 và Câu 54.', exKr: '따라서 단점을 보완하여 적절하게 활용해야 한다.', exVi: 'Do đó cần khắc phục nhược điểm để tận dụng hợp lý.', tone: 'honey' },
        { id: 'w04-6', tag: 'TRÁNH BỊ ĐỘNG KÉP', front: 'Sửa lỗi văn viết ~되어지다 / ~려지다', formula: '해결되다 · 알려지다 (KHÔNG thêm -어지다!)', note: 'Lỗi 이중 피동 bị trừ điểm ngôn ngữ ở Câu 52–54.', exKr: '이러한 노력을 통해 갈등이 쉽게 해결된다.', exVi: 'Thông qua nỗ lực này mâu thuẫn được giải quyết dễ dàng.', tone: 'lav' },
      ],
      prompts: [
        {
          id: 'p-w04-1', ref: 'Câu 52 · Mô hình Trích dẫn & Ưu-Nhược điểm', minC: 35, maxC: 110,
          task: 'Viết 2 câu giải thích ưu điểm và nhược điểm của sách điện tử (전자책) so với sách giấy (종이책) bằng đuôi văn viết -는다/ㄴ다/다:',
          sample: '전자책은 휴대가 간편하고 언제 어디서나 쉽게 읽을 수 있다는 장점이 있다. 반면에 화면을 오래 보면 눈이 피로해지기 쉽다는 단점도 있다.',
        },
      ],
    },

    'writing-05': {
      isFormal51: false,
      cards: [
        { id: 'w05-1', tag: 'MỞ BÀI KHẢO SÁT', front: 'Câu đầu tiên Câu 53 (đủ Cơ quan + Đối tượng)', formula: '[기관]에서 [대상]을/를 대상으로 [주제]에 대해 조사했다.', note: 'Viết trong 20 giây, lùi 1 ô đầu dòng, KHÔNG viết tiêu đề!', exKr: '한국 교육원에서 고등학생을 대상으로 진로 희망에 대해 설문조사를 실시했다.', exVi: 'Viện Giáo dục Hàn Quốc khảo sát học sinh THPT về định hướng nghề nghiệp.', tone: 'lav' },
        { id: 'w05-2', tag: 'HẠNG 1 CAO NHẤT', front: 'Mô tả mục đứng số 1 trên biểu đồ', formula: '[A]이/가 [수치]%로 가장 높은 비중을 차지했다.', note: 'Hoặc: 가장 높게 나타났다.', exKr: '조사 결과에 따르면 \'가격\'이 45%로 가장 높은 비중을 차지했다.', exVi: 'Theo kết quả khảo sát, giá cả chiếm tỷ trọng cao nhất với 45%.', tone: 'sage' },
        { id: 'w05-3', tag: 'HẠNG 2 & THẤP NHẤT', front: 'Nối mượt hạng 2 và hạng cuối', formula: '그 뒤를 이어 [B]([수치]%)가 나타났으며, [C]은/는 [수치]%에 그쳤다.', note: '~에 그쳤다 / 불과했다 ăn điểm Cấp 5–6 cực tốt!', exKr: '그 뒤를 이어 \'품질\'이 30%를 차지했고, \'디자인\'은 10%에 그쳤다.', exVi: 'Tiếp theo chất lượng chiếm 30%, còn thiết kế chỉ dừng ở 10%.', tone: 'sky' },
        { id: 'w05-4', tag: 'TĂNG ĐỀU / TĂNG VỌT', front: 'Biểu đồ đường đi lên mạnh theo năm', formula: '[연도1] [수치1]에서 [연도2] [수치2](으)로 N배 급증했다.', note: 'Tăng đều: 꾸준히 증가했다 · Tăng gấp đôi: 2배 이상 급증했다.', exKr: '온라인 매출액은 2015년 54조 원에서 2018년 110조 원으로 2배 이상 급증했다.', exVi: 'Doanh thu trực tuyến tăng vọt hơn 2 lần từ 54 lên 110 nghìn tỷ won.', tone: 'honey' },
        { id: 'w05-5', tag: 'ĐỐI CHIẾU 2 NHÓM', front: 'Biểu đồ so sánh 2 nhóm / 2 đường trái chiều', formula: 'A는 감소한 반면에 B는 크게 증가한 것으로 나타났다.', note: 'Từ khóa nối vàng: 반면에 / 이에 반해.', exKr: '컴퓨터 이용률은 55%에서 38%로 감소한 반면에 스마트폰은 62%로 증가했다.', exVi: 'Tỷ lệ dùng PC giảm từ 55% xuống 38%, ngược lại smartphone tăng lên 62%.', tone: 'peach' },
        { id: 'w05-6', tag: 'LUẬT 원고지 SỐ LIỆU', front: 'Cách ghi năm 2025년 và 72% trên giấy ô vuông', formula: '2 chữ số viết chung 1 ô: [20][25][년], [72][%]', note: 'Dấu chấm/phẩy không bao giờ đứng ô đầu dòng mới!', exKr: '2025년에는 1인 가구 비율이 38%로 나타났다.', exVi: 'Năm 2025 tỷ lệ hộ 1 người đạt 38%.', tone: 'lav' },
      ],
      prompts: [
        {
          id: 'p-w05-1', ref: 'TOPIK II · Kỳ 64 · Câu 53 (Mở bài + Biểu đồ)', minC: 120, maxC: 190,
          task: 'Viết phần Mở bài + Mô tả biểu đồ (130–170 chữ) cho dữ liệu Kỳ 64:\n• Chủ đề: 온라인 쇼핑 매출액 변화 (한국 통계청)\n• Tổng doanh thu: 2015년 54조 원 → 2018년 110조 원 (tăng >2 lần)\n• Thiết bị: 컴퓨터 55% → 38% | 스마트폰 45% → 62%',
          sample: '한국 통계청에서 온라인 쇼핑 매출액 변화에 대해 조사한 결과, 전체 매출액은 2015년 54조 원에서 2018년 110조 원으로 2배 이상 크게 증가한 것으로 나타났다. 사용 기기별로 살펴보면 컴퓨터 이용 비중은 55%에서 38%로 감소한 반면에 스마트폰 이용 비중은 45%에서 62%로 크게 상승했다.',
        },
      ],
    },

    'writing-06': {
      isFormal51: false,
      cards: [
        { id: 'w06-1', tag: 'DẪN NGUYÊN NHÂN', front: 'Mở đầu khi hộp Nguyên nhân có 2 ý', formula: '이러한 현상이 나타난 원인으로는 두 가지를 들 수 있다.', note: 'Tự động cộng thêm 30 chữ cực mượt mà chuẩn học thuật!', exKr: '이러한 현상이 나타난 원인으로는 두 가지를 들 수 있다.', exVi: 'Về nguyên nhân dẫn đến hiện tượng này có thể kể ra hai điểm.', tone: 'lav' },
        { id: 'w06-2', tag: 'TRÌNH BÀY 2 NGUYÊN NHÂN', front: 'Ghép 2 gạch đầu dòng nguyên nhân không lặp cấu trúc', formula: '첫째, ~기 때문이다. 둘째, ~에도 그 원인이 있다.', note: 'Đa dạng cấu trúc câu (không lặp lại ~기 때문이다 2 lần liền!).', exKr: '첫째, 취업난이 심화되었기 때문이다. 둘째, 직업교육 강화에도 그 원인이 있다.', exVi: 'Thứ nhất là do khủng hoảng việc làm trầm trọng. Thứ hai cũng do tăng cường đào tạo nghề.', tone: 'sage' },
        { id: 'w06-3', tag: 'ĐỐI SÁCH · NHIỆM VỤ', front: 'Diễn giải hộp 대책 / 과제', formula: '이를 해결하기 위해서는 우선 ~해야 하며 ~도 마련되어야 한다.', note: 'Chuyển cụm danh từ (제도 마련) → động từ (제도를 마련해야 한다).', exKr: '이를 해결하기 위해서는 우선 인식을 개선해야 하며 법적 규제도 강화되어야 한다.', exVi: 'Để giải quyết, trước hết cần cải thiện nhận thức đồng thời siết chặt quy định pháp lý.', tone: 'sky' },
        { id: 'w06-4', tag: 'TRIỂN VỌNG · DỰ BÁO', front: 'Diễn giải hộp 전망 / 예상 (vd: 2030년 60%)', formula: '이러한 추세가 계속된다면 [연도]에는 [수치]할 것으로 전망된다.', note: 'Tăng chạm mốc: ~에 달할/돌파할 것으로 · Giảm còn: ~에 그칠 것으로.', exKr: '이러한 추세가 계속된다면 2030년에는 대학 진학률이 60%에 그칠 것으로 전망된다.', exVi: 'Nếu xu hướng này tiếp diễn, dự báo năm 2030 tỷ lệ vào đại học chỉ còn 60%.', tone: 'honey' },
        { id: 'w06-5', tag: 'HIỆU QUẢ · ẢNH HƯỞNG', front: 'Diễn giải hộp 효과 / 영향', formula: '이를 통해 [효과1]을/를 기대할 수 있으며 [효과2]에도 도움이 된다.', note: 'Dùng cho tác động tích cực (du học sinh, xe đạp, công viên xanh).', exKr: '이를 통해 교통 체증을 줄일 수 있으며 대기 오염 개선에도 큰 효과가 있다.', exVi: 'Qua đó có thể giảm kẹt xe và mang lại hiệu quả lớn trong cải thiện không khí.', tone: 'peach' },
        { id: 'w06-6', tag: 'ƯU · NHƯỢC ĐIỂM', front: 'Diễn giải hộp 장점 / 단점', formula: '장점으로는 ~을/를 꼽을 수 있다. 반면에 ~라는 단점도 지적된다.', note: 'Chuẩn đề 무인 매장 (Kỳ 76) & 키오스크 (Kỳ 56).', exKr: '장점으로는 인건비 절감을 꼽을 수 있다. 반면에 보안 취약이라는 단점도 지적된다.', exVi: 'Ưu điểm là giảm chi phí nhân công. Ngược lại cũng có nhược điểm yếu bảo mật.', tone: 'lav' },
      ],
      prompts: [
        {
          id: 'p-w06-1', ref: 'Câu 53 · Diễn giải Hộp Nguyên nhân + Triển vọng', minC: 90, maxC: 160,
          task: 'Chuyển 2 hộp thông tin sau thành đoạn văn viết chuẩn Câu 53 (100–140 chữ):\n• [원인]: 대졸자의 취업난 심화 / 직업기술교육 강화\n• [전망]: 2030년 대학 진학률 60%',
          sample: '이러한 현상이 나타난 원인으로는 두 가지를 들 수 있다. 첫째, 대졸자의 취업난이 심화되었기 때문이다. 둘째, 직업기술교육의 강화에도 그 원인이 있다. 이러한 추세가 계속된다면 앞으로도 대학 진학률은 계속 감소해 2030년에는 60%에 그칠 것으로 전망된다.',
        },
      ],
    },

    'writing-07': {
      isFormal51: false,
      cards: [
        { id: 'w07-1', tag: 'DẠNG 1 · 현황-원인', front: 'Khung 250–290 chữ phổ biến nhất (Kỳ 64)', formula: 'Mở bài (45자) → Biểu đồ (120자) → 2 Nguyên nhân (100자)', note: 'Chiếm ~40% tổng số đề Câu 53 các năm gần đây.', exKr: '이는 스마트폰 보급 확대와 간편 결제 발달로 인한 것으로 분석된다.', exVi: 'Điều này được phân tích là do phổ cập smartphone và phát triển thanh toán tiện lợi.', tone: 'lav' },
        { id: 'w07-2', tag: 'DẠNG 2 · 현황-원인-방안', front: 'Khung ghép thêm Giải pháp ở cuối bài', formula: 'Mở bài → Biểu đồ → Nguyên nhân (ngắn) → Giải pháp 2 ý', note: 'Gộp 2 nguyên nhân thành 1 câu để dành chữ cho phần Giải pháp!', exKr: '이를 해결하기 위해서는 개인의 실천과 정부의 제도적 지원이 함께 이루어져야 한다.', exVi: 'Để giải quyết cần song hành giữa thực hành cá nhân và hỗ trợ chính sách.', tone: 'sage' },
        { id: 'w07-3', tag: 'DẠNG 3 · 현황-원인-전망', front: 'Khung 4 phần kinh điển (Trang 92 · Kỳ 83)', formula: 'Mở bài → Biểu đồ 2 đường → 2 Nguyên nhân → Dự báo 2030', note: 'Bài mẫu trang 92 sách gốc đạt trọn 30/30 điểm theo đúng khung này.', exKr: '이러한 추세가 이어진다면 2030년에는 1인 가구 비율이 42%를 돌파할 것으로 전망된다.', exVi: 'Nếu xu hướng này tiếp diễn, dự báo năm 2030 tỷ lệ hộ 1 người vượt 42%.', tone: 'sky' },
        { id: 'w07-4', tag: 'DẠNG 4 · 현황-효과', front: 'Khung nêu Hiện trạng + Hiệu quả kỳ vọng (Kỳ 47)', formula: 'Mở bài → Tăng 2 lần → 2 Hiệu quả (~뿐만 아니라 ~에도 효과)', note: 'Phù hợp đề Du học sinh, Không gian xanh, Giao thông công cộng.', exKr: '이를 통해 대학 경쟁력 강화뿐만 아니라 글로벌 인재 확보에도 기여하고 있다.', exVi: 'Qua đó không chỉ tăng sức cạnh tranh đại học mà còn góp phần thu hút nhân tài toàn cầu.', tone: 'honey' },
        { id: 'w07-5', tag: 'DẠNG 5 · 현황-장·단점', front: 'Khung cân bằng Ưu điểm – Nhược điểm (Kỳ 76)', formula: 'Mở bài → Tăng vọt → 장점 꼽을 수 있다 → 반면에 단점 지적된다', note: 'Đảm bảo nêu ĐỦ cả 2 mặt bằng cặp từ nối 반면에.', exKr: '24시간 이용이 가능하다는 장점이 있는 반면에 고령층의 이용이 불편하다는 단점도 있다.', exVi: 'Có ưu điểm dùng 24 giờ, ngược lại có nhược điểm gây bất tiện cho người cao tuổi.', tone: 'peach' },
        { id: 'w07-6', tag: 'CHECKLIST 60 GIÂY C53', front: '4 điều bắt buộc kiểm tra trước khi chốt Câu 53', formula: '1 đoạn · 250–290자 · 0 tiêu đề · 0 ý kiến cá nhân', note: 'Đếm nhanh: 13 đến 15 dòng giấy 원고지 là vùng điểm tối ưu!', exKr: '전체 가구 중 1인 가구가 가장 높은 비중을 차지한 것으로 나타났다.', exVi: 'Trong tổng số hộ gia đình, hộ 1 người chiếm tỷ trọng cao nhất.', tone: 'lav' },
      ],
      prompts: [
        {
          id: 'p-w07-1', ref: 'TOPIK II · Kỳ 83 · Câu 53 Full 200–300자', minC: 200, maxC: 300,
          task: 'Viết hoàn chỉnh bài Câu 53 (200–300 chữ, 1 đoạn, không tiêu đề) về Biến đổi cơ cấu hộ gia đình TP. Inju:\n• Cơ quan: 인주시 | Hộ 1 người: 2015년 27% → 2020년 32% → 2025년 38%\n• Hộ 4 người trở lên: 2015년 28% → 2025년 17%\n• Nguyên nhân: 결혼 연령 상승, 고령화로 인한 독거노인 증가\n• Triển vọng: 2030년 1인 가구 비율 42% 돌파 예상',
          sample: '인주시에서 가구 형태별 비율 변화를 조사한 결과, 1인 가구 비율은 2015년 27%에서 2020년 32%로, 2025년에는 38%로 꾸준히 증가한 것으로 나타났다. 반면에 4인 이상 가구 비율은 2015년 28%에서 2025년 17%로 크게 감소했다. 이러한 현상의 원인으로는 결혼 연령이 상승했을 뿐만 아니라 고령화로 인해 독거노인이 증가했기 때문으로 분석된다. 이러한 추세가 이어진다면 2030년에는 1인 가구 비율이 42%를 돌파할 것으로 전망된다.',
        },
        {
          id: 'p-w07-2', ref: 'TOPIK II · Kỳ 76 · Câu 53 Full 200–300자', minC: 200, maxC: 300,
          task: 'Viết hoàn chỉnh bài Câu 53 (200–300 chữ) về Cửa hàng không nhân viên (무인 매장):\n• Cơ quan: 한국 소비자원 | Số cửa hàng: 2019년 1,200개 → 2023년 4,800개 (tăng 4 lần)\n• Ưu điểm: 24시간 이용 가능, 인건비 절감\n• Nhược điểm: 고령층 이용 불편, 도난 등 보안 취약',
          sample: '한국 소비자원에서 무인 매장 현황에 대해 조사한 결과, 전국 무인 매장 수는 2019년 1,200개에서 2023년 4,800개로 4년 만에 4배나 급증한 것으로 나타났다. 이러한 무인 매장의 장점으로는 소비자가 24시간 편리하게 이용할 수 있으며 업주 입장에서는 인건비를 크게 절감할 수 있다는 점을 꼽을 수 있다. 반면에 기계 조작에 익숙하지 않은 고령층이 이용하기 불편하고 도난 등 보안에 취약하다는 단점도 지적되고 있다.',
        },
      ],
    },

    'writing-08': {
      isFormal51: false,
      cards: [
        { id: 'w08-1', tag: 'ĐỔI ĐUÔI CÂU 54', front: 'Chuyển ~합시다 / ~하세요 / ~거든요 sang 문어체', formula: '~해야 한다 · ~기 때문이다', note: 'Câu 54 tuyệt đối CẤM mệnh lệnh trực tiếp, thỉnh dụ hay -거든요/-잖아요!', exKr: '우리는 환경 보호를 위해 일회용품 사용을 줄여야 한다.', exVi: 'Chúng ta cần giảm sử dụng đồ dùng 1 lần để bảo vệ môi trường.', tone: 'lav' },
        { id: 'w08-2', tag: 'BỎ VIẾT TẮT KHẨU NGỮ', front: 'Chuyển 건 / 게 / 뭘 / 젤 / 근데 sang 문어체', formula: '것은 · 것이 · 무엇을 · 가장 · 그러나', note: 'Viết tắt khẩu ngữ là lỗi bị trừ điểm Ngôn ngữ nhiều nhất.', exKr: '인생에서 가장 중요한 것은 건강과 올바른 가치관이다.', exVi: 'Điều quan trọng nhất trong đời là sức khỏe và giá trị sống đúng đắn.', tone: 'peach' },
        { id: 'w08-3', tag: 'NÂNG CẤP PHÓ TỪ', front: 'Đổi 진짜 / 꽤 / 요즘 / 아까 말했는데', formula: '매우(아주) · 상당히 · 최근(오늘날) · 앞서 언급했듯이', note: 'Cụm 앞서 언급했듯이 (như đã đề cập ở trên) rất được giám khảo ưa chuộng!', exKr: '앞서 언급했듯이 규칙적인 수면은 학습 효율을 매우 높여 준다.', exVi: 'Như đã đề cập ở trên, giấc ngủ điều độ nâng cao hiệu quả học tập rất nhiều.', tone: 'sage' },
        { id: 'w08-4', tag: 'BỎ XƯNG HÔ TRỰC TIẾP', front: 'Thay 여러분 / 당신 / 내 생각엔', formula: '우리 / 개인 / 현대인 · 필자는 ~다고 본다', note: 'Văn nghị luận luôn giữ khoảng cách khách quan học thuật.', exKr: '자신의 적성에 맞는 직업을 신중하게 선택해야 한다.', exVi: 'Cần lựa chọn thận trọng nghề nghiệp phù hợp với sở trường bản thân.', tone: 'sky' },
        { id: 'w08-5', tag: 'TỪ NỐI NÂNG TẦM', front: 'Mở rộng lập luận từ cá nhân lên tầm xã hội', formula: '뿐만 아니라 · 더 나아가 · 이와 동시에', note: 'Tránh lặp lại 그리고 / 그래서 quá nhiều trong bài 700 chữ.', exKr: '독서는 어휘력을 키울 뿐만 아니라 더 나아가 비판적 사고력을 길러 준다.', exVi: 'Đọc sách không chỉ tăng vốn từ mà xa hơn còn rèn tư duy phản biện.', tone: 'honey' },
        { id: 'w08-6', tag: 'TỪ CHỈ THỊ LIÊN KẾT', front: 'Dính chặt câu sau vào câu trước cho mạch lạc', formula: '이러한(những... như vậy) · 이는(điều này) · 이로 인해', note: 'Mỗi đoạn nên có 1–2 từ chỉ thị để ăn trọn 12 điểm Cấu trúc!', exKr: '이러한 문제를 방치할 경우 심각한 사회적 갈등으로 이어질 수 있다.', exVi: 'Nếu bỏ mặc những vấn đề như vậy có thể dẫn tới mâu thuẫn xã hội nghiêm trọng.', tone: 'lav' },
      ],
      prompts: [
        {
          id: 'p-w08-1', ref: 'Câu 54 · Luyện chuyển 4 câu 구어체 → 문어체 (p. 175)', minC: 70, maxC: 180,
          task: 'Chuyển 4 câu văn nói sau sang văn viết học thuật chuẩn Câu 54 (bộ Linter bên dưới sẽ tự kiểm tra lỗi cho bạn!):\n1. 우리 환경 보호합시다.\n2. 근데 단점도 진짜 많아요.\n3. 인생에서 젤 중요한 건 건강이거든요.\n4. 아까 말했는데 운동 안 하면 안 건강해요.',
          sample: '1. 우리는 환경을 보호해야 한다.\n2. 그러나 단점도 매우 많다.\n3. 인생에서 가장 중요한 것은 건강이기 때문이다.\n4. 앞서 언급했듯이 운동을 하지 않으면 건강해질 수 없다.',
        },
      ],
    },

    'writing-09': {
      isFormal51: false,
      cards: [
        { id: 'w09-1', tag: 'ĐOẠN VẤN ĐỀ (문제점)', front: 'Cấu trúc 1 đoạn 180 chữ nêu Vấn đề', formula: '여러 문제점이 발생한다 → 우선 ~ → 뿐만 아니라 ~ → 초래한다', note: 'Chia 2 tầng: tác hại cá nhân + tác hại xã hội.', exKr: '이처럼 스마트폰 남용은 개인의 건강은 물론 사회적 유대감마저 약화시킨다.', exVi: 'Như vậy lạm dụng smartphone làm suy yếu cả sức khỏe cá nhân lẫn gắn kết xã hội.', tone: 'peach' },
        { id: 'w09-2', tag: 'ĐOẠN NGUYÊN NHÂN (원인)', front: 'Cấu trúc 1 đoạn 180 chữ nêu Nguyên nhân', formula: '원인은 크게 두 가지로 볼 수 있다 → 첫째 ~기 때문이다 → 둘째 ~는 점도 원인이다', note: 'Chốt đoạn bằng 결국 이러한 요인들이 맞물려...', exKr: '의사소통이 잘 안 되는 원인은 크게 두 가지로 볼 수 있다.', exVi: 'Nguyên nhân giao tiếp kém có thể chia thành hai điểm lớn.', tone: 'sky' },
        { id: 'w09-3', tag: 'ĐOẠN GIẢI PHÁP (방안)', front: 'Công thức 2 tầng giải pháp ăn điểm Cấp 6', formula: '개인적 차원에서는 ~해야 한다 · 동시에 정부와 사회는 ~을/를 마련해야 한다', note: 'Tầng 1 Cá nhân + Tầng 2 Chính phủ/Xã hội = luôn đủ 200 chữ sâu sắc!', exKr: '개인의 실천과 제도적 뒷받침이 병행될 때 비로소 해결될 수 있다.', exVi: 'Khi thực hành cá nhân và hỗ trợ thể chế song hành thì mới giải quyết được.', tone: 'sage' },
        { id: 'w09-4', tag: 'ĐOẠN VÍ DỤ (예·경우)', front: 'Mở rộng đoạn văn bằng ví dụ cụ thể', formula: '예를 들어 ~할 때 ~하는 경우가 있다 · 또한 ~할 때도 마찬가지이다', note: 'Giúp kéo dài đoạn văn tự nhiên thêm 70–90 chữ không bị rỗng ý.', exKr: '예를 들어 실패한 친구를 위로할 때 따뜻한 격려가 큰 힘이 되는 경우가 있다.', exVi: 'Ví dụ khi an ủi bạn thất bại, lời động viên ấm áp trở thành sức mạnh lớn.', tone: 'honey' },
        { id: 'w09-5', tag: 'ĐOẠN ĐIỀU KIỆN (조건)', front: 'Nêu điều kiện tiên quyết để đạt mục tiêu', formula: '무엇보다 ~이/가 전제되어야 한다 · ~하지 않는 한 어렵다', note: 'Cấu trúc ~하지 않는 한 (chừng nào chưa...) rất ghi điểm Cấp 5–6!', exKr: '근본적인 원인을 해결하지 않는 한 같은 문제는 계속 반복된다.', exVi: 'Chừng nào chưa giải quyết nguyên nhân gốc rễ thì vấn đề vẫn tiếp diễn.', tone: 'lav' },
        { id: 'w09-6', tag: 'ĐOẠN VAI TRÒ (역할)', front: 'Nêu vai trò của gia đình / xã hội / giáo dục', formula: '~는 데 길잡이가 되어 주어야 한다 · 안전한 환경을 조성할 책임이 있다', note: 'Tủ cho các đề Thanh thiếu niên (Kỳ 64), Giáo dục, Môi trường.', exKr: '어른과 사회는 청소년이 안전하게 성장할 환경을 조성할 책임이 있다.', exVi: 'Người lớn và xã hội có trách nhiệm tạo dựng môi trường cho thanh thiếu niên trưởng thành an toàn.', tone: 'sage' },
      ],
      prompts: [
        {
          id: 'p-w09-1', ref: 'TOPIK II · Kỳ 52 · Viết 1 Đoạn Giải pháp (170–210자)', minC: 160, maxC: 230,
          task: 'Viết 1 đoạn văn (170–210 chữ) trả lời ý 3 của Đề Kỳ 52:\n"의사소통을 원활하게 하기 위해서는 어떤 노력이 필요한가?"\n(Gợi ý: Lắng nghe 경청 + đồng cảm 공감 + diễn đạt rõ ràng tôn trọng)',
          sample: '원활한 의사소통을 이루기 위해서는 서로의 노력이 필요하다. 먼저 상대방의 이야기를 끝까지 주의 깊게 듣는 경청의 태도를 가져야 한다. 자신의 생각만 강요하기보다 상대의 감정과 입장을 공감하려는 자세가 중요하다. 또한 자신의 의견을 전달할 때도 감정적으로 말하기보다 명확하고 존중하는 표현을 사용해야 한다. 이처럼 배려와 공감을 바탕으로 대화할 때 비로소 진정한 소통이 이루어질 수 있다.',
        },
      ],
    },

    'writing-10': {
      isFormal51: false,
      cards: [
        { id: 'w10-1', tag: 'MỞ BÀI 1 · BỐI CẢNH', front: 'Mở bài kiểu Hiện tượng thời đại (dùng cho 80% đề)', formula: '오늘날 [현상]이/가 심화되면서 [주제]에 대한 관심이 높아지고 있다.', note: 'Tuyệt đối KHÔNG chép lại nguyên văn câu dẫn của đề bài!', exKr: '오늘날 개인주의가 심화되면서 이웃과의 소통과 나눔의 중요성이 커지고 있다.', exVi: 'Ngày nay khi chủ nghĩa cá nhân sâu sắc hơn, tầm quan trọng của giao tiếp và sẻ chia tăng lên.', tone: 'lav' },
        { id: 'w10-2', tag: 'MỞ BÀI 2 · ĐỊNH NGHĨA', front: 'Mở bài kiểu Định nghĩa từ khóa (trang 215)', formula: '\'[N]\'이란 ~하는 것을 말한다. 이러한 [N]은/는 ~', note: 'Cực hợp đề trừu tượng: 창의력, 소통, 나눔, 행복, 칭찬.', exKr: '\'나눔\'이란 자신이 가진 것을 도움이 필요한 사람에게 베푸는 것을 말한다.', exVi: '"Sẻ chia" là việc trao đi thứ mình có cho người đang cần giúp đỡ.', tone: 'sky' },
        { id: 'w10-3', tag: 'MỞ BÀI 3 · TỤC NGỮ', front: 'Mở bài trích dẫn tục ngữ / danh ngôn (Cấp 6)', formula: '\'[속담]\'라는 말이 있듯이 [주제]은/는 ~한 의미를 지닌다.', note: 'Tục ngữ dễ dùng: 시작이 반이다, 칭찬은 고래도 춤추게 한다, 콩 한쪽도 나누어 먹는다.', exKr: '\'칭찬은 고래도 춤추게 한다\'라는 말이 있듯이 칭찬은 큰 힘을 가지고 있다.', exVi: 'Như câu nói "lời khen khiến cá voi cũng nhảy múa", lời khen có sức mạnh lớn.', tone: 'honey' },
        { id: 'w10-4', tag: 'ĐOẠN TẦM QUAN TRỌNG', front: 'Kỹ thuật phản chứng tăng điểm tư duy', formula: '만약 [N]이/가 없다면 ~게 될 것이므로 그 가치는 매우 크다.', note: 'Sau khi nêu 2 lợi ích, thêm 1 câu giả định "Nếu không có N thì..."!', exKr: '만약 창의력이 없다면 사회는 변화에 대응하지 못하고 정체될 것이다.', exVi: 'Nếu không có sáng tạo, xã hội sẽ không ứng phó được biến đổi và rơi vào trì trệ.', tone: 'sage' },
        { id: 'w10-5', tag: 'TÁN THÀNH · PHẢN ĐỐI', front: 'Lập luận nhượng bộ trước → khẳng định lập trường sau', formula: '물론 ~라는 주장에도 일리가 있다. 그러나 ~을/를 고려할 때 필자는 ~에 동의한다.', note: 'Cấu trúc thuyết phục nhất cho đề 찬반 (Kỳ 60 Giáo dục sớm).', exKr: '물론 조기 교육이 학습 능력을 높인다는 주장에도 일리가 있다. 그러나 부작용을 고려할 때 신중해야 한다.', exVi: 'Dĩ nhiên ý kiến giáo dục sớm tăng năng lực học cũng có lý. Tuy nhiên xét tác hại thì cần thận trọng.', tone: 'peach' },
        { id: 'w10-6', tag: 'KẾT BÀI CHỐT HẠ', front: 'Kết bài gọn 60 chữ hướng tới tương lai', formula: '이러한 노력이 이어진다면 더욱 건강하고 지속 가능한 사회로 나아갈 수 있을 것이다.', note: 'Không viết thêm ý hoàn toàn mới ở Kết bài!', exKr: '결국 개인의 올바른 인식과 사회적 지원이 함께할 때 진정한 발전이 이루어질 것이다.', exVi: 'Cuối cùng khi nhận thức đúng của cá nhân và hỗ trợ xã hội song hành, phát triển đích thực mới thành.', tone: 'lav' },
      ],
      prompts: [
        {
          id: 'p-w10-1', ref: 'Câu 54 · Luyện Mở bài + Lập luận Tán thành/Phản đối (150–210자)', minC: 140, maxC: 230,
          task: 'Viết Mở bài (kiểu Bối cảnh hoặc Định nghĩa) + 1 đoạn nêu quan điểm của bạn về Giáo dục sớm (조기 교육 — Kỳ 60), có dùng cấu trúc nhượng bộ "물론 ~에도 일리가 있다. 그러나 ~":',
          sample: '오늘날 치열한 입시 경쟁 속에서 조기 교육에 대한 관심이 날로 높아지고 있다. 물론 조기 교육이 아이의 잠재력을 일찍 발견하고 학습 능력을 키우는 데 도움이 된다는 주장에도 일리가 있다. 그러나 아이의 발달 단계를 무시한 지나친 선행 학습은 과도한 스트레스와 학습 흥미 저하를 초래하므로 신중하게 접근해야 한다.',
        },
      ],
    },

    'writing-11': {
      isFormal51: false,
      cards: [
        { id: 'w11-1', tag: 'PHÂN BỔ 650 CHỮ', front: 'Tỷ lệ số chữ vàng cho 4 đoạn Câu 54', formula: 'Mở 90자 · Thân 1 180자 · Thân 2 180자 · Thân 3+Kết 200자', note: 'Tổng 650 chữ = đúng tâm vùng điểm tối đa 600–700자!', exKr: '이처럼 세 가지 관점에서 문제를 체계적으로 살펴볼 필요가 있다.', exVi: 'Như vậy cần xem xét vấn đề một cách hệ thống từ ba góc độ.', tone: 'lav' },
        { id: 'w11-2', tag: 'DẠNG N의 중요성', front: 'Khung bài Kỳ 52 (Giao tiếp), Kỳ 64 (Thanh thiếu niên), Kỳ 83 (Sáng tạo)', formula: 'Định nghĩa/Bối cảnh → 2 Lý do quan trọng → Khó khăn hiện tại → Giải pháp 2 tầng', note: 'Trả lời sát từng câu hỏi nhỏ theo đúng thứ tự đề ra!', exKr: '창의력은 빠르게 변화하는 AI 시대에 인간만의 고유한 경쟁력이 된다.', exVi: 'Sáng tạo trở thành lợi thế cạnh tranh riêng có của con người trong kỷ nguyên AI biến đổi nhanh.', tone: 'sage' },
        { id: 'w11-3', tag: 'DẠNG N의 양면성', front: 'Khung bài Kỳ 47 (Lời khen), Kỳ 60 (Giáo dục sớm), Kỳ 76 (AI)', formula: 'Tục ngữ/Bối cảnh → Mặt tích cực (순기능) → Mặt tiêu cực (역기능) → Cách dùng cân bằng', note: 'Dùng cặp từ Hán-Hàn 순기능 ↔ 역기능 ăn điểm Cấp 6!', exKr: '기술의 순기능을 누리되 역기능을 최소화하는 균형 잡힌 태도가 필요하다.', exVi: 'Cần thái độ cân bằng tận hưởng mặt tích cực và giảm thiểu tác hại của công nghệ.', tone: 'peach' },
        { id: 'w11-4', tag: 'DẠNG N의 문제점', front: 'Khung bài Kỳ 63 (Quá tiêu dùng), Kỳ 96 (Suy giảm tập trung)', formula: 'Hiện tượng → 2 Nguyên nhân sâu xa → Hậu quả cá nhân & XH → Giải pháp Cá nhân + Nhà nước', note: 'Thân 3 luôn tách 2 tầng: 개인적 차원 + 사회적·제도적 차원.', exKr: '집중력 저하는 학습 효율을 떨어뜨릴 뿐만 아니라 문해력 약화로 이어진다.', exVi: 'Suy giảm tập trung không chỉ giảm hiệu suất học mà còn dẫn tới suy yếu năng lực đọc hiểu.', tone: 'sky' },
        { id: 'w11-5', tag: 'CHỐNG LẶP TỪ', front: '3 cặp từ đồng nghĩa học thuật thay thế nhau trong bài 700자', formula: '중요하다 ↔ 필수적이다 · 문제 ↔ 부작용 · 노력 ↔ 실천', note: 'Đa dạng hóa từ vựng giúp bứt phá điểm Ngôn ngữ (26đ)!', exKr: '환경 보호는 이제 선택이 아니라 우리 모두에게 필수적인 과제이다.', exVi: 'Bảo vệ môi trường nay không còn là lựa chọn mà là nhiệm vụ thiết yếu của tất cả chúng ta.', tone: 'honey' },
        { id: 'w11-6', tag: 'SOÁT LỖI 3 PHÚT CUỐI', front: 'Checklist 4 lỗi tuyệt đối không để sót ở Câu 54', formula: '① Đủ 600–700자 ② Đủ 3 ý hỏi ③ 0 đuôi văn nói ④ 0 tiêu đề', note: 'Thiếu dưới 600 chữ bị trừ điểm rất nặng theo thang điểm NIIED.', exKr: '이러한 노력이 꾸준히 이어진다면 더욱 성숙한 사회를 이룰 수 있을 것이다.', exVi: 'Nếu nỗ lực này tiếp nối bền bỉ, chúng ta sẽ đạt được một xã hội trưởng thành hơn.', tone: 'lav' },
      ],
      prompts: [
        {
          id: 'p-w11-1', ref: 'TOPIK II · Kỳ 47 · Câu 54 Full 600–700자 (Tính 2 mặt của Lời khen)', minC: 600, maxC: 700,
          task: 'Viết bài nghị luận hoàn chỉnh 600–700 chữ (4 đoạn, KHÔNG viết tiêu đề) cho Đề thi thật Kỳ 47:\nChủ đề: 칭찬의 양면성 (Tính 2 mặt của lời khen)\n① 칭찬이 미치는 긍정적인 영향은 무엇인가?\n② 칭찬이 가져올 수 있는 부정적인 영향은 무엇인가?\n③ 효과적인 칭찬의 방법은 무엇인가?',
          sample: '‘칭찬은 고래도 춤추게 한다’라는 말이 있듯이 칭찬은 사람의 마음을 움직이는 큰 힘을 가지고 있다. 그러나 칭찬이 언제나 긍정적인 결과만을 가져오는 것은 아니므로 그 양면성을 정확히 이해할 필요가 있다.\n\n우선 칭찬은 상대방에게 자신감과 동기를 부여한다는 긍정적인 영향이 있다. 누군가 자신의 노력을 인정해 줄 때 사람은 큰 보람을 느끼며 더 잘하고 싶은 의욕이 생긴다. 예를 들어 아이가 어려운 문제를 풀었을 때 진심으로 칭찬해 주면 학습에 대한 흥미가 높아지고 새로운 일에도 적극적으로 도전하게 된다. 이처럼 적절한 칭찬은 개인의 잠재력을 끌어내는 원동력이 된다.\n\n반면에 지나치거나 잘못된 칭찬은 오히려 부정적인 결과를 초래할 수 있다. 결과만을 강조하며 무조건 칭찬할 경우, 칭찬을 받는 사람은 타인의 평가에 지나치게 의존하게 된다. 뿐만 아니라 실패해서 칭찬을 잃을까 봐 두려워 어려운 과제를 피하려는 소극적인 태도를 보이기도 한다. 또한 근거 없는 과장된 칭찬은 진정성이 떨어져 오히려 상대방과의 신뢰를 해칠 수 있다.\n\n따라서 효과적인 칭찬을 하기 위해서는 몇 가지 원칙을 지켜야 한다. 첫째, 결과보다는 그 과정에서 보여 준 노력과 성실함을 구체적으로 칭찬해야 한다. 둘째, 막연한 말보다 사실에 근거해 진심을 담아 표현하는 것이 중요하다. 이처럼 과정 중심의 진정성 있는 칭찬을 실천할 때 비로소 칭찬은 상대방의 진정한 성장을 돕는 가장 따뜻한 힘이 될 것이다.',
        },
        {
          id: 'p-w11-2', ref: 'TOPIK II · Kỳ 96 · Câu 54 Full 600–700자 (Suy giảm tập trung)', minC: 600, maxC: 700,
          task: 'Viết bài nghị luận 600–700 chữ cho Đề thi thật Kỳ 96:\nChủ đề: 현대인의 집중력 저하 (Suy giảm tập trung của người hiện đại)\n① 현대인의 집중력이 떨어지는 원인은 무엇인가?\n② 집중력 저하로 인해 발생하는 문제점은 무엇인가?\n③ 집중력을 회복하기 위한 해결 방안은 무엇인가?',
          sample: '디지털 기기와 짧은 영상 콘텐츠가 일상화된 오늘날, 많은 현대인들이 한 가지 일에 오래 몰두하지 못하는 집중력 저하 문제를 겪고 있다. 이러한 현상의 원인과 문제점을 살펴보고 극복 방안을 모색해야 한다.\n\n현대인의 집중력이 떨어지는 원인은 크게 두 가지로 볼 수 있다. 첫째, 스마트폰 알림과 짧은 영상에 지속적으로 노출되면서 뇌가 강한 자극에만 반응하도록 길들여졌기 때문이다. 둘째, 여러 업무를 동시에 처리하는 멀티태스킹 환경과 만성적인 수면 부족 역시 뇌의 피로를 누적시켜 깊은 사고를 방해하는 주요 요인으로 작용한다.\n\n집중력이 저하되면 개인과 사회 모두에 심각한 문제가 발생한다. 우선 학습 능력과 업무 효율이 크게 떨어져 같은 일을 처리하는 데 더 많은 시간과 에너지를 소모하게 된다. 더 나아가 긴 글을 읽고 비판적으로 사고하는 문해력이 약화되어 가짜 뉴스나 단편적인 정보에 쉽게 휘둘리는 사회적 부작용으로 이어질 수 있다.\n\n이를 극복하기 위해서는 생활 습관의 변화와 환경 개선이 병행되어야 한다. 먼저 개인은 업무나 학습 시간에 스마트폰 알림을 끄고 일정 시간 동안 한 가지 일에만 몰입하는 훈련을 실천해야 한다. 또한 독서나 명상, 규칙적인 수면을 통해 뇌에 충분한 휴식을 주는 것도 효과적이다. 이와 함께 학교와 사회에서도 디지털 과의존을 예방하는 교육을 강화한다면 현대인들은 다시 깊이 생각하는 힘을 되찾을 수 있을 것이다.',
        },
      ],
    },

    'writing-12': {
      isFormal51: false,
      cards: [
        { id: 'w12-1', tag: 'PHÂN BỔ 50 PHÚT', front: 'Thời gian chuẩn vàng cho cả 4 câu Viết', formula: 'C51 (5p) · C52 (5p) · C53 (10p) · C54 (27p + 3p soát)', note: 'Tuyệt đối không dành quá 10 phút cho C51+C52!', exKr: '정해진 시간 안에 네 유형을 균형 있게 완성하는 것이 고득점의 핵심이다.', exVi: 'Hoàn thành cân bằng 4 dạng bài trong thời gian quy định là cốt lõi đạt điểm cao.', tone: 'lav' },
        { id: 'w12-2', tag: 'MỐC ĐIỂM CẤP 4–6', front: 'Chiến lược ăn điểm thực tế từng câu', formula: 'C51 (8–10đ) + C52 (8–10đ) + C53 (24–28đ) + C54 (30–40đ) = 70–88đ!', note: 'Giữ chắc C51–53 (45/50đ) là bạn đã nắm chắc Cấp 4–5!', exKr: '51번부터 53번까지 실수를 줄이면 안정적인 고득점을 확보할 수 있다.', exVi: 'Giảm sai sót từ câu 51 đến 53 sẽ đảm bảo điểm cao ổn định.', tone: 'sage' },
        { id: 'w12-3', tag: 'NHỊP ĐIỆU CÂU 53', front: 'Bắt đầu Câu 53 không bao giờ bị khựng', formula: '[기관]에서 [대상]을/를 대상으로 [주제]에 대해 조사한 결과...', note: 'Viết 1 mạch 14 dòng, đủ 100% số liệu & gạch đầu dòng.', exKr: '인주시에서 자전거 이용자 변화를 조사한 결과, 이용자 수가 2배 이상 급증했다.', exVi: 'Kết quả TP. Inju khảo sát biến đổi người dùng xe đạp cho thấy số người tăng hơn 2 lần.', tone: 'sky' },
        { id: 'w12-4', tag: 'LẬP DÀN Ý 4 PHÚT C54', front: 'Ghi nháp 6 từ khóa trước khi đặt bút vào giấy 원고지', formula: 'Ý hỏi 1 (2 từ khóa) · Ý hỏi 2 (2 từ khóa) · Ý hỏi 3 (Cá nhân + XH)', note: 'Lập dàn ý 4 phút giúp viết 650 chữ thẳng mạch không phải tẩy xóa!', exKr: '체계적인 개요를 먼저 작성하면 글의 논리성과 통일성이 크게 높아진다.', exVi: 'Lập dàn ý có hệ thống trước sẽ nâng cao rõ rệt tính logic và thống nhất của bài viết.', tone: 'honey' },
        { id: 'w12-5', tag: 'CẤM KỴ PHÒNG THI', front: '3 lỗi khiến mất ngay 10–15 điểm', formula: '① Viết tiêu đề ② Chép nguyên đề bài ③ Dùng văn nói 해요/거든요', note: 'Kiểm tra 3 lỗi này trong 3 phút soát bài cuối cùng.', exKr: '구어체 표현과 띄어쓰기 오류를 점검하면 언어 점수를 크게 올릴 수 있다.', exVi: 'Kiểm tra lỗi văn nói và cách khoảng giúp tăng mạnh điểm ngôn ngữ.', tone: 'peach' },
        { id: 'w12-6', tag: 'CÂU KẾT VẠN NĂNG', front: 'Câu kết bài dự phòng khi chỉ còn 2 phút', formula: '따라서 개인의 꾸준한 실천과 사회적 지원이 병행되어야 할 것이다.', note: 'Ngắn gọn, chuẩn văn viết Cấp 6, khớp 95% mọi chủ đề Câu 54!', exKr: '따라서 개인의 꾸준한 실천과 사회적 지원이 병행되어야 할 것이다.', exVi: 'Do đó sự thực hành bền bỉ của cá nhân và hỗ trợ xã hội cần tiến hành song song.', tone: 'lav' },
      ],
      prompts: [
        {
          id: 'p-w12-1', ref: 'Đề Thi Thử Số 2 · Kỳ 60 · Câu 53 (200–300자)', minC: 200, maxC: 300,
          task: 'Bấm giờ 10 phút viết Câu 53 — Người dùng xe đạp TP. Inju (Kỳ 60):\n• Cơ quan: 인주시 | Số người dùng: 2014년 5만 명 → 2018년 12만 명\n• Nguyên nhân: 자전거 도로 확충, 건강 관심 증가\n• Mục đích: 여가용 70% → 55% | 출퇴근용 30% → 45%',
          sample: '인주시에서 자전거 이용자 변화를 조사한 결과, 이용자 수는 2014년 5만 명에서 2018년 12만 명으로 2배 이상 급증한 것으로 나타났다. 이러한 증가의 원인으로는 자전거 도로가 확충되었을 뿐만 아니라 건강에 대한 시민들의 관심이 높아졌기 때문이다. 이용 목적을 살펴보면 여가용 비율은 70%에서 55%로 줄어든 반면에 출퇴근용 비율은 30%에서 45%로 크게 증가했다.',
        },
        {
          id: 'p-w12-2', ref: 'Đề Thi Thử Số 1 · Kỳ 83 · Câu 54 Full (600–700자)', minC: 600, maxC: 700,
          task: 'Bấm giờ 30 phút viết Câu 54 — Tầm quan trọng của Sáng tạo (창의력의 중요성 — Kỳ 83):\n① 현대 사회에서 창의력이 왜 필요한가?\n② 기존 사고방식에만 머물 때 생기는 문제는 무엇인가?\n③ 창의력을 키우기 위해 어떤 노력이 필요한가?',
          sample: '인공지능과 디지털 기술이 빠르게 발전하는 오늘날, 기존의 지식을 단순히 암기하는 능력보다 새로운 관점으로 문제를 해결하는 창의력의 중요성이 날로 커지고 있다. 창의력이 필요한 이유와 부족할 때의 문제점, 그리고 이를 기르기 위한 방안을 살펴보고자 한다.\n\n현대 사회에서 창의력이 필수적인 이유는 급변하는 환경에 유연하게 대응할 수 있게 해 주기 때문이다. 단순 반복적인 업무는 점차 기계가 대체하고 있는 반면에, 독창적인 아이디어를 창출하고 새로운 가치를 만들어 내는 일은 여전히 인간 고유의 영역으로 남아 있다. 따라서 창의력은 개인의 경쟁력을 높일 뿐만 아니라 국가와 사회의 지속 가능한 발전을 이끄는 핵심 원동력이 된다.\n\n반면에 기존의 사고방식에만 안주하고 창의력이 부족할 경우 심각한 한계에 부딪히게 된다. 변화하는 시대 흐름을 읽지 못해 새로운 기회를 놓치기 쉬우며, 예상치 못한 사회 문제가 발생했을 때 효과적인 해법을 찾지 못하고 정체될 수 있다. 이는 결국 개인의 성장을 가로막고 조직 전체의 혁신 역량을 약화시키는 결과를 초래한다.\n\n그러므로 창의력을 키우기 위해서는 개인과 교육 현장의 노력이 병행되어야 한다. 먼저 개인은 일상에서 당연하게 여기던 것에 질문을 던지고 다양한 분야의 독서와 경험을 통해 사고의 폭을 넓혀야 한다. 동시에 학교와 사회는 정답만을 강요하는 주입식 교육에서 벗어나 실패를 두려워하지 않고 자유롭게 도전할 수 있는 환경을 조성해야 할 것이다.',
        },
      ],
    },
  };

  // Realtime TOPIK II Writing Linter (catches spoken Korean, contractions & double passives)
  const ACADEMIC_RULES = [
    { re: /(해요|어요|아요|예요|이에요|네요|군요|거든요|잖아요|할게요|할래요)(?=[\s.,!?]|$)/g, msg: 'Phát hiện đuôi văn nói (-아/어요, -거든요, -잖아요) → Đổi sang văn viết -는다/ㄴ다/다 hoặc -기 때문이다!' },
    { re: /(습니다|습니까|ㅂ니다|ㅂ니까|하십시오|세요)(?=[\s.,!?]|$)/g, msg: 'Câu 52–54 dùng văn viết -는다/ㄴ다/다 (không dùng đuôi -습니다/-세요 của Câu 51)!' },
    { re: /(합시다|봅시다|갑시다)(?=[\s.,!?]|$)/g, msg: 'Không dùng thỉnh dụ -ㅂ시다 trong nghị luận → Đổi sang -아야/어야 한다!' },
    { re: /(^|\s)(근데|진짜|젤|너무|아까|좀|되게)(?=\s|$)/g, msg: 'Từ khẩu ngữ (근데/진짜/젤/너무/좀) → Đổi sang 그러나 · 매우 · 가장 · 지나치게 · 조금!' },
    { re: /(^|\s)(건|게|뭘|이번엔)(?=\s|$)/g, msg: 'Từ viết tắt văn nói (건/게/뭘/이번엔) → Viết đầy đủ 것은 · 것이 · 무엇을 · 이번에는!' },
    { re: /(^|\s)(여러분|당신)(?=[\s.,!?]|$)/g, msg: 'Không xưng hô trực tiếp (여러분/당신) trong Câu 54 → Đổi sang 우리 / 개인 / 현대인!' },
    { re: /(되어지|려지|혀지|여지)/g, msg: 'Cảnh báo lỗi Bị động kép (이중 피동: ~되어지다/~려지다) → Bỏ -어지다, chỉ dùng ~되다/~리다!' },
  ];

  const FORMAL51_RULES = [
    { re: /(해요|어요|아요|예요|이에요|네요|거든요|잖아요)(?=[\s.,!?]|$)/g, msg: 'Câu 51 ưu tiên đuôi trang trọng (-습니다/-ㅂ니다/-습니까?/-주시기 바랍니다) thay cho -아/어요!' },
    { re: /(한다|된다|이다|있다|없다)\./g, msg: 'Câu 51 dùng văn phong thực dụng (-습니다/-ㅂ니다), KHÔNG dùng đuôi -는다/ㄴ다/다 của Câu 52–54!' },
  ];

  function readJson(k, fb) {
    try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch { return fb; }
  }
  function writeJson(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch {}
  }
  function escapeHtml(s) {
    return String(s || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function speakKr(text, btn) {
    if (window.TOPIK_TTS && typeof window.TOPIK_TTS.speak === 'function') window.TOPIK_TTS.speak(text, btn);
  }

  function lintText(text, isFormal51) {
    const warnings = [];
    const rules = isFormal51 ? FORMAL51_RULES : ACADEMIC_RULES;
    rules.forEach((rule) => {
      const m = text.match(rule.re);
      if (m && m.length) {
        const sampleHit = Array.from(new Set(m.map((x) => x.trim()))).slice(0, 3).join(', ');
        warnings.push(`<code>${escapeHtml(sampleHit)}</code> — ${rule.msg}`);
      }
    });
    return warnings;
  }

  function renderWongojiCells(text, minCells) {
    // Render authentic 20-cell/row Korean 원고지 grid with paragraph indenting
    const cells = [];
    const paragraphs = text ? text.split(/\n+/) : [''];
    paragraphs.forEach((para, pIdx) => {
      if (pIdx > 0) {
        // Pad previous line to multiple of 20
        while (cells.length % 20 !== 0) cells.push({ ch: '', empty: true });
      }
      if (para.length > 0) {
        // Paragraph indent: 1 empty box at start of each paragraph (TOPIK rule!)
        cells.push({ ch: '', indent: true });
      }
      for (const ch of Array.from(para)) {
        if (ch === ' ' && cells.length % 20 === 0) continue; // Rule: no leading space on wrapped line
        cells.push({ ch, punct: /[.,?!]/.test(ch) });
      }
    });
    const targetLen = Math.max(minCells, Math.ceil(Math.max(cells.length, 40) / 20) * 20);
    while (cells.length < targetLen) cells.push({ ch: '', empty: true });

    let rowsHtml = '';
    for (let i = 0; i < cells.length; i += 20) {
      const rowNum = i / 20 + 1;
      const slice = cells.slice(i, i + 20);
      const cols = slice
        .map((c) => {
          const cls = c.indent ? 'wg-cell is-indent' : c.punct ? 'wg-cell is-punct' : 'wg-cell';
          return `<span class="${cls}">${c.ch === ' ' ? '' : escapeHtml(c.ch)}</span>`;
        })
        .join('');
      rowsHtml += `<div class="wg-row"><span class="wg-rnum">${rowNum * 20}</span>${cols}</div>`;
    }
    return rowsHtml;
  }

  function mountWritingStudio() {
    const host = document.getElementById('writingPracticeStudio');
    if (!host) return;
    const lessonId = document.body.dataset.lessonId || '';
    const deck = WRITING_DECKS[lessonId];
    if (!deck) return;

    let knownSet = new Set(readJson(STORAGE_KNOWN_WR, []));
    let drafts = readJson(STORAGE_DRAFTS, {});
    let mode = 'cards'; // 'cards' | 'wongoji' | 'wall'
    let onlyUnknown = false;
    let cardIdx = 0;
    let promptIdx = 0;
    let showSample = false;

    function getFilteredCards() {
      const list = onlyUnknown ? deck.cards.filter((c) => !knownSet.has(c.id)) : deck.cards;
      return list.length ? list : deck.cards;
    }

    function updateWongojiLive() {
      const ta = host.querySelector('#wgTextarea');
      const grid = host.querySelector('#wgGridPreview');
      const countEl = host.querySelector('#wgCharBadge');
      const lintEl = host.querySelector('#wgLintBox');
      if (!ta || !grid || !countEl || !lintEl) return;

      const p = deck.prompts[promptIdx];
      const val = ta.value;
      drafts[p.id] = val;
      writeJson(STORAGE_DRAFTS, drafts);

      // TOPIK counts characters including spaces (excluding newlines)
      const charCount = val.replace(/\r?\n/g, '').length;
      const inRange = charCount >= p.minC && charCount <= p.maxC;
      const overMax = charCount > p.maxC;
      countEl.textContent = `${charCount} / ${p.minC}–${p.maxC}자`;
      countEl.className = `wg-count-badge ${inRange ? 'is-good' : overMax ? 'is-over' : ''}`;

      const minGridCells = p.maxC >= 600 ? 140 : p.maxC >= 200 ? 100 : 60;
      grid.innerHTML = renderWongojiCells(val, minGridCells);

      const warnings = lintText(val, deck.isFormal51);
      if (warnings.length) {
        lintEl.innerHTML = `<div class="wg-lint warn"><strong>⚠️ Cảnh báo lỗi văn phong (${warnings.length}):</strong><ul>${warnings.map((w) => `<li>${w}</li>`).join('')}</ul></div>`;
      } else if (charCount >= 15) {
        lintEl.innerHTML = `<div class="wg-lint ok">✅ Không phát hiện lỗi văn nói (구어체) hay bị động kép! ${inRange ? 'Số chữ đang nằm đúng vùng chuẩn TOPIK II.' : charCount < p.minC ? `Cần viết thêm ít nhất ${p.minC - charCount} chữ nữa.` : `Vượt ${charCount - p.maxC} chữ — nên rút gọn bớt.`}</div>`;
      } else {
        lintEl.innerHTML = `<div class="wg-lint idle">💡 Nhập câu trả lời tiếng Hàn vào ô trên để xem hiển thị trên lưới giấy ô vuông <strong>원고지 (20 ô/dòng)</strong> và tự động kiểm tra lỗi văn nói realtime.</div>`;
      }
    }

    function render() {
      const knownCount = deck.cards.filter((c) => knownSet.has(c.id)).length;
      let bodyHtml = '';

      if (mode === 'cards') {
        const list = getFilteredCards();
        if (cardIdx >= list.length) cardIdx = 0;
        const c = list[cardIdx];
        const isKnown = knownSet.has(c.id);
        bodyHtml = `
          <div class="vc-deck-wrap">
            <div class="vc-scene" id="wrScene">
              <div class="vc-card3d" id="wrCard3d">
                <div class="vc-face vc-face-front" style="background:linear-gradient(155deg,var(--pastel-lavender-bg) 0%,var(--bg-card) 60%,var(--pastel-sky-bg) 100%);border-color:var(--pastel-lavender-bd);">
                  <div class="vc-face-top">
                    <span class="vc-day-tag" style="color:var(--violet);">${escapeHtml(c.tag)}</span>
                    <span class="vc-counter">${cardIdx + 1} / ${list.length}</span>
                  </div>
                  <div class="vc-word-center">
                    <div class="vc-kr-word" style="font-size:23px;">${escapeHtml(c.front)}</div>
                    <span class="vc-hanja-hint">Nhấn thẻ hoặc phím Space để lật xem công thức chuẩn</span>
                  </div>
                  <div class="vc-flip-hint">✍️ Công thức Viết TOPIK II · Chủ động nhớ trước khi lật</div>
                </div>
                <div class="vc-face vc-face-back">
                  <div class="vc-face-top">
                    <span class="vc-day-tag" style="color:var(--emerald);">${escapeHtml(c.tag)}</span>
                    <button type="button" class="vc-tts-btn" data-wr-speak="${escapeHtml(c.exKr)}">🔊 Nghe câu mẫu</button>
                  </div>
                  <div>
                    <div class="vc-meaning" style="font-family:'Noto Sans KR',sans-serif;font-size:20px;color:var(--accent);">${escapeHtml(c.formula)}</div>
                    <div class="vc-pair-chip">📌 ${escapeHtml(c.note)}</div>
                    <div class="vc-example-box">
                      <div class="vc-example-kr">${escapeHtml(c.exKr)}</div>
                      <div class="vc-example-vi">${escapeHtml(c.exVi)}</div>
                    </div>
                  </div>
                  <div class="vc-flip-hint">Nhấn thẻ để lật lại mặt trước</div>
                </div>
              </div>
            </div>
            <div class="vc-deck-actions">
              <div class="vc-nav-group">
                <button type="button" class="vc-mini-btn" data-wr-prev>← Trước</button>
                <button type="button" class="vc-mini-btn" data-wr-flip>🔄 Lật thẻ</button>
                <button type="button" class="vc-mini-btn" data-wr-next>Tiếp →</button>
              </div>
              <button type="button" class="vc-know-btn ${isKnown ? 'is-known' : ''}" data-wr-know="${c.id}">
                ${isKnown ? '✓ Đã thuộc công thức này' : '○ Đánh dấu đã thuộc'}
              </button>
            </div>
          </div>`;
      } else if (mode === 'wongoji') {
        if (promptIdx >= deck.prompts.length) promptIdx = 0;
        const p = deck.prompts[promptIdx];
        const savedDraft = drafts[p.id] || '';
        const promptTabs = deck.prompts.length > 1
          ? `<div class="wg-prompt-tabs">${deck.prompts.map((it, idx) => `<button type="button" class="vc-mini-btn ${idx === promptIdx ? 'active' : ''}" data-wg-prompt="${idx}">Đề ${idx + 1}: ${escapeHtml(it.ref)}</button>`).join('')}</div>`
          : '';
        bodyHtml = `
          <div class="wg-wrap">
            ${promptTabs}
            <div class="wg-task-box">
              <div class="wg-task-head">
                <span class="ex-q-ref">${escapeHtml(p.ref)}</span>
                <span id="wgCharBadge" class="wg-count-badge">0 / ${p.minC}–${p.maxC}자</span>
              </div>
              <pre class="wg-task-text">${escapeHtml(p.task)}</pre>
            </div>

            <textarea id="wgTextarea" class="wg-textarea" rows="${p.maxC >= 600 ? 7 : 4}" placeholder="Nhập bài viết tiếng Hàn của bạn tại đây (tự động lưu nháp & kiểm tra lỗi văn nói realtime)...">${escapeHtml(savedDraft)}</textarea>

            <div class="wg-toolbar">
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button type="button" class="btn btn-secondary" style="padding:7px 13px;font-size:12.8px;" data-wg-sample>${showSample ? '🙈 Ẩn bài mẫu chuẩn' : '👁️ So sánh Bài mẫu chuẩn'}</button>
                <button type="button" class="btn btn-secondary" style="padding:7px 13px;font-size:12.8px;" data-wg-clear>↺ Xóa nháp</button>
              </div>
              <span style="font-size:12px;color:var(--text-muted);">💾 Tự động lưu nháp cục bộ trên trình duyệt</span>
            </div>

            <div id="wgLintBox"></div>

            ${showSample ? `<div class="wg-sample-box"><div class="wg-sample-head"><strong>✅ Bài mẫu chuẩn TOPIK II (${p.sample.replace(/\r?\n/g, '').length}자)</strong><button type="button" class="vc-tts-btn" data-wr-speak="${escapeHtml(p.sample)}">🔊 Nghe đọc bài mẫu</button></div><pre class="wg-sample-text">${escapeHtml(p.sample)}</pre></div>` : ''}

            <div class="wg-grid-shell">
              <div class="wg-grid-label">📝 Xem trước trên Giấy Ô Vuông chuẩn TOPIK (원고지 · 20 ô/dòng · tự động lùi 1 ô đầu mỗi đoạn)</div>
              <div class="wg-grid-scroll"><div id="wgGridPreview" class="wg-grid"></div></div>
            </div>
          </div>`;
      } else {
        bodyHtml = `
          <div class="vc-wall-grid">
            ${deck.cards
              .map(
                (c) => `
              <div class="vc-tile tone-${c.tone} ${knownSet.has(c.id) ? 'is-known' : ''}" data-wr-tile="${c.id}">
                <div class="vc-tile-head">
                  <span class="vc-day-tag" style="font-size:10.5px;">${escapeHtml(c.tag)}</span>
                  <button type="button" class="inline-tts-btn" data-wr-speak="${escapeHtml(c.exKr)}" title="Nghe ví dụ">🔊</button>
                </div>
                <div class="vc-tile-kr" style="font-size:15.5px;">${escapeHtml(c.formula)}</div>
                <div class="vc-tile-vi">${escapeHtml(c.front)}</div>
                <div class="vc-tile-sub">📌 ${escapeHtml(c.note)}</div>
                <div class="vc-tile-ex" style="display:block;"><strong>VD:</strong> ${escapeHtml(c.exKr)}<br/><em>${escapeHtml(c.exVi)}</em></div>
              </div>`
              )
              .join('')}
          </div>`;
      }

      host.innerHTML = `
        <div class="vc-studio" style="border-top-color:var(--violet);">
          <div class="vc-top" style="background:linear-gradient(135deg,var(--pastel-lavender-bg),var(--pastel-sky-bg));">
            <div>
              <div class="vc-kicker" style="color:var(--violet);">✍️ PHÒNG THỰC HÀNH VIẾT TOPIK II · THẺ 3D &amp; LƯỚI 원고지</div>
              <h3 class="vc-heading">Học công thức Viết &amp; Tập viết thực chiến trên giấy ô vuông</h3>
            </div>
            <span class="vc-mastery-pill">✓ Đã thuộc ${knownCount}/${deck.cards.length} công thức</span>
          </div>

          <div class="vc-mode-tabs">
            <div class="vc-tabs-left">
              <button type="button" class="vc-mode-btn ${mode === 'cards' ? 'active' : ''}" data-wr-mode="cards" style="${mode === 'cards' ? 'background:var(--violet);border-color:var(--violet);' : ''}">🃏 Thẻ Công thức 3D (${deck.cards.length})</button>
              <button type="button" class="vc-mode-btn ${mode === 'wongoji' ? 'active' : ''}" data-wr-mode="wongoji" style="${mode === 'wongoji' ? 'background:var(--violet);border-color:var(--violet);' : ''}">📝 Tập viết Lưới 원고지 + Bắt lỗi (${deck.prompts.length} đề)</button>
              <button type="button" class="vc-mode-btn ${mode === 'wall' ? 'active' : ''}" data-wr-mode="wall" style="${mode === 'wall' ? 'background:var(--violet);border-color:var(--violet);' : ''}">📋 Bảng Công thức 30s</button>
            </div>
            ${mode === 'cards' ? `<button type="button" class="vc-mini-btn ${onlyUnknown ? 'active' : ''}" data-wr-filter>${onlyUnknown ? '🔍 Đang lọc: Chưa thuộc' : '👁️ Lọc thẻ chưa thuộc'}</button>` : ''}
          </div>

          <div class="vc-body">${bodyHtml}</div>
        </div>
      `;

      // Bind handlers
      host.querySelectorAll('[data-wr-mode]').forEach((b) => {
        b.addEventListener('click', () => {
          mode = b.dataset.wrMode;
          render();
        });
      });
      const filtBtn = host.querySelector('[data-wr-filter]');
      if (filtBtn) {
        filtBtn.addEventListener('click', () => {
          onlyUnknown = !onlyUnknown;
          cardIdx = 0;
          render();
        });
      }
      const scene = host.querySelector('#wrScene');
      const card3d = host.querySelector('#wrCard3d');
      if (scene && card3d) {
        scene.addEventListener('click', (e) => {
          if (e.target.closest('button')) return;
          card3d.classList.toggle('is-flipped');
        });
      }
      const flipBtn = host.querySelector('[data-wr-flip]');
      if (flipBtn && card3d) flipBtn.addEventListener('click', () => card3d.classList.toggle('is-flipped'));
      const prevBtn = host.querySelector('[data-wr-prev]');
      if (prevBtn) prevBtn.addEventListener('click', () => { const n = getFilteredCards().length; cardIdx = (cardIdx - 1 + n) % n; render(); });
      const nextBtn = host.querySelector('[data-wr-next]');
      if (nextBtn) nextBtn.addEventListener('click', () => { const n = getFilteredCards().length; cardIdx = (cardIdx + 1) % n; render(); });

      const knowBtn = host.querySelector('[data-wr-know]');
      if (knowBtn) {
        knowBtn.addEventListener('click', () => {
          const cid = knowBtn.dataset.wrKnow;
          if (knownSet.has(cid)) knownSet.delete(cid);
          else knownSet.add(cid);
          writeJson(STORAGE_KNOWN_WR, Array.from(knownSet));
          render();
        });
      }

      host.querySelectorAll('[data-wr-speak]').forEach((b) => {
        b.addEventListener('click', (e) => {
          e.stopPropagation();
          speakKr(b.dataset.wrSpeak, b);
        });
      });

      host.querySelectorAll('[data-wg-prompt]').forEach((b) => {
        b.addEventListener('click', () => {
          promptIdx = Number(b.dataset.wgPrompt);
          showSample = false;
          render();
        });
      });

      const ta = host.querySelector('#wgTextarea');
      if (ta) {
        ta.addEventListener('input', updateWongojiLive);
        updateWongojiLive();
      }

      const sampleBtn = host.querySelector('[data-wg-sample]');
      if (sampleBtn) {
        sampleBtn.addEventListener('click', () => {
          showSample = !showSample;
          render();
        });
      }

      const clearBtn = host.querySelector('[data-wg-clear]');
      if (clearBtn) {
        clearBtn.addEventListener('click', () => {
          const p = deck.prompts[promptIdx];
          drafts[p.id] = '';
          writeJson(STORAGE_DRAFTS, drafts);
          render();
        });
      }
    }

    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountWritingStudio);
  } else {
    mountWritingStudio();
  }
})();

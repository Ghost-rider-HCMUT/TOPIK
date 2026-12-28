/**
 * Interactive Flow & Grammar/Vocab Lab Simulator Engine for TOPIK II Academy.
 * Covers all 12 Intermediate Grammar Lessons (bai-01..bai-12) + 10 Vocab 30-Day Units (vocab-01..vocab-10).
 * Zero external dependencies — works 100% online (GitHub Pages) & offline (file://).
 */
(function () {
  const LABS = {
    'bai-01': {
      title: 'Mô phỏng Biến đổi: Quy trình Chia 7 Bất quy tắc (불규칙) Tiếng Hàn',
      subtitle: 'Theo dõi từng bước kiểm tra gốc từ (어간), nhận diện phụ âm cuối (받침) và áp dụng đúng quy tắc biến đổi trước nguyên âm.',
      scenarios: [
        {
          id: 'b-irreg',
          label: '🔥 Kịch bản 1: Bất quy tắc ㅂ (돕다 / 춥다 → 도와요 / 추워요)',
          nodes: [
            { id: 'stem', x: 100, y: 115, title: 'Gốc từ ㅂ', sub: '춥다 / 돕다', color: 'blue' },
            { id: 'check', x: 315, y: 115, title: 'Gặp Nguyên âm', sub: '-아/어 / -(으)면', color: 'amber' },
            { id: 'drop', x: 545, y: 115, title: 'Bỏ ㅂ → 우/오', sub: '추우 / 도오', color: 'violet' },
            { id: 'final', x: 785, y: 115, title: 'Dạng chuẩn', sub: '추워요 / 도와요', color: 'emerald' },
          ],
          steps: [
            {
              from: 'stem', to: 'check', color: 'blue', label: 'Kiểm tra đuôi',
              badge: 'BƯỚC 1 / 3 · ĐIỀU KIỆN KÍCH HOẠT',
              headline: 'Bất quy tắc ㅂ chỉ kích hoạt khi theo sau là nguyên âm (아/어, 으)',
              detail: 'Nếu đi với phụ âm (-고, -지만, -지 않다) thì giữ nguyên: 춥고, 돕지만. Chỉ khi gặp -아/어요, -(으)니까, -(으)ㄹ 것 같다 mới biến đổi!',
              telemetry: 'RULE: [ㅂ 받침] + [Nguyên âm] → Trigger ㅂ 불규칙 (Trừ 입다, 잡다, 좁다, 씹다)',
            },
            {
              from: 'check', to: 'drop', color: 'amber', label: 'ㅂ → 우 (hoặc 오)',
              badge: 'BƯỚC 2 / 3 · BIẾN ĐỔI PHỤ ÂM CUỐI',
              headline: 'Duy nhất 돕다 (giúp) & 곱다 (đẹp) đổi thành 오 — còn lại đổi thành 우',
              detail: '춥다 → 추 + 우 = 추우; 어렵다 → 어려 + 우 = 어려우; riêng 돕다 → 도 + 오 (khi gặp -아/어). Lưu ý: 돕다 + -(으)면 vẫn là 도우면!',
              telemetry: 'TRANSFORM: 춥 + 어요 → 추우 + 어요 | 돕 + 아요 → 도오 + 아요',
            },
            {
              from: 'drop', to: 'final', color: 'emerald', label: 'Hợp âm chuẩn',
              badge: 'BƯỚC 3 / 3 · KẾT QUẢ CHÍNH XÁC',
              headline: 'Hợp nguyên âm: 우+어→워, 오+아→와 tạo thành 추워요 / 도와요',
              detail: 'Áp dụng cho định ngữ tương lai/phỏng đoán: 춥다 → 추울 것 같다, 어렵다 → 어려울 텐데. Không bao giờ viết "춥을 것 같다"!',
              telemetry: 'OUTPUT: 추워요 · 추우면 · 추울 것 같다 | 도와요 · 도우면 · 도울게요',
            },
          ],
        },
        {
          id: 'reu-irreg',
          label: '⚡ Kịch bản 2: Bất quy tắc 르 (모르다 / 빠르다 → 몰라요 / 빨라요)',
          nodes: [
            { id: 'stem', x: 100, y: 115, title: 'Gốc từ 르', sub: '모르다 / 부르다', color: 'blue' },
            { id: 'drop', x: 325, y: 115, title: 'Xóa ㅡ', sub: '몰 + ㄹ / 불 + ㄹ', color: 'amber' },
            { id: 'double', x: 560, y: 115, title: 'Nhân đôi ㄹ', sub: '받침 ㄹ + 라/러', color: 'violet' },
            { id: 'final', x: 785, y: 115, title: 'Kết quả', sub: '몰라요 / 불러요', color: 'emerald' },
          ],
          steps: [
            {
              from: 'stem', to: 'drop', color: 'blue', label: 'Gặp -아/어',
              badge: 'BƯỚC 1 / 3 · XÓA NGUYÊN ÂM ㅡ',
              headline: 'Khi 르 gặp -아/어, nguyên âm ㅡ bị lược bỏ hoàn toàn',
              detail: 'Cần nhìn nguyên âm của âm tiết đứng TRƯỚC 르 (모 có ㅗ → dương tính; 부 có ㅜ → âm tính) để quyết định chọn 아 hay 어.',
              telemetry: 'CHECK VOWEL: 모(ㅗ → 아) | 부(ㅜ → 어) | 빠(ㅏ → 아)',
            },
            {
              from: 'drop', to: 'double', color: 'amber', label: '+ ㄹ 받침',
              badge: 'BƯỚC 2 / 3 · THÊM PHỤ ÂM CUỐI ㄹ',
              headline: 'Phụ âm ㄹ nhảy thêm 1 chữ làm 받침 cho âm tiết đứng trước',
              detail: '모 → 몰, 부 → 불, 빠 → 빨. Đây là điểm phân biệt với bất quy tắc ㅡ thường (쓰다 → 써요 chỉ bỏ ㅡ, không thêm ㄹ).',
              telemetry: 'DOUBLE ㄹ: 모르 → 몰ㄹ | 부르 → 불ㄹ | 다르 → 달ㄹ',
            },
            {
              from: 'double', to: 'final', color: 'emerald', label: 'Hoàn thành',
              badge: 'BƯỚC 3 / 3 · DẠNG SỬ DỤNG THẬT',
              headline: 'Thu được 몰라요, 불러요, 달라요, 빨라요 (dùng cực nhiều trong TOPIK II)',
              detail: 'Ghi nhớ ngoại lệ duy nhất hay thi: 따르다 (theo) là bất quy tắc ㅡ → 따라요 (KHÔNG phải 딸라요!).',
              telemetry: 'OUTPUT: 몰라요 · 달라요 · 불러요 | EXCEPTION: 따르다 → 따라요',
            },
          ],
        },
      ],
    },

    'bai-02': {
      title: 'Mô phỏng Sắc thái: Chọn đúng Mẫu Phỏng đoán (추측) theo Căn cứ',
      subtitle: 'Cùng dịch là "có vẻ / chắc là", nhưng tiếng Hàn chia rạch ròi theo việc bạn có NHÌN/NGHE bằng chứng trực tiếp hay chỉ suy luận chủ quan.',
      scenarios: [
        {
          id: 'guess-scale',
          label: '🔎 Kịch bản 1: Phân luồng chọn -(으)ㄹ 것 같다 vs -나 보다 vs -(으)ㄹ 모양이다',
          nodes: [
            { id: 'ctx', x: 95, y: 115, title: 'Tình huống', sub: 'Thấy trời nhiều mây', color: 'blue' },
            { id: 'evid', x: 325, y: 115, title: 'Có bằng chứng?', sub: 'Mắt thấy / Tai nghe', color: 'amber' },
            { id: 'naboda', x: 565, y: 60, title: '-나 보다 / 모양이다', sub: 'Dựa trên dấu hiệu thật', color: 'emerald' },
            { id: 'geot', x: 565, y: 170, title: '-(으)ㄹ 것 같다', sub: 'Suy đoán chung/mềm', color: 'violet' },
            { id: 'exam', x: 795, y: 115, title: 'Câu chuẩn TOPIK', sub: 'Đúng sắc thái 100%', color: 'blue' },
          ],
          steps: [
            {
              from: 'ctx', to: 'evid', color: 'blue', label: 'Quan sát bối cảnh',
              badge: 'BƯỚC 1 / 3 · KIỂM TRA BẰNG CHỨNG',
              headline: 'Hỏi ngay: Người nói đang dựa vào dấu hiệu cụ thể hay đoán chung chung?',
              detail: 'Ví dụ thấy mọi người cầm ô ướt bước vào → có bằng chứng trực quan rõ ràng. Nếu chỉ nhìn lịch dự báo → đoán mềm.',
              telemetry: 'INPUT: 사람들이 우산을 쓰고 들어오네요 (Mọi người che ô bước vào)',
            },
            {
              from: 'evid', to: 'naboda', color: 'emerald', label: 'Có dấu hiệu thật',
              badge: 'BƯỚC 2 / 3 · CHỌN -나 보다 / -(으)ㄹ 모양이다',
              headline: 'Dùng 비가 오나 봐요 / 비가 오는 모양이에요 (Không dùng cho ngôi 1 "Tôi"!)',
              detail: 'Cả -나 보다 và -(으)ㄹ 모양이다 đều yêu cầu dấu hiệu quan sát khách quan, KHÔNG dùng để đoán hành động/cảm xúc của chính bản thân mình.',
              telemetry: 'V + 나 보다 / A + (으)ㄴ가 보다 | V + 는 모양이다 (Khách quan)',
            },
            {
              from: 'naboda', to: 'exam', color: 'blue', label: 'Câu hoàn chỉnh',
              badge: 'BƯỚC 3 / 3 · PHÂN BIỆT VỚI -(으)ㄹ 텐데',
              headline: 'Nếu vừa phỏng đoán VỪA lo lắng/đề xuất ở vế sau → dùng -(으)ㄹ 텐데!',
              detail: '비가 올 텐데 우산을 챙기세요 (Chắc trời sẽ mưa đấy, mang ô theo đi nhé) — cực kỳ hay ra ở phần Nghe gợi ý!',
              telemetry: 'RESULT: 비가 오나 봐요 (Thấy dấu hiệu) vs 비가 올 텐데 우산 챙겨요 (Lo lắng/Gợi ý)',
            },
          ],
        },
      ],
    },

    'bai-03': {
      title: 'Mô phỏng Liên kết Câu: Tương phản Nhẹ vs Nhượng bộ Mạnh',
      subtitle: 'So sánh đường dẫn ý nghĩa từ vế 1 sang vế 2 giữa -는데, -(으)ㄴ/는데도 và -더라도.',
      scenarios: [
        {
          id: 'contrast',
          label: '⚖️ Luồng chọn liên từ Tương phản trong Đọc & Viết TOPIK II',
          nodes: [
            { id: 'v1', x: 100, y: 115, title: 'Vế 1 (Bối cảnh)', sub: '비가 많이 오다', color: 'blue' },
            { id: 'type', x: 330, y: 115, title: 'Thực tế hay Giả định?', sub: 'Kiểm tra sự thật', color: 'amber' },
            { id: 'real', x: 565, y: 60, title: '-(으)ㄴ/는데도', sub: 'Mặc dù (sự thật rồi)', color: 'emerald' },
            { id: 'hypo', x: 565, y: 170, title: '-더라도', sub: 'Cho dù (giả sử có...)', color: 'rose' },
            { id: 'v2', x: 795, y: 115, title: 'Vế 2 (Ngược kỳ vọng)', sub: '등산을 갈 거예요', color: 'violet' },
          ],
          steps: [
            {
              from: 'v1', to: 'type', color: 'blue', label: 'Xét tính thực tế',
              badge: 'BƯỚC 1 / 3 · PHÂN LOẠI TÌNH HUỐNG',
              headline: 'Vế 1 đã/đang xảy ra thật hay chỉ là giả thiết chưa chắc xảy ra?',
              detail: 'Đây là bẫy kinh điển của TOPIK II Đọc câu 1–2 và Viết câu 51–52: nhầm lẫn giữa "mặc dù đã mưa" và "cho dù có mưa".',
              telemetry: 'TEST: Reality (Thực tế) → -(으)ㄴ/는데도 | Hypothetical (Giả định) → -더라도',
            },
            {
              from: 'type', to: 'real', color: 'emerald', label: 'Đã xảy ra thật',
              badge: 'BƯỚC 2 / 3 · DÙNG -(으)ㄴ/는데도 (MẶC DÙ)',
              headline: '비가 많이 오는데도 사람들이 밖에 많아요 (Trời ĐANG mưa to vậy mà...)',
              detail: 'Nhấn mạnh sự bất ngờ mạnh hơn -지만. Trong văn viết Câu 54 có thể nâng cấp thành -(으)ㅁ에도 불구하고.',
              telemetry: 'REALITY: 비가 오는데도 불구하고 행사가 진행되었다',
            },
            {
              from: 'type', to: 'hypo', color: 'rose', label: 'Giả thiết tương lai',
              badge: 'BƯỚC 3 / 3 · DÙNG -더라도 (CHO DÙ)',
              headline: '내일 비가 오더라도 등산을 꼭 갈 거예요 (Cho dù ngày mai có mưa...)',
              detail: '-더라도 thường đi kèm trạng từ 아무리 (dù đến mấy) ở vế 1 và ý chí/mệnh lệnh ở vế 2.',
              telemetry: 'HYPOTHETICAL: 아무리 바쁘더라도 건강은 챙겨야 한다',
            },
          ],
        },
      ],
    },

    'bai-04': {
      title: 'Mô phỏng Ma trận Nguyên nhân: -느라고 vs -는 바람에 vs -는 탓에 vs 덕분에',
      subtitle: '4 cấu trúc nguyên nhân hay bị bẫy nhất trong TOPIK II — chọn đúng 100% chỉ bằng 2 tiêu chí: Sắc thái (Tốt/Xấu) & Chủ ý.',
      scenarios: [
        {
          id: 'cause-matrix',
          label: '🎯 Luồng quyết định 4 mẫu Nguyên nhân kinh điển',
          nodes: [
            { id: 'cause', x: 95, y: 115, title: 'Nguyên nhân', sub: 'Xét kết quả vế 2', color: 'blue' },
            { id: 'good', x: 345, y: 55, title: 'Kết quả TỐT', sub: 'Biết ơn / Tích cực', color: 'emerald' },
            { id: 'bad', x: 345, y: 175, title: 'Kết quả XẤU', sub: 'Trễ / Hỏng / Thất bại', color: 'rose' },
            { id: 'deok', x: 650, y: 55, title: '-(으)ㄴ/는 덕분에', sub: 'Nhờ có...', color: 'emerald' },
            { id: 'neg', x: 650, y: 175, title: '-느라고 / 바람에 / 탓에', sub: 'Mải làm / Bất ngờ / Đổ lỗi', color: 'amber' },
          ],
          steps: [
            {
              from: 'cause', to: 'good', color: 'emerald', label: 'Tích cực (+)',
              badge: 'BƯỚC 1 / 4 · KẾT QUẢ TÍCH CỰC',
              headline: 'Vế 2 là thành công / thuận lợi → Chọn ngay -(으)ㄴ/는 덕분에',
              detail: '선생님 덕분에 합격했어요 (Nhờ thầy cô mà tôi đậu). Tuyệt đối KHÔNG dùng 덕분에 cho kết quả xấu (trừ khi nói mỉa).',
              telemetry: 'POSITIVE: 친구가 도와준 덕분에 빨리 끝냈어요 ✓',
            },
            {
              from: 'cause', to: 'bad', color: 'rose', label: 'Tiêu cực (−)',
              badge: 'BƯỚC 2 / 4 · KẾT QUẢ TIÊU CỰC',
              headline: 'Vế 2 tiêu cực → Kiểm tra xem là "Mải làm việc khác", "Bất ngờ" hay "Đổ lỗi"',
              detail: '3 mẫu -느라고, -는 바람에, -는 탓에 đều đi với kết quả xấu, nhưng ràng buộc ngữ pháp cực kỳ khác nhau!',
              telemetry: 'NEGATIVE CHECK: Chủ ngữ đồng nhất? Có bất ngờ không? Có đổ lỗi không?',
            },
            {
              from: 'bad', to: 'neg', color: 'amber', label: 'Mải làm (-느라고)',
              badge: 'BƯỚC 3 / 4 · BẪY CHỦ NGỮ CỦA -느라고',
              headline: '-느라고 bắt buộc ĐỘNG TỪ + CÙNG CHỦ NGỮ + KHÔNG chia quá khứ 았/었 trước 느라고',
              detail: '게임을 하느라고 숙제를 못 했어요 ✓ | 비가 오느라고 못 갔어요 ✗ (Sai! Phải dùng 비가 오는 바람에!).',
              telemetry: 'TRAP: [S1 = S2] + [Động từ hành động] + 느라고 | NO 았/었!',
            },
            {
              from: 'bad', to: 'neg', color: 'rose', label: 'Bất ngờ vs Đổ lỗi',
              badge: 'BƯỚC 4 / 4 · -는 바람에 vs -는 탓에',
              headline: '-는 바람에 = sự cố bất ngờ (vế 2 quá khứ); -는 탓에 = đổ lỗi nguyên nhân (cả N + 탓에)',
              detail: '차가 막히는 바람에 지각했어요 (Bất ngờ kẹt xe nên trễ) | 게으른 탓에 실패했어요 (Tại lười nên thất bại — dùng được cả tính từ!).',
              telemetry: '바람에: Chỉ Động từ + Vế 2 quá khứ | 탓에: A/V/N đều dùng được',
            },
          ],
        },
      ],
    },

    'bai-05': {
      title: 'Mô phỏng Câu Điều kiện: -(으)면 vs -(ㄴ/는)다면 vs -거든',
      subtitle: 'Phân biệt điều kiện thông thường, giả định khó xảy ra (nếu giả sử...) và điều kiện gắn với mệnh lệnh/đề nghị.',
      scenarios: [
        {
          id: 'cond',
          label: '🔀 Phân biệt 3 cấp độ Điều kiện trong TOPIK II',
          nodes: [
            { id: 'c1', x: 100, y: 115, title: 'Mệnh đề Điều kiện', sub: 'Nếu... thì...', color: 'blue' },
            { id: 'myeon', x: 350, y: 55, title: '-(으)면', sub: 'Điều kiện tự nhiên/chung', color: 'emerald' },
            { id: 'damyeon', x: 350, y: 175, title: '-(ㄴ/는)다면', sub: 'Giả định thấp/mơ ước', color: 'violet' },
            { id: 'geodeun', x: 645, y: 115, title: '-거든', sub: 'Nếu có xảy ra → hãy...', color: 'amber' },
          ],
          steps: [
            {
              from: 'c1', to: 'myeon', color: 'emerald', label: 'Phổ thông',
              badge: 'BƯỚC 1 / 3 · -(으)면 (MỌI BỐI CẢNH)',
              headline: 'Dùng cho điều kiện khả thi, quy luật hiển nhiên hoặc thói quen lặp lại',
              detail: '봄이 오면 꽃이 핍니다 (Xuân đến thì hoa nở). Đây là dạng an toàn nhất cho cả văn nói lẫn văn viết.',
              telemetry: 'STANDARD: V/A + (으)면 | Dùng cho quy luật & khả năng cao',
            },
            {
              from: 'c1', to: 'damyeon', color: 'violet', label: 'Giả định thấp',
              badge: 'BƯỚC 2 / 3 · -(ㄴ/는)다면 (GIẢ SỬ NHƯ...)',
              headline: 'Nhấn mạnh tình huống khó xảy ra hoặc giả thiết trong bài nghị luận Câu 54',
              detail: '만약 복권에 당첨된다면... (Giả sử trúng số...) | 이 정책이 시행된다면... (Nếu chính sách này được thực thi...).',
              telemetry: 'FORM: V + ㄴ/는다면 | A + 다면 | N + (이)라면',
            },
            {
              from: 'c1', to: 'geodeun', color: 'amber', label: 'Vế 2 mệnh lệnh',
              badge: 'BƯỚC 3 / 3 · -거든 (CHỈ DÙNG VỚI CÂU KHIẾN/Ý CHÍ)',
              headline: 'Vế sau của -거든 BẮT BUỘC là mệnh lệnh -(으)세요, thỉnh dụ -(으)ㅂ시다 hoặc ý chí -겠어요',
              detail: '도착하거든 꼭 연락하세요 ✓ | 도착하거든 기뻐요 ✗ (Sai vì vế 2 là trần thuật tính từ!).',
              telemetry: 'CONSTRAINT: -거든 + [-(으)세요 / -(으)ㄹ게요 / -자] ONLY!',
            },
          ],
        },
      ],
    },

    'bai-06': {
      title: 'Mô phỏng Mục đích: -(으)려고 vs -기 위해서 vs -도록',
      subtitle: 'Tại sao "친구가 잘 들으려고 크게 말했어요" lại SAI ngữ pháp? Xem ngay quy tắc Chủ ngữ quyết định đúng/sai.',
      scenarios: [
        {
          id: 'purpose',
          label: '🎯 Quy tắc Vàng chọn đúng Mục đích (S1 = S2 hay S1 ≠ S2)',
          nodes: [
            { id: 's', x: 95, y: 115, title: 'So sánh Chủ ngữ', sub: 'S1 (Mục đích) vs S2', color: 'blue' },
            { id: 'same', x: 355, y: 60, title: 'Cùng chủ ngữ', sub: 'S1 = S2 (Tôi làm để tôi...)', color: 'emerald' },
            { id: 'diff', x: 355, y: 170, title: 'Khác chủ ngữ', sub: 'S1 ≠ S2 (Tôi làm để BẠN...)', color: 'rose' },
            { id: 'ryeo', x: 675, y: 60, title: '-(으)려고 / -기 위해', sub: 'Hành động có chủ đích', color: 'emerald' },
            { id: 'dorok', x: 675, y: 170, title: '-도록 / -게', sub: 'Để cho người khác/trạng thái', color: 'amber' },
          ],
          steps: [
            {
              from: 's', to: 'same', color: 'emerald', label: 'S1 = S2',
              badge: 'BƯỚC 1 / 3 · CÙNG CHỦ NGỮ',
              headline: 'Khi 1 người làm việc A để đạt mục tiêu B của chính mình → -(으)려고 hoặc -기 위해서',
              detail: 'Lưu ý: -(으)려고 KHÔNG đi với câu mệnh lệnh -(으)세요 ở vế sau! Nếu vế sau có mệnh lệnh ("Hãy học chăm để đậu TOPIK") → PHẢI dùng -기 위해서 hoặc -도록.',
              telemetry: '합격하려고 열심히 공부하세요 ✗ → 합격하기 위해서 열심히 공부하세요 ✓',
            },
            {
              from: 's', to: 'diff', color: 'rose', label: 'S1 ≠ S2',
              badge: 'BƯỚC 2 / 3 · KHÁC CHỦ NGỮ HOẶC TRẠNG THÁI',
              headline: 'Khi chủ ngữ vế 1 khác chủ ngữ vế 2 → BẮT BUỘC dùng -도록 (hoặc -게)',
              detail: '뒤에 앉은 사람도 잘 들을 수 있도록 크게 말씀해 주세요 (Hãy nói to để người ngồi sau cũng nghe rõ).',
              telemetry: 'S1(Người ngồi sau) ≠ S2(Bạn) → -도록 ✓ | -(으)려고 ✗',
            },
            {
              from: 'diff', to: 'dorok', color: 'amber', label: 'Câu chuẩn Câu 54',
              badge: 'BƯỚC 3 / 3 · NÂNG ĐIỂM VIẾT TOPIK II',
              headline: '-도록 kết hợp cực mượt với phủ định (-지 않도록) và khả năng (-(으)ㄹ 수 있도록)',
              detail: 'Mẫu tủ Câu 54: 문제가 발생하지 않도록 미리 예방해야 한다 (Phải phòng ngừa trước để vấn đề không phát sinh).',
              telemetry: 'WRITING PRO: -지 않도록 / -(으)ㄹ 수 있도록 + -아야/어야 한다',
            },
          ],
        },
      ],
    },

    'bai-07': {
      title: 'Mô phỏng Trục Thời gian: -다가 vs -았/었다가 & -는 도중에 vs -(으)ㄴ 채로',
      subtitle: 'Quan sát trên trục thời gian: Hành động 1 đang làm dở bị cắt ngang hay đã kết thúc hoàn toàn rồi mới chuyển sang hành động 2?',
      scenarios: [
        {
          id: 'daga',
          label: '⏱️ So sánh -다가 (Đang làm dở) vs -았/었다가 (Làm xong rồi đảo chiều)',
          nodes: [
            { id: 'a1', x: 100, y: 115, title: 'Hành động 1', sub: '학교에 가다', color: 'blue' },
            { id: 'mid', x: 355, y: 60, title: 'Cắt ngang giữa chừng', sub: 'Chưa xong H1 → -다가', color: 'amber' },
            { id: 'end', x: 355, y: 170, title: 'Đã hoàn tất H1', sub: 'Xong hẳn → -았/었다가', color: 'violet' },
            { id: 'res', x: 690, y: 115, title: 'Hành động 2', sub: '집으로 돌아왔다', color: 'emerald' },
          ],
          steps: [
            {
              from: 'a1', to: 'mid', color: 'amber', label: 'Đang đi giữa đường',
              badge: 'BƯỚC 1 / 3 · -다가 (CHƯA HOÀN TẤT H1)',
              headline: '학교에 가다가 친구를 만났어요 (Đang trên đường đi học thì gặp bạn)',
              detail: 'Hành động "đi học" CHƯA tới trường thì hành động 2 xen vào hoặc chuyển đổi. Có thể dùng cùng chủ ngữ cho chuyển đổi.',
              telemetry: 'TIMELINE: [Đi học 50%] ──⚡──> [Gặp bạn / Quay về] (-다가)',
            },
            {
              from: 'a1', to: 'end', color: 'violet', label: 'Đã tới trường rồi',
              badge: 'BƯỚC 2 / 3 · -았/었다가 (XONG H1 RỒI ĐẢO NGƯỢC)',
              headline: '학교에 갔다가 집으로 돌아왔어요 (Đã đến trường RỒI mới quay về nhà)',
              detail: 'Hành động 1 hoàn tất 100% trước khi hành động 2 (thường đối lập: đi→về, mở→đóng, mặc→cởi) xảy ra.',
              telemetry: 'TIMELINE: [Đến trường 100%] ──> [Quay về nhà] (-았/었다가)',
            },
            {
              from: 'end', to: 'res', color: 'emerald', label: 'Cặp dễ nhầm khác',
              badge: 'BƯỚC 3 / 3 · -(으)ㄴ 채로 (GIỮ NGUYÊN TRẠNG THÁI)',
              headline: '안경을 쓴 채로 잠이 들었어요 (Ngủ thiếp đi trong trạng thái vẫn ĐEO kính)',
              detail: 'Khác với -(으)면서 (2 hành động đồng thời), -(으)ㄴ 채로 là trạng thái kết quả của H1 vẫn giữ nguyên suốt H2!',
              telemetry: 'COMPARE: 음악을 들으면서 (2 việc song song) vs 불을 켠 채로 (Trạng thái còn nguyên)',
            },
          ],
        },
      ],
    },

    'bai-08': {
      title: 'Mô phỏng So sánh & Mức độ: Công thức Vàng cho Biểu đồ Câu 53',
      subtitle: 'Cách kết hợp -에 비해(서), -(으)ㄹ수록 và -(으)ㄹ 정도로 để viết câu phân tích số liệu sắc nét chuẩn 25–30/30 điểm.',
      scenarios: [
        {
          id: 'compare',
          label: '📊 Luồng ghép câu So sánh & Xu hướng cho Câu 53 TOPIK II',
          nodes: [
            { id: 'base', x: 100, y: 115, title: 'Mốc so sánh', sub: '2020년 (30%)', color: 'blue' },
            { id: 'prep', x: 335, y: 115, title: '-에 비해(서)', sub: 'So với mốc cũ', color: 'amber' },
            { id: 'now', x: 565, y: 115, title: 'Số liệu mới', sub: '2025년 (65%)', color: 'emerald' },
            { id: 'trend', x: 790, y: 115, title: 'Kết luận Xu hướng', sub: '2배 이상 증가했다', color: 'violet' },
          ],
          steps: [
            {
              from: 'base', to: 'prep', color: 'blue', label: 'Đặt mốc gốc',
              badge: 'BƯỚC 1 / 3 · MỞ ĐẦU SO SÁNH',
              headline: 'Dùng N + 에 비해(서) hoặc N + 보다 để neo đối tượng so sánh',
              detail: 'Trong Câu 53, so sánh giữa 2 năm hoặc 2 nhóm tuổi (20대 vs 50대) bằng -에 비해(서) mang sắc thái học thuật cực tốt.',
              telemetry: 'TEMPLATE: 2020년에 비해 2025년에는... (So với năm 2020 thì năm 2025...)',
            },
            {
              from: 'prep', to: 'now', color: 'amber', label: 'Mức độ chênh lệch',
              badge: 'BƯỚC 2 / 3 · NHẤN MẠNH MỨC ĐỘ',
              headline: 'Kết hợp -(으)ㄹ 정도로 (đến mức...) hoặc -만큼 (bằng/như...)',
              detail: '2배 이상 차이가 날 정도로 격차가 커졌다 (Khoảng cách lớn đến mức chênh lệch hơn 2 lần).',
              telemetry: 'DEGREE: 놀랄 정도로 (đến mức ngạc nhiên) | 기대만큼 (như kỳ vọng)',
            },
            {
              from: 'now', to: 'trend', color: 'emerald', label: 'Tương quan tỷ lệ',
              badge: 'BƯỚC 3 / 3 · CÀNG... CÀNG... (-(으)ㄹ수록)',
              headline: '연령이 높을수록 이용률이 낮아지는 것으로 나타났다',
              detail: 'Công thức -(으)ㄹ수록 (tuổi càng cao thì tỷ lệ càng giảm) là câu ăn điểm cao kinh điển ở cả Câu 53 lẫn Câu 54!',
              telemetry: 'HIGH SCORE: N이/가 A/V-(으)ㄹ수록 ~ (으)ㄴ/는 것으로 나타났다',
            },
          ],
        },
      ],
    },

    'bai-09': {
      title: 'Mô phỏng Trích dẫn Gián tiếp: Từ Câu gốc → Dạng Chuẩn → Dạng Rút gọn',
      subtitle: 'Nắm trọn 4 loại câu trích dẫn (Trần thuật · Nghi vấn · Mệnh lệnh · Thỉnh dụ) và quy tắc rút gọn cực hay xuất hiện trong phần Nghe TOPIK II.',
      scenarios: [
        {
          id: 'quote-4',
          label: '💬 Chuỗi chuyển đổi 4 Loại câu Gián tiếp → Rút gọn Hội thoại',
          nodes: [
            { id: 'raw', x: 100, y: 115, title: 'Câu nói gốc', sub: '4 loại câu', color: 'blue' },
            { id: 'full', x: 350, y: 115, title: 'Gián tiếp Đầy đủ', sub: '-다고/-냐고/-(으)라고/-자고', color: 'amber' },
            { id: 'short', x: 600, y: 115, title: 'Rút gọn Hội thoại', sub: '-대요/-냬요/-래요/-재요', color: 'emerald' },
            { id: 'listen', x: 810, y: 115, title: 'Nghe TOPIK II', sub: 'Bắt ý tức thì!', color: 'violet' },
          ],
          steps: [
            {
              from: 'raw', to: 'full', color: 'blue', label: '1. Trần thuật (.)',
              badge: 'BƯỚC 1 / 4 · CÂU TRẦN THUẬT → -다고 하다 → -대요',
              headline: 'Động từ hiện tại có ㄴ/는 (-ㄴ/는다고), Tính từ giữ nguyên (-다고), Danh từ -(이)라고',
              detail: '친구가 "바빠요" → 바쁘다고 해요 → 바쁘대요. "가요" → 간다고 해요 → 간대요. "학생이에요" → 학생이라고 해요 → 학생이래요.',
              telemetry: 'V: 간대요 | A: 바쁘대요 | Past: 갔대요 | N: 학생이래요 (Cẩn thận nhầm với mệnh lệnh!)',
            },
            {
              from: 'raw', to: 'full', color: 'amber', label: '2. Câu hỏi (?)',
              badge: 'BƯỚC 2 / 4 · CÂU HỎI → -(느)냐고 하다 → -냬요',
              headline: 'Hỏi lại lời người khác: "언제 와요?" → 언제 오냐고 해요 → 언제 오냬요',
              detail: 'Với tính từ/động từ hiện nay trong hội thoại dùng gọn -냐고 / -(으)냐고 đều tự nhiên; rút gọn thành -냬요.',
              telemetry: 'Q: 뭐 먹냐고 했어요 → 뭐 먹냬요 | 괜찮으냐고 → 괜찮냬요',
            },
            {
              from: 'full', to: 'short', color: 'emerald', label: '3. Mệnh lệnh (!)',
              badge: 'BƯỚC 3 / 4 · CÂU MỆNH LỆNH → -(으)라고 하다 → -(으)래요',
              headline: 'BẪY LỚN NHẤT: "주세요" → Yêu cầu cho người nói = 달라고; cho người thứ 3 = 주라고!',
              detail: '엄마가 나에게 "물 좀 줘" → 엄마가 물 좀 달래요 (cho mẹ). 선생님이 민수에게 "책 좀 줘" → 민수에게 책 좀 주래요 (cho Minsu).',
              telemetry: 'TRAP: [Cho người nói] → 달라고/달래요 | [Cho người thứ 3] → 주라고/주래요',
            },
            {
              from: 'short', to: 'listen', color: 'violet', label: '4. Thỉnh dụ (Cùng làm)',
              badge: 'BƯỚC 4 / 4 · CÂU RỦ RÊ → -자고 하다 → -재요',
              headline: '"같이 가요 / 갑시다" → 같이 가자고 해요 → 같이 가재요',
              detail: 'Phủ định rủ rê dùng -지 말자고 → -지 말재요 (Đừng đi nữa nhé → bảo đừng đi). Nghe TOPIK câu 1–20 dùng -대/-래/-재 liên tục!',
              telemetry: 'PROPOSAL: 같이 먹자고 했어요 → 같이 먹재요 | 가지 말재요',
            },
          ],
        },
      ],
    },

    'bai-10': {
      title: 'Mô phỏng Phân biệt Tận gốc: Bị động (피동) vs Sai khiến (사동)',
      subtitle: 'Cùng dùng hậu tố -이/히/리/기- (vd 보이다, 들리다, 안기다) nhưng nhìn vào TÂN NGỮ (을/를) là phân biệt chuẩn 100% trong 3 giây!',
      scenarios: [
        {
          id: 'pass-caus',
          label: '⚡ Test Tân ngữ (을/를): Phân biệt Bị động vs Sai khiến trong 3 giây',
          nodes: [
            { id: 'verb', x: 95, y: 115, title: 'Động từ có 이/히/리/기', sub: '보이다 / 먹이다 / 안기다', color: 'blue' },
            { id: 'obj', x: 340, y: 115, title: 'Kiểm tra Tân ngữ', sub: 'Có [Danh từ + 을/를]?', color: 'amber' },
            { id: 'pass', x: 600, y: 60, title: 'BỊ ĐỘNG (피동)', sub: 'KHÔNG có tân ngữ 을/를', color: 'emerald' },
            { id: 'caus', x: 600, y: 170, title: 'SAI KHIẾN (사동)', sub: 'CÓ tân ngữ 을/를 (cho ai làm gì)', color: 'rose' },
            { id: 'ex', x: 815, y: 115, title: 'Ý nghĩa chuẩn', sub: 'Không bao giờ nhầm!', color: 'violet' },
          ],
          steps: [
            {
              from: 'verb', to: 'obj', color: 'blue', label: 'Soi cấu trúc câu',
              badge: 'BƯỚC 1 / 3 · QUY TẮC TEST TÂN NGỮ',
              headline: 'Cùng 1 từ "안기다" hay "보이다" vừa có thể là Bị động, vừa có thể là Sai khiến!',
              detail: 'Để không bị loạn trong đề Đọc TOPIK II, hãy nhìn ngay xem trong câu có tân ngữ trực tiếp đi với 을/를 hay không.',
              telemetry: 'TEST: Does sentence contain [Object + 을/를] governed by the verb?',
            },
            {
              from: 'obj', to: 'pass', color: 'emerald', label: 'Không có 을/를',
              badge: 'BƯỚC 2 / 3 · BỊ ĐỘNG (CHỦ NGỮ TỰ/BỊ TÁC ĐỘNG)',
              headline: '산이 잘 보여요 (Ngọn núi ĐƯỢC nhìn thấy rõ) | 아기가 엄마 품에 안겼어요 (Em bé ĐƯỢC ôm)',
              detail: 'Chủ ngữ (산, 아기) chịu tác động; KHÔNG có 을/를. Tương tự: 문이 닫혔어요 (Cửa đóng), 경찰에게 잡혔어요 (Bị cảnh sát bắt).',
              telemetry: 'PASSIVE: [N이/가] + [N에게/에] + 피동사 (Zero 을/를 object)',
            },
            {
              from: 'obj', to: 'caus', color: 'rose', label: 'Có tân ngữ 을/를',
              badge: 'BƯỚC 3 / 3 · SAI KHIẾN (LÀM CHO AI LÀM GÌ)',
              headline: '친구에게 사진을 보였어요 (Cho bạn xem ẢNH) | 엄마가 아기에게 밥을 먹였어요 (Mẹ đút CƠM cho bé)',
              detail: 'Chủ ngữ mới tác động để người khác thực hiện hành động lên tân ngữ (사진을, 밥을). Chú ý tránh lỗi Lặp bị động (쓰여지다 ✗ → 쓰이다 ✓).',
              telemetry: 'CAUSATIVE: [S이/가] + [N에게] + [Object을/를] + 사동사',
            },
          ],
        },
      ],
    },

    'bai-11': {
      title: 'Mô phỏng Hồi tưởng & Cảm xúc: -던 vs -았던 & -거든요 vs -잖아요',
      subtitle: 'Hiểu đúng ranh giới giữa việc "chưa xong/thói quen" (-던) và "đã kết thúc hoàn toàn" (-았던), cộng bí kíp phân biệt -거든요 vs -잖아요.',
      scenarios: [
        {
          id: 'deon',
          label: '🎞️ Phân biệt -던 (Đang dở / Lặp lại) vs -았던 (Đã chấm dứt hẳn)',
          nodes: [
            { id: 'mem', x: 100, y: 115, title: 'Ký ức Quá khứ', sub: '마시다 / 살다', color: 'blue' },
            { id: 'deon', x: 375, y: 60, title: '마시던 커피', sub: 'Cà phê đang uống dở', color: 'amber' },
            { id: 'atdeon', x: 375, y: 170, title: '마셨던 커피', sub: 'Cà phê từng uống hết hôm trước', color: 'violet' },
            { id: 'now', x: 710, y: 115, title: 'Ngữ cảnh Hiện tại', sub: 'Chọn đúng đáp án Nghe/Đọc', color: 'emerald' },
          ],
          steps: [
            {
              from: 'mem', to: 'deon', color: 'amber', label: 'Chưa xong / Thói quen',
              badge: 'BƯỚC 1 / 3 · ĐỊNH NGỮ -던',
              headline: '마시던 커피 = Ly cà phê đang uống dở còn để trên bàn; 자주 가던 식당 = Quán xưa hay lui tới',
              detail: '-던 mang 2 nghĩa: (1) hành động chưa hoàn tất, hoặc (2) thói quen lặp đi lặp lại trong quá khứ.',
              telemetry: 'FORM: V + 던 + N (Chưa xong hoặc thói quen cũ)',
            },
            {
              from: 'mem', to: 'atdeon', color: 'violet', label: 'Đã xong hoàn toàn',
              badge: 'BƯỚC 2 / 3 · ĐỊNH NGỮ -았/었던',
              headline: '작년에 살았던 집 = Ngôi nhà năm ngoái từng ở (nhưng giờ ĐÃ chuyển đi rồi!)',
              detail: '-았/었던 nhấn mạnh sự việc đã khép lại hoàn toàn trong quá khứ và hiện tại không còn tiếp diễn như vậy nữa.',
              telemetry: 'FORM: V/A + 았/었던 + N (Hoàn tất 100% & không còn ở hiện tại)',
            },
            {
              from: 'deon', to: 'now', color: 'emerald', label: '-거든요 vs -잖아요',
              badge: 'BƯỚC 3 / 3 · NGƯỜI NGHE BIẾT CHƯA?',
              headline: 'Người nghe CHƯA biết lý do → -거든요 | Người nghe ĐÃ biết rồi (nhắc lại) → -잖아요!',
              detail: '어제 왜 안 왔어? — 감기에 걸렸거든요 (Bạn kia chưa biết). | 왜 코트 입었어? — 오늘 춥잖아요! (Trời lạnh ai cũng biết!).',
              telemetry: 'LISTENER: Unknown → -거든요 | Shared Knowledge → -잖아요',
            },
          ],
        },
      ],
    },

    'bai-12': {
      title: 'Mô phỏng Chuyển đổi Văn viết (문어체) & Quy trình Viết Câu 53–54',
      subtitle: 'Chuyển đổi tức thì từ hội thoại (-아요/어요) sang văn viết chuẩn học thuật (-는다/ㄴ다) để tránh bị trừ điểm phong cách trong TOPIK II Viết.',
      scenarios: [
        {
          id: 'writing-pipeline',
          label: '✍️ Pipeline Chuẩn hóa Văn viết Học thuật TOPIK II (Câu 53–54)',
          nodes: [
            { id: 'spoken', x: 100, y: 115, title: 'Văn nói (구어체)', sub: '많이 늘었어요', color: 'rose' },
            { id: 'vocab', x: 330, y: 115, title: 'Nâng cấp Hán-Hàn', sub: '크게 증가하다', color: 'amber' },
            { id: 'ending', x: 560, y: 115, title: 'Đuôi Văn viết', sub: '-는다 / -ㄴ다 / -었다', color: 'blue' },
            { id: 'polish', x: 790, y: 115, title: 'Câu 53–54 Chuẩn', sub: '크게 증가한 것으로 나타났다', color: 'emerald' },
          ],
          steps: [
            {
              from: 'spoken', to: 'vocab', color: 'amber', label: 'Thay từ thuần Hàn',
              badge: 'BƯỚC 1 / 3 · HỌC THUẬT HÓA TỪ VỰNG',
              headline: 'Thay từ khẩu ngữ bằng từ Hán-Hàn trang trọng: 늘다→증가하다, 줄다→감소하다, 때문이에요→기 때문이다',
              detail: 'Tuyệt đối tránh từ viết tắt (근데 ✗ → 그런데/그러나 ✓; 너무 ✗ → 매우/지나치게 ✓; 해요체 ✗ → 해라체 ✓).',
              telemetry: 'UPGRADE: 많이 늘다 → 대폭 증가하다 | 근데 → 그러나 | 그래서 → 따라서',
            },
            {
              from: 'vocab', to: 'ending', color: 'blue', label: 'Đổi đuôi -ㄴ/는다',
              badge: 'BƯỚC 2 / 3 · QUY TẮC ĐUÔI THỂ ĐỊNH CƠ BẢN (해라체)',
              headline: 'Động từ hiện tại: +는다 (có 받침) / +ㄴ다 (không 받침); Tính từ giữ nguyên +다; Danh từ +(이)다',
              detail: 'Ví dụ: 먹는다, 간다, 중요하다, 문제이다. Thì quá khứ cho mọi loại: -았/었다 (증가했다, 중요했다).',
              telemetry: 'V: 증가한다 | A: 중요하다 | N: 원인이다 | Past: 나타났다',
            },
            {
              from: 'ending', to: 'polish', color: 'emerald', label: 'Gắn khung kết luận',
              badge: 'BƯỚC 3 / 3 · CẤU TRÚC ĂN ĐIỂM CAO NHẤT',
              headline: 'Kết thúc bằng -(으)ㄴ/는 것으로 나타났다 (biểu đồ) hoặc -아야/어야 할 것이다 (nghị luận)',
              detail: 'Giữ nhất quán 100% thể văn viết từ câu đầu đến câu cuối bài — tuyệt đối không trộn lẫn -습니다 và -는다 trong cùng 1 bài!',
              telemetry: 'FINAL: 2020년 이후 이용자 수가 꾸준히 증가한 것으로 나타났다.',
            },
          ],
        },
      ],
    },

    // =========================================================
    // 10 INTERACTIVE VOCAB LABS (TOPIK IN 30 DAYS)
    // =========================================================
    'vocab-01': {
      title: 'Mạng Từ vựng Day 01–03: Phân cực Tính cách (성격) & Sắc thái Cảm xúc',
      subtitle: 'Ghi nhớ từ vựng theo cặp Trái nghĩa (반의어) & Đồng nghĩa (유의어) — bí quyết ăn điểm nhanh Câu 1–12 Đọc TOPIK II.',
      scenarios: [
        {
          id: 'v01',
          label: '🧠 Bản đồ Tính cách & Cảm xúc hay ra thi TOPIK II',
          nodes: [
            { id: 'root', x: 95, y: 115, title: 'Chủ đề Con người', sub: '성격 · 감정', color: 'blue' },
            { id: 'pos', x: 350, y: 60, title: 'Sắc thái Tích cực', sub: '적극적 · 꼼꼼하다', color: 'emerald' },
            { id: 'neg', x: 350, y: 170, title: 'Sắc thái Đối lập', sub: '소극적 · 덜렁대다', color: 'rose' },
            { id: 'exam', x: 710, y: 115, title: 'Ứng dụng Đề thi', sub: 'Đoán tâm trạng nhân vật', color: 'violet' },
          ],
          steps: [
            {
              from: 'root', to: 'pos', color: 'emerald', label: 'Cặp Tính cách (+)',
              badge: 'BƯỚC 1 / 3 · TÍNH CÁCH TÍCH CỰC',
              headline: '적극적 (tích cực) · 사교적 (hòa đồng) · 꼼꼼하다 (tỉ mỉ) · 원만하다 (hòa nhã)',
              detail: 'Học kèm danh từ gắn kết: 성격이 꼼꼼하다 (tính cách tỉ mỉ), 대인 관계가 원만하다 (quan hệ xã giao tốt đẹp).',
              telemetry: 'COLLOCATION: 성격이 활발하다 · 책임감이 강하다 · 배려심이 깊다',
            },
            {
              from: 'root', to: 'neg', color: 'rose', label: 'Cặp Đối lập (−)',
              badge: 'BƯỚC 2 / 3 · HỌC NGAY TỪ TRÁI NGHĨA',
              headline: '적극적 ↔ 소극적 (thụ động) | 낙관적 (lạc quan) ↔ 비관적 (bi quan) | 외향적 ↔ 내향적',
              detail: 'Đề Đọc TOPIK II rất thích đổi từ trong bài gốc sang từ đồng/trái nghĩa ở 4 đáp án lựa chọn.',
              telemetry: 'ANTONYMS: 긍정적 ↔ 부정적 | 자신감 ↔ 열등감 (tự tin ↔ tự ti)',
            },
            {
              from: 'pos', to: 'exam', color: 'violet', label: 'Câu hỏi Tâm trạng',
              badge: 'BƯỚC 3 / 3 · TỪ VỰNG CẢM XÚC CÂU 16–18 ĐỌC',
              headline: 'Phân biệt nhanh: 뿌듯하다 (tự hào mãn nguyện) · 서운하다 (chạnh lòng) · 당황스럽다 (lúng túng) · 후련하다 (nhẹ nhõm)',
              detail: 'Khi đọc truyện ngắn (Câu 42–43), chỉ cần nắm 15 tính từ tâm trạng cốt lõi là loại ngay 3 đáp án nhiễu.',
              telemetry: 'EXAM KEYWORDS: 안도하다 (nhẹ nhõm) · 억울하다 (oan ức) · 허탈하다 (hụt hẫng)',
            },
          ],
        },
      ],
    },

    'vocab-02': {
      title: 'Mạng Từ vựng Day 04–06: Thuê nhà Hàn Quốc & Quy trình Tiêu dùng',
      subtitle: 'Hiểu rõ văn hóa 주거 (전세/월세/보증금) và từ vựng đổi trả/bảo hành (교환·환불) xuất hiện dày đặc trong phần Nghe & Đọc thông báo.',
      scenarios: [
        {
          id: 'v02',
          label: '🏠 Chuỗi từ vựng Thuê nhà & Mua sắm Thông minh',
          nodes: [
            { id: 'home', x: 100, y: 115, title: 'Thuê nhà (주거)', sub: '부동산 · 계약', color: 'blue' },
            { id: 'pay', x: 345, y: 115, title: 'Tiền cọc & Phí', sub: '보증금 · 관리비', color: 'amber' },
            { id: 'shop', x: 585, y: 115, title: 'Tiêu dùng (소비)', sub: '할인 · 영수증', color: 'emerald' },
            { id: 'after', x: 800, y: 115, title: 'Hậu mãi', sub: '교환 · 환불 · 수선', color: 'violet' },
          ],
          steps: [
            {
              from: 'home', to: 'pay', color: 'amber', label: 'Hợp đồng nhà',
              badge: 'BƯỚC 1 / 3 · HỆ THỐNG THUÊ NHÀ HÀN QUỐC',
              headline: '전세 (đặt cọc cục tiền lớn, không trả tiền tháng) vs 월세 (cọc nhỏ + trả tiền hàng tháng)',
              detail: 'Gắn kèm động từ: 방을 구하다 (tìm phòng), 계약을 연장하다 (gia hạn hợp đồng), 보증금을 돌려받다 (nhận lại tiền cọc).',
              telemetry: 'VOCAB: 부동산 (bất động sản) · 관리비 (phí quản lý) · 공과금 (điện nước gas)',
            },
            {
              from: 'pay', to: 'shop', color: 'emerald', label: 'Tiêu dùng hiện đại',
              badge: 'BƯỚC 2 / 3 · TỪ VỰNG MUA SẮM & TIẾT KIỆM',
              headline: '합리적 소비 (tiêu dùng hợp lý) vs 충동구매 (mua sắm bốc đồng) · 가성비 (giá trị/giá tiền)',
              detail: 'Rất hay gặp trong bài đọc xu hướng tiêu dùng mới (중고 거래 giao dịch đồ cũ, 공동 구매 mua chung).',
              telemetry: 'COLLOCATION: 지출을 줄이다 (giảm chi tiêu) · 품질을 따지다 (xét chất lượng)',
            },
            {
              from: 'shop', to: 'after', color: 'violet', label: 'Nghe hội thoại quầy CSKH',
              badge: 'BƯỚC 3 / 3 · TỪ KHÓA ĐỔI TRẢ HÀNG (NGHE CÂU 1–16)',
              headline: '교환 (đổi hàng) · 환불 (hoàn tiền) · 영수증 (hóa đơn) · 불량품 (hàng lỗi) · 배송 지연 (giao hàng trễ)',
              detail: 'Chỉ cần nghe thấy "영수증이 있어야 환불이 가능합니다" là chốt ngay đáp án!',
              telemetry: 'KEY PHRASE: 포장을 뜯다 (bóc hộp) · 무상 수리 (sửa chữa miễn phí)',
            },
          ],
        },
      ],
    },

    'vocab-03': {
      title: 'Mạng Từ vựng Day 07–09: Từ Trường học (교육) → Xin việc (취업) → Công sở',
      subtitle: 'Học chuỗi động từ thực tế đi từ chuẩn bị hồ sơ, phỏng vấn đến thăng tiến và cân bằng cuộc sống — chủ đề tủ của TOPIK II.',
      scenarios: [
        {
          id: 'v03',
          label: '💼 Hành trình Học tập → Tuyển dụng → Văn hóa Công sở',
          nodes: [
            { id: 'edu', x: 95, y: 115, title: 'Giáo dục (교육)', sub: '전공 · 장학금', color: 'blue' },
            { id: 'job', x: 335, y: 115, title: 'Xin việc (취업)', sub: '이력서 · 면접', color: 'amber' },
            { id: 'work', x: 575, y: 115, title: 'Công sở (직장)', sub: '업무 · 승진 · 야근', color: 'emerald' },
            { id: 'wlb', x: 800, y: 115, title: 'Xu hướng mới', sub: '재택근무 · 워라밸', color: 'violet' },
          ],
          steps: [
            {
              from: 'edu', to: 'job', color: 'blue', label: 'Hồ sơ & Thi cử',
              badge: 'BƯỚC 1 / 3 · TỪ VỰNG ĐẠI HỌC & TUYỂN DỤNG',
              headline: '이력서를 제출하다 (nộp CV) · 서류에 합격하다 (đậu vòng hồ sơ) · 면접을 보다 (phỏng vấn)',
              detail: 'Phân biệt: 채용 (tuyển dụng — phía công ty) vs 지원 (ứng tuyển — phía ứng viên) vs 취업 (có việc làm).',
              telemetry: 'PAIR: 채용 공고 (tin tuyển dụng) · 경력 (kinh nghiệm) · 자격증 (chứng chỉ)',
            },
            {
              from: 'job', to: 'work', color: 'emerald', label: 'Vận hành công việc',
              badge: 'BƯỚC 2 / 3 · TỪ VỰNG CÔNG SỞ THỰC CHIẾN',
              headline: '업무를 처리하다 (xử lý công việc) · 회의를 진행하다 (tiến hành họp) · 승진하다 (thăng tiến) ↔ 퇴직하다 (nghỉ việc)',
              detail: 'Rất hay ra trong phần Nghe hội thoại giữa cấp trên (상사) và nhân viên mới (신입사원).',
              telemetry: 'OFFICE: 출장 (công tác) · 연차/휴가 (nghỉ phép) · 실적 (thành tích)',
            },
            {
              from: 'work', to: 'wlb', color: 'violet', label: 'Chủ đề Câu 54',
              badge: 'BƯỚC 3 / 3 · TỪ KHÓA BÀI VIẾT CÂU 54',
              headline: '일과 삶의 균형 (cân bằng công việc - cuộc sống) · 업무 효율성 (hiệu suất công việc) · 적성 (năng khiếu/sở trường)',
              detail: 'Câu tủ Câu 54: 직업을 선택할 때는 보수뿐만 아니라 자신의 적성과 발전 가능성도 고려해야 한다.',
              telemetry: 'ESSAY: 평생 교육 (học tập suốt đời) · 자기 계발 (phát triển bản thân)',
            },
          ],
        },
      ],
    },

    'vocab-04': {
      title: 'Mạng Từ vựng Day 10–12: Bộ Động từ Tăng/Giảm Kinh tế & Biểu đồ Câu 53',
      subtitle: 'Bộ từ vựng Kinh tế — Tài chính thiết yếu và 6 động từ mô tả biến động đồ thị ăn trọn điểm Câu 53.',
      scenarios: [
        {
          id: 'v04',
          label: '📈 Mô phỏng Từ vựng Biến động Kinh tế & Đồ thị Câu 53',
          nodes: [
            { id: 'up', x: 100, y: 65, title: 'Tăng (증가)', sub: '급증 · 상승 · 확대', color: 'emerald' },
            { id: 'down', x: 100, y: 165, title: 'Giảm (감소)', sub: '급감 · 하락 · 축소', color: 'rose' },
            { id: 'adv', x: 430, y: 115, title: 'Phó từ Mức độ', sub: '꾸준히 · 소폭 · 대폭', color: 'amber' },
            { id: 'c53', x: 760, y: 115, title: 'Câu 53 Hoàn hảo', sub: 'Chính xác 100%', color: 'blue' },
          ],
          steps: [
            {
              from: 'up', to: 'adv', color: 'emerald', label: 'Nhóm Tăng trưởng',
              badge: 'BƯỚC 1 / 3 · PHÂN BIỆT TỪ CHỈ TĂNG',
              headline: '증가하다 (số lượng tăng) · 상승하다 (giá/tỷ lệ tăng) · 급증하다 (tăng vọt) · 확대되다 (mở rộng quy mô)',
              detail: 'Kết hợp phó từ: 꾸준히 증가하다 (tăng đều đặn), 소폭 상승하다 (tăng nhẹ), 대폭 증가하다 (tăng mạnh).',
              telemetry: 'GRAPH UP: 매출이 급증하다 | 물가가 상승하다 | 시장이 확대되다',
            },
            {
              from: 'down', to: 'adv', color: 'rose', label: 'Nhóm Suy giảm',
              badge: 'BƯỚC 2 / 3 · PHÂN BIỆT TỪ CHỈ GIẢM & CHỮNG LẠI',
              headline: '감소하다 (số lượng giảm) · 하락하다 (giá/tỷ lệ giảm) · 급감하다 (giảm mạnh) · 유지되다 (giữ nguyên)',
              detail: 'Khi biểu đồ đi ngang hoặc tăng rồi giảm: 비슷한 수준을 유지하다 / 증가하다가 감소세로 돌아섰다.',
              telemetry: 'GRAPH DOWN: 수요가 급감하다 | 주가가 하락하다 | 변동이 거의 없다',
            },
            {
              from: 'adv', to: 'c53', color: 'blue', label: 'Thuật ngữ Kinh tế',
              badge: 'BƯỚC 3 / 3 · TỪ VỰNG THỊ TRƯỜNG ĐỌC BÁO',
              headline: '경기 침체 (suy thoái) · 물가 상승 (lạm phát) · 수요와 공급 (cung & cầu) · 수출 ↔ 수입 (xuất ↔ nhập khẩu)',
              detail: 'Xuất hiện thường xuyên trong các bài đọc tin tức kinh tế Câu 25–27 (chọn tiêu đề báo).',
              telemetry: 'NEWS: 경기 회복 (phục hồi kinh tế) · 투자 (đầu tư) · 이자/대출 (lãi suất/vay)',
            },
          ],
        },
      ],
    },

    'vocab-05': {
      title: 'Mạng Từ vựng Day 13–15: Y tế, Phòng bệnh & Quản lý Căng thẳng',
      subtitle: 'Chuỗi từ vựng khám chữa bệnh, triệu chứng và bài đọc khoa học sức khỏe thường xuyên có mặt ở TOPIK II.',
      scenarios: [
        {
          id: 'v05',
          label: '🩺 Chuỗi Y tế: Triệu chứng → Chẩn đoán → Điều trị & Phòng ngừa',
          nodes: [
            { id: 'sym', x: 95, y: 115, title: 'Triệu chứng', sub: '증상 · 통증 · 피로', color: 'rose' },
            { id: 'diag', x: 335, y: 115, title: 'Khám & Chẩn đoán', sub: '진료 · 검진 · 처방', color: 'amber' },
            { id: 'cure', x: 575, y: 115, title: 'Điều trị', sub: '치료 · 회복 · 복용', color: 'blue' },
            { id: 'prev', x: 800, y: 115, title: 'Phòng bệnh', sub: '예방 · 면역력 · 습관', color: 'emerald' },
          ],
          steps: [
            {
              from: 'sym', to: 'diag', color: 'rose', label: 'Phát hiện bệnh',
              badge: 'BƯỚC 1 / 3 · TRIỆU CHỨNG & KHÁM BỆNH',
              headline: '증상이 나타나다 (xuất hiện triệu chứng) · 건강 검진을 받다 (khám sức khỏe định kỳ) · 진단을 내리다 (chẩn đoán)',
              detail: 'Phân biệt: 진료 (khám bệnh) · 처방전 (đơn thuốc) · 약을 복용하다 (uống thuốc — văn viết trang trọng thay 먹다).',
              telemetry: 'MEDICAL: 불면증 (mất ngủ) · 소화 불량 (khó tiêu) · 만성 피로 (mệt mỏi mãn tính)',
            },
            {
              from: 'diag', to: 'cure', color: 'blue', label: 'Hồi phục',
              badge: 'BƯỚC 2 / 3 · ĐIỀU TRỊ & TÁC DỤNG PHỤ',
              headline: '치료 효과가 있다 (có hiệu quả điều trị) · 부작용 (tác dụng phụ) · 완치되다 (khỏi hoàn toàn)',
              detail: 'Bài đọc khoa học hay so sánh ưu điểm và 부작용 (tác dụng phụ) của một phương pháp hay thực phẩm chức năng.',
              telemetry: 'PAIR: 악화되다 (trở nặng) ↔ 호전되다 (chuyển biến tốt)',
            },
            {
              from: 'cure', to: 'prev', color: 'emerald', label: 'Phòng ngừa chủ động',
              badge: 'BƯỚC 3 / 3 · SỨC KHỎE TINH THẦN & THỂ CHẤT',
              headline: '면역력을 높이다 (tăng miễn dịch) · 스트레스를 해소하다 (giải tỏa stress) · 규칙적인 식습관 (thói quen ăn điều độ)',
              detail: 'Rất dễ dùng làm dẫn chứng thực tế trong bài viết nghị luận TOPIK II!',
              telemetry: 'WELLNESS: 질병을 예방하다 · 충분한 수면을 취하다',
            },
          ],
        },
      ],
    },

    'vocab-06': {
      title: 'Mạng Từ vựng Day 16–18: Môi trường (환경), Khí hậu & Đô thị Xanh',
      subtitle: 'Chuỗi Nhân – Quả – Giải pháp của chủ đề Môi trường: cực kỳ hay ra trong bài Đọc 30–50 và Viết Câu 54.',
      scenarios: [
        {
          id: 'v06',
          label: '🌍 Chuỗi Nhân – Quả – Giải pháp Chủ đề Môi trường TOPIK II',
          nodes: [
            { id: 'cause', x: 95, y: 115, title: 'Nguyên nhân', sub: '온실가스 · 일회용품', color: 'rose' },
            { id: 'impact', x: 335, y: 115, title: 'Hệ quả Khí hậu', sub: '지구 온난화 · 이상 기후', color: 'amber' },
            { id: 'act', x: 575, y: 115, title: 'Giải pháp', sub: '재활용 · 친환경 · 절약', color: 'emerald' },
            { id: 'goal', x: 800, y: 115, title: 'Mục tiêu', sub: '지속 가능한 발전', color: 'blue' },
          ],
          steps: [
            {
              from: 'cause', to: 'impact', color: 'rose', label: 'Ô nhiễm gia tăng',
              badge: 'BƯỚC 1 / 3 · TỪ VỰNG Ô NHIỄM',
              headline: '대기 오염 (ô nhiễm không khí) · 미세먼지 (bụi mịn) · 일회용품 남용 (lạm dụng đồ dùng 1 lần)',
              detail: 'Gắn động từ học thuật: 환경이 파괴되다 (môi trường bị hủy hoại), 온실가스를 배출하다 (thải khí nhà kính).',
              telemetry: 'PROBLEM: 지구 온난화 (nóng lên toàn cầu) · 생태계 파괴 (phá hủy hệ sinh thái)',
            },
            {
              from: 'impact', to: 'act', color: 'emerald', label: 'Hành động Xanh',
              badge: 'BƯỚC 2 / 3 · BIỆN PHÁP BẢO VỆ',
              headline: '분리배출 (phân loại rác) · 재활용하다 (tái chế) · 친환경 제품 (sản phẩm thân thiện môi trường) · 대중교통 이용',
              detail: 'Phân biệt: 자원을 절약하다 (tiết kiệm tài nguyên) vs 대체 에너지를 개발하다 (phát triển năng lượng thay thế).',
              telemetry: 'SOLUTION: 탄소 중립 (trung hòa carbon) · 일회용품 사용을 줄이다',
            },
            {
              from: 'act', to: 'goal', color: 'blue', label: 'Tương lai bền vững',
              badge: 'BƯỚC 3 / 3 · CÂU KẾT ĂN ĐIỂM CÂU 54',
              headline: '개인의 실천뿐만 아니라 정부의 적극적인 정책 지원이 병행되어야 한다',
              detail: 'Câu "vạn năng" kết bài cho mọi đề môi trường: cần song hành giữa hành động cá nhân và chính sách nhà nước!',
              telemetry: 'ESSAY CLOSER: 지속 가능한 미래를 위해 환경을 보존해야 한다',
            },
          ],
        },
      ],
    },

    'vocab-07': {
      title: 'Mạng Từ vựng Day 19–21: Văn hóa Truyền thống, Nghệ thuật & Đa văn hóa',
      subtitle: 'Nắm trọn bộ từ vựng về bảo tồn di sản (보존), kế thừa sáng tạo (계승) và giao lưu văn hóa trong bài Đọc học thuật.',
      scenarios: [
        {
          id: 'v07',
          label: '🎭 Trục Văn hóa: Truyền thống → Bảo tồn → Sáng tạo Hiện đại',
          nodes: [
            { id: 'trad', x: 95, y: 115, title: 'Truyền thống', sub: '문화유산 · 풍습', color: 'amber' },
            { id: 'keep', x: 335, y: 115, title: 'Bảo tồn & Kế thừa', sub: '보존 · 계승하다', color: 'emerald' },
            { id: 'art', x: 575, y: 115, title: 'Nghệ thuật & Hallyu', sub: '공연 · 전시 · 콘텐츠', color: 'violet' },
            { id: 'multi', x: 800, y: 115, title: 'Đa văn hóa', sub: '다문화 · 다양성 존중', color: 'blue' },
          ],
          steps: [
            {
              from: 'trad', to: 'keep', color: 'amber', label: 'Gìn giữ giá trị',
              badge: 'BƯỚC 1 / 3 · DI SẢN & LỊCH SỬ',
              headline: '전통을 계승하다 (kế thừa truyền thống) · 문화재를 보존하다 (bảo tồn di sản) · 역사적 가치 (giá trị lịch sử)',
              detail: 'Cặp động từ hay đi chung: 보존 (bảo tồn nguyên vẹn) + 발전 (phát triển phù hợp thời đại).',
              telemetry: 'HERITAGE: 고유하다 (độc đáo riêng có) · 조상 (tổ tiên) · 풍습 (phong tục)',
            },
            {
              from: 'keep', to: 'art', color: 'violet', label: 'Sáng tạo văn hóa',
              badge: 'BƯỚC 2 / 3 · NGHỆ THUẬT & THƯỞNG THỨC',
              headline: '작품을 감상하다 (thưởng thức tác phẩm) · 전시회를 관람하다 (xem triển lãm) · 독창적 (độc đáo sáng tạo)',
              detail: 'Phân biệt: 감상하다 (cảm thụ tranh/nhạc/phim) vs 관람하다 (xem biểu diễn/triển lãm tại chỗ).',
              telemetry: 'ARTS: 예술적 감각 · 대중문화 (văn hóa đại chúng) · 한류 열풍',
            },
            {
              from: 'art', to: 'multi', color: 'blue', label: 'Hội nhập đa văn hóa',
              badge: 'BƯỚC 3 / 3 · ĐA VĂN HÓA & ĐỊNH KIẾN',
              headline: '문화적 차이를 인정하다 (thừa nhận khác biệt văn hóa) · 편견을 없애다 (xóa bỏ định kiến)',
              detail: 'Chủ đề rất quen thuộc ở các bài đọc 35–41 về xã hội đa văn hóa (다문화 사회) tại Hàn Quốc.',
              telemetry: 'MULTICULTURAL: 상호 존중 (tôn trọng lẫn nhau) · 고정관념 (định kiến cố hữu)',
            },
          ],
        },
      ],
    },

    'vocab-08': {
      title: 'Mạng Từ vựng Day 22–24: Khoa học, Trí tuệ nhân tạo (AI) & Truyền thông',
      subtitle: 'Khung phân tích 2 mặt (Ưu điểm vs Nhược điểm) của Công nghệ & Mạng xã hội — đề tài có tần suất xuất hiện cao nhất ở Câu 54.',
      scenarios: [
        {
          id: 'v08',
          label: '🤖 Phân tích 2 mặt Công nghệ & Truyền thông (Ưu điểm vs Rủi ro)',
          nodes: [
            { id: 'tech', x: 95, y: 115, title: 'Công nghệ & SNS', sub: '인공지능 · 디지털', color: 'blue' },
            { id: 'pro', x: 375, y: 60, title: 'Mặt Tích cực (순기능)', sub: '편리성 · 정보 공유', color: 'emerald' },
            { id: 'con', x: 375, y: 170, title: 'Mặt Tiêu cực (역기능)', sub: '개인정보 유출 · 가짜 뉴스', color: 'rose' },
            { id: 'bal', x: 735, y: 115, title: 'Góc nhìn Cân bằng', sub: '비판적 수용 · 윤리', color: 'violet' },
          ],
          steps: [
            {
              from: 'tech', to: 'pro', color: 'emerald', label: 'Lợi ích (순기능)',
              badge: 'BƯỚC 1 / 3 · ƯU ĐIỂM CÔNG NGHỆ',
              headline: '생활이 편리해지다 (cuộc sống tiện lợi hơn) · 시공간을 초월하다 (vượt qua giới hạn không gian - thời gian)',
              detail: 'Dùng từ Hán-Hàn đắt giá: 순기능 (chức năng tích cực), 효율성을 극대화하다 (tối đa hóa hiệu suất).',
              telemetry: 'PROS: 신속한 정보 전달 · 자동화 (tự động hóa) · 비대면 (không tiếp xúc)',
            },
            {
              from: 'tech', to: 'con', color: 'rose', label: 'Rủi ro (역기능)',
              badge: 'BƯỚC 2 / 3 · MẶT TRÁI & HỆ LỤY',
              headline: '개인정보 유출 (rò rỉ dữ liệu cá nhân) · 사생활 침해 (xâm phạm đời tư) · 디지털 격차 (khoảng cách số)',
              detail: 'Đi kèm với truyền thông: 허위 정보 / 가짜 뉴스 (tin giả), 중독되다 (nghiện smartphone/SNS).',
              telemetry: 'CONS: 역기능 (tác hại ngược) · 의존도가 높아지다 (phụ thuộc cao)',
            },
            {
              from: 'con', to: 'bal', color: 'violet', label: 'Giải pháp Câu 54',
              badge: 'BƯỚC 3 / 3 · THÁI ĐỘ SỬ DỤNG ĐÚNG ĐẮN',
              headline: '정보를 비판적으로 수용하다 (tiếp nhận thông tin có tư duy phản biện) · 기술 윤리를 확립하다 (thiết lập đạo đức công nghệ)',
              detail: 'Một bài Câu 54 điểm cao luôn nêu đủ cả 순기능, 역기능 rồi chốt bằng giải pháp quản lý & giáo dục người dùng.',
              telemetry: 'BALANCE: 기술의 혜택을 누리되 부작용을 최소화해야 한다',
            },
          ],
        },
      ],
    },

    'vocab-09': {
      title: 'Mạng Từ vựng Day 25–27: Thời sự Xã hội, Dân số & Chính sách Pháp luật',
      subtitle: 'Làm chủ từ vựng tin tức thời sự (저출산, 고령화, 복지, 법안) để xử lý mượt mà phần Nghe bản tin & Đọc báo Câu 25–50.',
      scenarios: [
        {
          id: 'v09',
          label: '🏛️ Chuỗi Thời sự: Vấn đề Xã hội → Chính sách → Thực thi & Tranh luận',
          nodes: [
            { id: 'issue', x: 95, y: 115, title: 'Vấn đề Xã hội', sub: '저출산 · 고령화', color: 'rose' },
            { id: 'pol', x: 340, y: 115, title: 'Chính sách & Luật', sub: '제도 · 법안 · 규제', color: 'amber' },
            { id: 'debate', x: 580, y: 115, title: 'Tranh luận Công luận', sub: '찬반 · 여론 · 갈등', color: 'violet' },
            { id: 'solve', x: 805, y: 115, title: 'Đồng thuận Xã hội', sub: '합의 · 복지 확대', color: 'emerald' },
          ],
          steps: [
            {
              from: 'issue', to: 'pol', color: 'rose', label: 'Thách thức lớn',
              badge: 'BƯỚC 1 / 3 · VẤN ĐỀ DÂN SỐ & BẤT BÌNH ĐẲNG',
              headline: '저출산 (tỷ lệ sinh thấp) · 고령화 (già hóa dân số) · 양극화 (phân hóa giàu nghèo) · 1인 가구 (hộ độc thân)',
              detail: 'Động từ đi kèm: 심화되다 (trầm trọng thêm), 대책을 마련하다 (lập đối sách), 제도를 개선하다 (cải thiện chế độ).',
              telemetry: 'DEMOGRAPHICS: 인구 감소 · 세대 갈등 (mâu thuẫn thế hệ)',
            },
            {
              from: 'pol', to: 'debate', color: 'amber', label: 'Ban hành & Phản ứng',
              badge: 'BƯỚC 2 / 3 · CHÍNH SÁCH & DƯ LUẬN',
              headline: '정책을 시행하다 (thi hành chính sách) · 규제를 강화하다 ↔ 완화하다 (siết chặt ↔ nới lỏng quy định)',
              detail: 'Trong bản tin thường gặp: 찬성과 반대 의견이 팽팽하다 (ý kiến ủng hộ và phản đối ngang sức nhau).',
              telemetry: 'LAW & POLICY: 법을 준수하다 (tuân thủ luật) · 권리와 의무 (quyền & nghĩa vụ)',
            },
            {
              from: 'debate', to: 'solve', color: 'emerald', label: 'Hướng giải quyết',
              badge: 'BƯỚC 3 / 3 · ĐỒNG THUẬN & PHÚC LỢI',
              headline: '사회적 합의를 이끌어 내다 (tạo đồng thuận xã hội) · 복지 제도를 확충하다 (mở rộng phúc lợi)',
              detail: 'Chỉ cần nhớ 12 cụm động từ chính sách này, bạn sẽ hiểu mạch văn bài đọc 44–50 nhanh gấp đôi!',
              telemetry: 'CONSENSUS: 갈등을 해결하다 · 공익 (lợi ích công cộng)',
            },
          ],
        },
      ],
    },

    'vocab-10': {
      title: 'Mạng Từ vựng Day 28–30: Đòn bẩy Gốc Hán-Hàn (한자어) & Thành ngữ TOPIK II',
      subtitle: 'Hiểu 1 gốc Hán-Hàn = mở khóa 5–10 từ vựng trung-cao cấp ngay trong phòng thi mà không cần tra từ điển!',
      scenarios: [
        {
          id: 'v10',
          label: '🔑 Kỹ thuật Giải mã Gốc Hán-Hàn (1 Gốc → 6 Từ TOPIK II)',
          nodes: [
            { id: 'hanja', x: 95, y: 115, title: 'Gốc Hán-Hàn', sub: '불(不) · 과(過) · 재(再)', color: 'amber' },
            { id: 'w1', x: 355, y: 55, title: '불(不) = Không', sub: '불만 · 불법 · 불필요', color: 'rose' },
            { id: 'w2', x: 355, y: 175, title: '재(再) = Lại/Tái', sub: '재활용 · 재발 · 재생', color: 'emerald' },
            { id: 'idiom', x: 715, y: 115, title: 'Thành ngữ & Tục ngữ', sub: '발이 넓다 · 식은 죽 먹기', color: 'violet' },
          ],
          steps: [
            {
              from: 'hanja', to: 'w1', color: 'rose', label: 'Tiền tố Phủ định',
              badge: 'BƯỚC 1 / 3 · BỘ TIỀN TỐ ĐẢO NGHĨA (불·비·무·미)',
              headline: '불(不): 불가능 (bất khả) · 비(非): 비대면 (không gặp mặt) · 무(無): 무료 (miễn phí) · 미(未): 미성년자 (chưa thành niên)',
              detail: 'Gặp từ mới trong đề đọc, chỉ cần tách tiền tố Hán-Việt là đoán chuẩn nghĩa tới 85%!',
              telemetry: 'PREFIX HACK: 불(bất) · 비(phi) · 무(vô) · 미(vị/chưa) · 과(quá)',
            },
            {
              from: 'hanja', to: 'w2', color: 'emerald', label: 'Tiền tố Hành động',
              badge: 'BƯỚC 2 / 3 · BỘ HẬU TỐ NHẬN DIỆN TỪ LOẠI',
              headline: '-화(化 = hóa): 대중화, 고령화 | -성(性 = tính): 가능성, 효율성 | -적(的 = thuộc về): 적극적, 객관적',
              detail: 'Nắm bộ hậu tố -화 / -성 / -적 / -률(tỷ lệ) giúp bạn tự lắp ráp danh từ học thuật chuẩn chỉnh cho Câu 53–54.',
              telemetry: 'SUFFIX HACK: 증가율 (tỷ lệ tăng) · 다양성 (tính đa dạng) · 세계화 (toàn cầu hóa)',
            },
            {
              from: 'w2', to: 'idiom', color: 'violet', label: 'Thành ngữ ăn điểm',
              badge: 'BƯỚC 3 / 3 · THÀNH NGỮ & TỤC NGỮ HAY RA THI NHẤT',
              headline: '발이 넓다 (quan hệ rộng) · 눈이 높다 (kén chọn) · 귀가 얇다 (cả tin) · 손이 크다 (hào phóng)',
              detail: 'Cộng tục ngữ hay gặp: 가는 말이 고와야 오는 말이 곱다 (Lời nói chẳng mất tiền mua), 소 잃고 외양간 고친다 (Mất bò mới lo làm chuồng).',
              telemetry: 'IDIOM: 마음을 먹다 (quyết tâm) · 한눈을 팔다 (lơ đãng) · 입이 무겁다 (kín miệng)',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // CUỐN 03: TOPIK 쓰기의 모든 것 (12 SƠ ĐỒ TƯ DUY VIẾT CÂU 51–54)
    // =========================================================================
    'writing-01': {
      title: 'Quy trình 5 Phút Giải Câu 51 (Thực dụng · Dạng 1–5)',
      subtitle: 'Đi đúng 3 bước: Đọc Tiêu đề → Quét dấu câu cuối ngoặc → Chốt đuôi trang trọng -습니다 / -습니까?.',
      scenarios: [{
        id: 'wr01', label: 'Luồng xử lý Câu 51',
        nodes: [
          { id: 't', x: 95, y: 115, title: 'Đọc Tiêu đề', sub: 'Thông báo / Q&A / Cấm', color: 'violet' },
          { id: 'p', x: 345, y: 115, title: 'Soi Dấu cuối ngoặc', sub: '( ). · ( )? · ( )', color: 'amber' },
          { id: 'f', x: 605, y: 60, title: 'Đuôi Kết thúc', sub: '-습니다 / -습니까?', color: 'emerald' },
          { id: 'c', x: 605, y: 170, title: 'Đuôi Nối (không dấu)', sub: '-(으)면 / -지만 / -아서', color: 'blue' },
        ],
        steps: [
          { from: 't', to: 'p', color: 'violet', label: 'Xác định mục đích', badge: 'BƯỚC 1 / 3', headline: 'Xác định ngay loại văn bản & từ nối trước-sau ô trống', detail: 'Đọc tiêu đề biết ngay đang thông báo tuyển sinh, hỏi học phí, cấm đoán hay xin lượng thứ bảo trì.', telemetry: 'CLUE: 그리고 · 그런데 · 만약 · 혹시 · 불편을 드려' },
          { from: 'p', to: 'f', color: 'emerald', label: 'Có dấu . hoặc ?', badge: 'BƯỚC 2 / 3', headline: 'Có dấu ( . ) dùng -습니다/-시기 바랍니다 · Có dấu ( ? ) dùng -습니까?', detail: 'Tuyệt đối không dùng văn nói -아/어요 hay văn viết -는다/ㄴ다 ở Câu 51.', telemetry: 'EX: 신청해 주시기 바랍니다. / 이용할 수 있습니까?' },
          { from: 'p', to: 'c', color: 'blue', label: 'Không có dấu câu', badge: 'BƯỚC 3 / 3', headline: 'Ô trống giữa câu (không có dấu .) → BẮT BUỘC dùng đuôi nối!', detail: 'Lỗi mất điểm hay gặp nhất là điền -습니다 vào ô trống giữa câu không có dấu chấm.', telemetry: 'EX: 필요한 것이 있으면 (전화해 주시기 바랍니다).' },
        ],
      }],
    },

    'writing-02': {
      title: 'Ma trận 5 Dạng Giao tiếp Ứng xử Lịch sự (Câu 51 · Dạng 6–10)',
      subtitle: 'Chọn đúng sắc thái mềm mại cho Email & Thư tín: Nhờ vả, Từ chối khéo, Mời, Xin lỗi, Kiến nghị.',
      scenarios: [{
        id: 'wr02', label: 'Ứng xử Câu 51',
        nodes: [
          { id: 'ctx', x: 95, y: 115, title: 'Quan hệ giao tiếp', sub: 'Email / Thư góp ý', color: 'violet' },
          { id: 'req', x: 375, y: 55, title: 'Nhờ vả / Kiến nghị', sub: '주시면 감사/좋겠습니다', color: 'emerald' },
          { id: 'ref', x: 375, y: 175, title: 'Từ chối / Xin lỗi', sub: '고 싶지만 / 게 되어 죄송', color: 'rose' },
          { id: 'end', x: 745, y: 115, title: 'Câu chốt thiện chí', sub: '다음 기회에 / 주의하겠습니다', color: 'blue' },
        ],
        steps: [
          { from: 'ctx', to: 'req', color: 'emerald', label: 'Đề nghị mềm mại', badge: 'BƯỚC 1 / 3', headline: 'Nhờ vả: V-아/어 주시면 감사하겠습니다 · Kiến nghị: V-아/어 주시면 좋겠습니다', detail: 'Mềm mại và lịch sự hơn nhiều so với mệnh lệnh thẳng.', telemetry: 'EX: 서류를 확인해 주시면 감사하겠습니다.' },
          { from: 'ctx', to: 'ref', color: 'rose', label: 'Từ chối lịch sự', badge: 'BƯỚC 2 / 3', headline: 'Từ chối khéo luôn bày tỏ mong muốn trước rồi mới nêu lý do!', detail: 'Dùng -고 싶지만 (rất muốn nhưng...) hoặc -게 되어 죄송합니다 (xin lỗi vì đành phải...).', telemetry: 'EX: 꼭 참석하고 싶지만 출장 때문에 어렵게 되었습니다.' },
          { from: 'ref', to: 'end', color: 'blue', label: 'Giữ mối quan hệ', badge: 'BƯỚC 3 / 3', headline: 'Hứa hẹn dịp sau hoặc cam kết khắc phục bằng -겠습니다', detail: 'Tạo kết thư hoàn hảo chuẩn văn hóa giao tiếp Hàn Quốc.', telemetry: 'EX: 다음 모임에는 꼭 참석하겠습니다.' },
        ],
      }],
    },

    'writing-03': {
      title: 'Bản đồ Logic 4 Mô hình Đoạn văn Câu 52 (Diễn dịch – Chuyển ngoặt)',
      subtitle: 'Câu 52 dùng 100% đuôi -는다/ㄴ다/다 — đọc từ nối để suy ra ngay chiều nghĩa của ô trống.',
      scenarios: [{
        id: 'wr03', label: 'Logic Câu 52',
        nodes: [
          { id: 'top', x: 95, y: 115, title: 'Câu Chủ đề (화제)', sub: 'Hiện tượng / Thói quen', color: 'violet' },
          { id: 'why', x: 375, y: 55, title: 'Giải thích / Ví dụ', sub: '왜냐하면 / 예를 들어', color: 'blue' },
          { id: 'flip', x: 375, y: 175, title: 'Chuyển ngoặt', sub: '그러나 / 오히려', color: 'rose' },
          { id: 'out', x: 745, y: 115, title: 'Chốt văn viết', sub: '따라서 ~해야 한다', color: 'emerald' },
        ],
        steps: [
          { from: 'top', to: 'why', color: 'blue', label: 'Cùng chiều (+)', badge: 'BƯỚC 1 / 3', headline: 'Thấy 왜냐하면 → khóa cuối câu bằng -기 때문이다', detail: '90% từ vựng cần điền đã nằm sẵn ngay trong câu chủ đề phía trước.', telemetry: 'EX: 왜냐하면 체온을 유지해 주기 때문이다.' },
          { from: 'top', to: 'flip', color: 'rose', label: 'Đảo chiều (−)', badge: 'BƯỚC 2 / 3', headline: 'Thấy 그러나 / 하지만 → đảo nghĩa động từ/tính từ câu trước!', detail: 'Ví dụ câu trước là 건강에 좋다 → sau 그러나 điền 오히려 해가 될 수 있다.', telemetry: 'EX: 그러나 지나치게 먹으면 오히려 건강을 해친다.' },
          { from: 'flip', to: 'out', color: 'emerald', label: 'Chốt -는다/ㄴ다', badge: 'BƯỚC 3 / 3', headline: 'Kiểm tra đuôi văn viết: V(-는다/ㄴ다) · A/있다(-다)', detail: 'Tuyệt đối tránh bẫy 있는다 ❌ hay 크는다 ❌.', telemetry: 'EX: 따라서 정해진 양에 맞게 섭취해야 한다.' },
        ],
      }],
    },

    'writing-04': {
      title: 'Kỹ thuật "Soi Gương Đối Xứng" cho 3 Mô hình Nâng cao Câu 52',
      subtitle: 'Áp dụng cho Trích dẫn tục ngữ, Phân tích Ưu–Nhược điểm và So sánh 2 đối tượng trái chiều.',
      scenarios: [{
        id: 'wr04', label: '3 Mô hình Nâng cao',
        nodes: [
          { id: 'a', x: 95, y: 115, title: 'Trích dẫn / Nhóm A', sub: '속담 · 장점 · 아침형', color: 'violet' },
          { id: 'b', x: 395, y: 115, title: 'Cầu nối Soi gương', sub: '이는 ~다는 뜻 · 반면에', color: 'amber' },
          { id: 'c', x: 735, y: 115, title: 'Nhóm B / Kết luận', sub: '단점 · 보완해야 한다', color: 'emerald' },
        ],
        steps: [
          { from: 'a', to: 'b', color: 'violet', label: 'Trích dẫn / Giải nghĩa', badge: 'BƯỚC 1 / 2', headline: 'Gặp tục ngữ \'~\'라는 말이 있다 → giải nghĩa bằng 이는 ~다는 뜻이다', detail: 'Trích dẫn nghiên cứu: 연구 결과에 따르면 ~다고 한다.', telemetry: 'EX: 이는 시작하면 절반은 이룬 것과 같다는 뜻이다.' },
          { from: 'b', to: 'c', color: 'emerald', label: 'Đối xứng 반면에', badge: 'BƯỚC 2 / 2', headline: 'Soi gương cấu trúc: A는 ~장점이 있다 ↔ 반면에 B는 ~단점도 있다', detail: 'Hoặc đối xứng 2 đối tượng rồi chốt cân bằng bằng 보완해야 한다.', telemetry: 'EX: 반면에 저녁형 인간은 밤에 업무 효율이 높다.' },
        ],
      }],
    },

    'writing-05': {
      title: 'Kiến trúc 3 Khối Câu 53 (200–300자 · 30 Điểm trong 10 Phút)',
      subtitle: 'Chỉ viết 1 đoạn duy nhất (lùi 1 ô), KHÔNG viết tiêu đề, KHÔNG nêu ý kiến cá nhân!',
      scenarios: [{
        id: 'wr05', label: '3 Khối Câu 53',
        nodes: [
          { id: 'm1', x: 95, y: 115, title: '1. Mở bài (50자)', sub: 'Cơ quan + Đối tượng', color: 'violet' },
          { id: 'm2', x: 380, y: 115, title: '2. Biểu đồ (120자)', sub: 'Thứ hạng / Tăng-Giảm', color: 'blue' },
          { id: 'm3', x: 695, y: 115, title: '3. Hộp thông tin (100자)', sub: 'Nguyên nhân / Triển vọng', color: 'emerald' },
        ],
        steps: [
          { from: 'm1', to: 'm2', color: 'violet', label: '조사 개요 → 현황', badge: 'BƯỚC 1 / 2', headline: '[기관]에서 [대상]을 대상으로 [주제]에 대해 조사했다.', detail: 'Vào thẳng số liệu bằng 조사 결과에 따르면 — không lan man!', telemetry: 'EX: 2015년 54조 원에서 2018년 110조 원으로 2배 급증했다.' },
          { from: 'm2', to: 'm3', color: 'emerald', label: 'Nối sang Hộp phải', badge: 'BƯỚC 2 / 2', headline: 'Dùng 반면에 đối chiếu 2 nhóm rồi chuyển sang hộp Nguyên nhân/Triển vọng', detail: 'Đảm bảo tổng số chữ nằm gọn trong 250–290자 (13–15 dòng giấy 원고지).', telemetry: 'EX: 반면에 스마트폰 이용 비중은 62%로 크게 상승했다.' },
        ],
      }],
    },

    'writing-06': {
      title: '7 Mô-đun Chuyển Gạch Đầu Dòng Khô → Câu Văn Cấp 5–6 (Câu 53)',
      subtitle: 'Mọi cụm danh từ trong đề (취업난 심화, 제도 개선) đều mở rộng thành mệnh đề động từ mượt mà.',
      scenarios: [{
        id: 'wr06', label: '7 Hộp Thông tin',
        nodes: [
          { id: 'box', x: 95, y: 115, title: 'Từ khóa Đề (N)', sub: '취업난 심화 / 대책', color: 'amber' },
          { id: 'c1', x: 385, y: 55, title: 'Nguyên nhân (원인)', sub: '첫째 ~기 때문이다', color: 'violet' },
          { id: 'c2', x: 385, y: 175, title: 'Đối sách / Hiệu quả', sub: '~해야 한다 / 기대된다', color: 'emerald' },
          { id: 'c3', x: 740, y: 115, title: 'Triển vọng (전망)', sub: '~할 것으로 전망된다', color: 'blue' },
        ],
        steps: [
          { from: 'box', to: 'c1', color: 'violet', label: 'Mở rộng Nguyên nhân', badge: 'BƯỚC 1 / 3', headline: '이러한 현상이 나타난 원인으로는 두 가지를 들 수 있다.', detail: 'Tách rõ 첫째 (~기 때문이다) và 둘째 (~에도 그 원인이 있다) để tránh lặp cấu trúc.', telemetry: 'EX: 첫째, 대졸자의 취업난이 심화되었기 때문이다.' },
          { from: 'box', to: 'c2', color: 'emerald', label: 'Giải pháp / Ưu-Nhược', badge: 'BƯỚC 2 / 3', headline: 'Đổi cụm N → động từ hành động hoặc cặp 장점 ↔ 반면에 단점', detail: 'Ví dụ: 인식 개선 → 인식을 개선해야 한다; 인건비 절감 → 인건비를 절감할 수 있다.', telemetry: 'EX: 우선 시민들의 인식을 개선해야 한다.' },
          { from: 'c1', to: 'c3', color: 'blue', label: 'Chốt Dự báo', badge: 'BƯỚC 3 / 3', headline: 'Khóa bài bằng 이러한 추세가 계속된다면 ~할 것으로 전망된다', detail: 'Cụm dự báo chuẩn sách gốc trang 92, dùng cho mọi mốc năm tương lai (2030년...).', telemetry: 'EX: 2030년에는 60%에 그칠 것으로 전망된다.' },
        ],
      }],
    },

    'writing-07': {
      title: 'Ma trận Lắp ghép 8 Dạng Đề 300 Chữ Hoàn Chỉnh (Câu 53)',
      subtitle: 'Ghép 3 mảnh ghép thành 1 đoạn văn 250–290 chữ khớp mọi kỳ thi TOPIK II từ Kỳ 35 đến Kỳ 96.',
      scenarios: [{
        id: 'wr07', label: '8 Khuôn 300자',
        nodes: [
          { id: 's1', x: 95, y: 115, title: 'Khung 1–2', sub: '현황-원인(-방안)', color: 'violet' },
          { id: 's2', x: 345, y: 115, title: 'Khung 3–5', sub: '원인-전망/과제/배경', color: 'blue' },
          { id: 's3', x: 595, y: 115, title: 'Khung 6–8', sub: '영향 · 효과 · 장단점', color: 'emerald' },
          { id: 'ok', x: 805, y: 115, title: 'Đạt 28–30đ', sub: '250–290자 · 0 lỗi', color: 'amber' },
        ],
        steps: [
          { from: 's1', to: 's2', color: 'violet', label: 'Bổ sung tương lai', badge: 'BƯỚC 1 / 3', headline: 'Nhóm phổ biến nhất (Kỳ 64, 83): Biểu đồ + 2 Nguyên nhân + Dự báo', detail: 'Nếu hộp có tới 3 mục, gộp 2 nguyên nhân vào 1 câu (A와 B로 인한 것으로 분석된다) để không vượt 300 chữ.', telemetry: 'EX: 1인 가구 비율이 2030년에는 42%를 돌파할 것으로 전망된다.' },
          { from: 's2', to: 's3', color: 'blue', label: 'Nhóm Tác động', badge: 'BƯỚC 2 / 3', headline: 'Nhóm Hiệu quả / Ưu-Nhược điểm (Kỳ 47, 60, 76)', detail: 'Dùng ~뿐만 아니라 ~에도 효과가 있다 hoặc 장점으로는 ~ 꼽을 수 있다. 반면에 ~ 단점도 지적된다.', telemetry: 'EX: 무인 매장 수가 4배 급증한 것으로 나타났다.' },
          { from: 's3', to: 'ok', color: 'emerald', label: 'Soát 60 giây', badge: 'BƯỚC 3 / 3', headline: 'Kiểm tra đủ 100% số liệu đề + 13–15 dòng giấy 원고지', detail: 'Không thiếu 1 mốc năm hay gạch đầu dòng nào = chắc chắn trên 25/30 điểm!', telemetry: 'CHECK: 1 đoạn · 0 tiêu đề · 0 ý kiến cá nhân' },
        ],
      }],
    },

    'writing-08': {
      title: 'Bộ Lọc Chuyển Đổi 구어체 (Văn nói) → 문어체 (Văn viết Câu 54)',
      subtitle: 'Loại bỏ 4 nhóm lỗi khẩu ngữ để ăn trọn 26 điểm Ngôn ngữ học thuật của Câu 54.',
      scenarios: [{
        id: 'wr08', label: 'Bộ lọc 문어체',
        nodes: [
          { id: 'bad', x: 95, y: 115, title: 'Văn nói (구어체)', sub: '해요 · 근데 · 젤 · 건', color: 'rose' },
          { id: 'f1', x: 380, y: 55, title: 'Đổi Đuôi & Rút gọn', sub: '-는다/다 · 것은/것이', color: 'violet' },
          { id: 'f2', x: 380, y: 175, title: 'Nâng Từ vựng & Nối', sub: '그러나 · 매우 · 앞서', color: 'blue' },
          { id: 'good', x: 740, y: 115, title: 'Chuẩn 문어체', sub: '26đ Ngôn ngữ C54', color: 'emerald' },
        ],
        steps: [
          { from: 'bad', to: 'f1', color: 'rose', label: 'Lọc đuôi & viết tắt', badge: 'BƯỚC 1 / 3', headline: 'Cấm tuyệt đối: -아/어요, -거든요, -잖아요, -ㅂ시다, 건/게/뭘', detail: 'Luôn viết đầy đủ tiểu từ (을/를, 은/는) và đổi đuôi sang -는다/ㄴ다/다 hoặc -아야/어야 한다.', telemetry: 'FIX: 제일 중요한 건 → 가장 중요한 것은' },
          { from: 'bad', to: 'f2', color: 'blue', label: 'Nâng cấp từ nối', badge: 'BƯỚC 2 / 3', headline: 'Thay 근데 → 그러나 · 진짜 → 매우 · 아까 말했는데 → 앞서 언급했듯이', detail: 'Kết hợp từ chỉ thị 이러한, 이는, 이로 인해 để câu trước dính chặt câu sau.', telemetry: 'FIX: 근데 진짜 많아요 → 그러나 매우 많다' },
          { from: 'f1', to: 'good', color: 'emerald', label: 'Văn phong học thuật', badge: 'BƯỚC 3 / 3', headline: 'Bỏ xưng hô 여러분/당신 → dùng 우리 / 개인 / 현대인', detail: 'Giữ giọng văn khách quan, chừng mực xuyên suốt cả 650 chữ.', telemetry: 'CHECK: 0 bị động kép (~되어지다 ❌ → ~되다 ✅)' },
        ],
      }],
    },

    'writing-09': {
      title: 'Cấu trúc 3 Lớp cho 1 Đoạn Văn 200 Chữ (한 단락 쓰기 · Nhóm 1–6)',
      subtitle: 'Mỗi câu hỏi nhỏ của đề Câu 54 = 1 đoạn 180–200 chữ theo đúng 3 lớp không bao giờ bí ý.',
      scenarios: [{
        id: 'wr09', label: '3 Lớp Đoạn văn',
        nodes: [
          { id: 'l1', x: 95, y: 115, title: '1. Câu Chủ đề', sub: '45자 · Trả lời thẳng', color: 'violet' },
          { id: 'l2', x: 365, y: 115, title: '2. Mở rộng 2 Tầng', sub: '100자 · Cá nhân + XH', color: 'blue' },
          { id: 'l3', x: 655, y: 115, title: '3. Câu Chốt đoạn', sub: '45자 · 이처럼 / 결국', color: 'emerald' },
        ],
        steps: [
          { from: 'l1', to: 'l2', color: 'violet', label: 'Đào sâu 2 nhánh', badge: 'BƯỚC 1 / 2', headline: 'Trả lời thẳng câu hỏi nhỏ rồi chẻ 2 ý: 첫째/둘째 hoặc Cá nhân + Xã hội', detail: 'Với đoạn Giải pháp (방안), luôn chia Tầng 1 Cá nhân (개인적 차원) + Tầng 2 Chính phủ/Xã hội (사회적 차원).', telemetry: 'EX: 먼저 개인적 차원에서는 ~해야 한다. 동시에 정부는 ~' },
          { from: 'l2', to: 'l3', color: 'emerald', label: 'Khóa mạch đoạn', badge: 'BƯỚC 2 / 2', headline: 'Chốt đoạn bằng 이처럼 / 결국 ~할 때 비로소 해결될 수 있다', detail: 'Giúp đoạn văn trọn vẹn 180–200 chữ, logic khép kín chuẩn Cấp 5–6.', telemetry: 'EX: 이처럼 배려와 공감을 바탕으로 대화할 때 진정한 소통이 이루어진다.' },
        ],
      }],
    },

    'writing-10': {
      title: '4 Chiến thuật Mở bài (p. 215) & Công thức Tán thành/Phản đối',
      subtitle: 'Không bao giờ chép nguyên đề bài — đặt bút viết Mở bài sắc bén ngay 2 phút đầu tiên!',
      scenarios: [{
        id: 'wr10', label: 'Mở bài & Lập luận',
        nodes: [
          { id: 'op', x: 95, y: 115, title: '4 Kiểu Mở bài', sub: 'Bối cảnh / Định nghĩa', color: 'violet' },
          { id: 'con', x: 380, y: 55, title: 'Nhượng bộ phe kia', sub: '물론 ~에도 일리가 있다', color: 'amber' },
          { id: 'pro', x: 380, y: 175, title: 'Phản chứng giả định', sub: '만약 ~이 없다면', color: 'blue' },
          { id: 'cl', x: 740, y: 115, title: 'Kết bài 60자', sub: '~해야 할 것이다', color: 'emerald' },
        ],
        steps: [
          { from: 'op', to: 'con', color: 'amber', label: 'Lập luận sắc bén', badge: 'BƯỚC 1 / 3', headline: 'Đề Tán thành/Phản đối: Thừa nhận phe kia 1 câu rồi lật ngược bằng 그러나!', detail: 'Giám khảo cực thích tư duy đa chiều trước khi khẳng định lập trường cá nhân.', telemetry: 'EX: 물론 ~라는 주장에도 일리가 있다. 그러나 필자는 ~에 동의한다.' },
          { from: 'op', to: 'pro', color: 'blue', label: 'Tăng chiều sâu', badge: 'BƯỚC 2 / 3', headline: 'Đề Tầm quan trọng: Thêm 1 câu phản chứng "만약 N이/가 없다면..."', detail: 'Chỉ ra hậu quả khi thiếu N làm bật lên giá trị không thể thay thế của N.', telemetry: 'EX: 만약 창의력이 없다면 사회는 정체될 것이다.' },
          { from: 'con', to: 'cl', color: 'emerald', label: 'Chốt hướng tương lai', badge: 'BƯỚC 3 / 3', headline: 'Kết bài 2 câu (60자): Tóm lại + lời kêu gọi ~해야 할 것이다', detail: 'Tuyệt đối không mở thêm luận điểm mới toanh ở Kết bài.', telemetry: 'EX: 이러한 노력이 이어진다면 더욱 건강한 사회로 나아갈 수 있을 것이다.' },
        ],
      }],
    },

    'writing-11': {
      title: 'Bản đồ 4 Đoạn · 650 Chữ Hoàn Chỉnh Cho 5 Dạng Đề Câu 54',
      subtitle: 'Chia đều 90 + 180 + 180 + 200 = 650 chữ, trả lời đúng 100% cả 3 câu hỏi nhỏ của đề thi thật.',
      scenarios: [{
        id: 'wr11', label: 'Bản đồ 650자',
        nodes: [
          { id: 'p1', x: 95, y: 115, title: 'Đoạn 1 · Mở', sub: '~90자 (2–3 câu)', color: 'violet' },
          { id: 'p2', x: 315, y: 115, title: 'Đoạn 2 · Ý 1', sub: '~180자 (Trả lời Q1)', color: 'blue' },
          { id: 'p3', x: 545, y: 115, title: 'Đoạn 3 · Ý 2', sub: '~180자 (Trả lời Q2)', color: 'amber' },
          { id: 'p4', x: 785, y: 115, title: 'Đoạn 4 · Ý 3+Kết', sub: '~200자 (Giải pháp)', color: 'emerald' },
        ],
        steps: [
          { from: 'p1', to: 'p2', color: 'violet', label: 'Mở → Thân 1', badge: 'BƯỚC 1 / 3', headline: 'Mở bài Paraphrase chủ đề (90자) → Thân 1 trả lời câu hỏi 1 (180자)', detail: 'Mỗi đoạn lùi đúng 1 ô đầu dòng trên giấy 원고지.', telemetry: 'KỲ 47: 칭찬의 긍정적 영향 (tự tin, động lực, ví dụ trẻ em)' },
          { from: 'p2', to: 'p3', color: 'amber', label: 'Chuyển sang Ý 2', badge: 'BƯỚC 2 / 3', headline: 'Dùng 반면에 / 그러나 mở Thân 2 trả lời câu hỏi 2 (180자)', detail: 'Đưa 2 ý phụ rõ ràng bằng 우선 / 뿐만 아니라 hoặc 첫째 / 둘째.', telemetry: 'KỲ 47: 반면에 지나친 칭찬의 부정적 영향 (phụ thuộc, sợ thất bại)' },
          { from: 'p3', to: 'p4', color: 'emerald', label: 'Chốt Giải pháp', badge: 'BƯỚC 3 / 3', headline: 'Thân 3 giải pháp 2 tầng + câu kết hướng tương lai (200자)', detail: 'Tổng bài đạt đúng 630–680 chữ — nằm chính giữa vùng điểm tối đa!', telemetry: 'KỲ 47: 과정 중심의 진정성 있는 칭찬 → 658자 chuẩn Cấp 6' },
        ],
      }],
    },

    'writing-12': {
      title: 'Chiến thuật 50 Phút Thực chiến Phòng thi TOPIK II (Câu 51 → 54)',
      subtitle: 'Phân bổ nhịp độ thép 5 + 5 + 10 + 30 phút để chạm mốc 70–88/100 điểm Viết.',
      scenarios: [{
        id: 'wr12', label: '50 Phút Phòng thi',
        nodes: [
          { id: 'q51', x: 95, y: 115, title: '00–10p: C51+52', sub: '20đ · Không sa đà', color: 'blue' },
          { id: 'q53', x: 345, y: 115, title: '10–20p: Câu 53', sub: '30đ · 260자 1 đoạn', color: 'violet' },
          { id: 'q54', x: 595, y: 115, title: '20–47p: Câu 54', sub: '50đ · 4p dàn ý+650자', color: 'emerald' },
          { id: 'chk', x: 805, y: 115, title: '47–50p: Soát lỗi', sub: 'Chính tả & 문어체', color: 'amber' },
        ],
        steps: [
          { from: 'q51', to: 'q53', color: 'blue', label: 'Đúng phút 10 chuyển', badge: 'BƯỚC 1 / 3', headline: 'Đánh nhanh C51 (-습니다) & C52 (-는다/ㄴ다) trong đúng 10 phút', detail: 'Nếu bí 1 ô, đánh dấu để lại — tuyệt đối không để mất giờ của Câu 53 (30đ)!', telemetry: 'TARGET: C51 (8–10đ) + C52 (8–10đ)' },
          { from: 'q53', to: 'q54', color: 'violet', label: 'Đúng phút 20 chuyển', badge: 'BƯỚC 2 / 3', headline: 'Đóng khuôn Câu 53 trong 10 phút → còn trọn 30 phút cho Câu 54', detail: 'Dành 4 phút đầu lập dàn ý 6 từ khóa cho 3 ý hỏi của Câu 54 rồi viết thẳng 1 mạch.', telemetry: 'TARGET: C53 (25–28đ) + C54 (32–42đ)' },
          { from: 'q54', to: 'chk', color: 'emerald', label: '3 phút vàng cuối', badge: 'BƯỚC 3 / 3', headline: 'Soát 4 lỗi: Đuôi văn nói · Tiêu đề · Thiếu tiểu từ · Cách khoảng', detail: 'Chỉ cần sửa 4–5 lỗi chính tả/văn nói trong 3 phút cuối có thể cứu ngay 5–8 điểm!', telemetry: 'FINAL: 70–88/100đ Viết → Bứt phá TOPIK Cấp 5–6!' },
        ],
      }],
    },
  };

  const PALETTE = {
    blue:    { fill: 'var(--pastel-sky-bg)',      stroke: 'var(--indigo)',  title: 'var(--text-strong)', text: 'var(--indigo)',  dot: 'var(--indigo)' },
    emerald: { fill: 'var(--pastel-sage-bg)',     stroke: 'var(--emerald)', title: 'var(--text-strong)', text: 'var(--emerald)', dot: 'var(--emerald)' },
    amber:   { fill: 'var(--pastel-honey-bg)',    stroke: 'var(--amber)',   title: 'var(--text-strong)', text: 'var(--amber)',   dot: 'var(--amber)' },
    rose:    { fill: 'var(--pastel-peach-bg)',    stroke: 'var(--rose)',    title: 'var(--text-strong)', text: 'var(--rose)',    dot: 'var(--rose)' },
    violet:  { fill: 'var(--pastel-lavender-bg)', stroke: 'var(--violet)',  title: 'var(--text-strong)', text: 'var(--violet)',  dot: 'var(--violet)' },
  };

  function clipToBox(a, b, halfW, halfH) {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    if (dx === 0 && dy === 0) return { x: a.x, y: a.y };
    const tx = dx !== 0 ? halfW / Math.abs(dx) : Infinity;
    const ty = dy !== 0 ? halfH / Math.abs(dy) : Infinity;
    const t = Math.min(tx, ty);
    return { x: a.x + dx * t, y: a.y + dy * t };
  }

  function extractHangulForSpeech(str) {
    if (!str) return '';
    const cleaned = String(str)
      .replace(/^[A-Z0-9\s\-–—_/]+:\s*/u, '')
      .replace(/\([^)]*\)/g, ' ')
      .replace(/[→↔·•|]/g, ', ');
    const matches = cleaned.match(/[가-힣0-9\s,.?!~'-]+/g);
    if (!matches) return '';
    return matches.map((s) => s.trim()).filter((s) => /[가-힣]/.test(s)).join('. ');
  }

  function mountFlowLab() {
    const container = document.getElementById('interactiveFlowLab');
    if (!container) return;
    const lessonId = document.body.dataset.lessonId;
    const config = LABS[lessonId];
    if (!config) return;

    let scenarioIdx = 0;
    let activeStepIdx = -1; // -1 = hiển thị trọn vẹn tất cả nhánh, click vào mục 1..N để nhấn mạnh nhánh tương ứng

    function render() {
      const sc = config.scenarios[scenarioIdx];
      const nodeMap = new Map(sc.nodes.map((n) => [n.id, n]));
      const hasFocus = activeStepIdx >= 0 && activeStepIdx < sc.steps.length;
      const activeStep = hasFocus ? sc.steps[activeStepIdx] : null;

      // Detect duplicate / reverse edge pairs so curves fan out cleanly without overlap
      const pairCounts = new Map();
      const pairSeen = new Map();
      sc.steps.forEach((s) => {
        const key = [s.from, s.to].sort().join('::');
        pairCounts.set(key, (pairCounts.get(key) || 0) + 1);
      });

      const markerDefs = sc.steps
        .map((s, idx) => {
          const p = PALETTE[s.color] || PALETTE.blue;
          return `<marker id="flArr-${idx}" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="${p.dot}" />
          </marker>`;
        })
        .join('');

      const edgesSvg = sc.steps
        .map((s, idx) => {
          const a = nodeMap.get(s.from);
          const b = nodeMap.get(s.to);
          if (!a || !b) return '';
          const p = PALETTE[s.color] || PALETTE.blue;
          const isFocused = !hasFocus || idx === activeStepIdx;
          const opacity = isFocused ? '1' : '0.24';
          const strokeW = hasFocus && idx === activeStepIdx ? '2.8' : '2.1';

          const start = clipToBox(a, b, 73, 31);
          const end = clipToBox(b, a, 75, 33);

          const dx = end.x - start.x;
          const dy = end.y - start.y;
          const dist = Math.hypot(dx, dy) || 1;
          const nx = -dy / dist;
          const ny = dx / dist;

          const pairKey = [s.from, s.to].sort().join('::');
          const totalSame = pairCounts.get(pairKey) || 1;
          const seenIdx = pairSeen.get(pairKey) || 0;
          pairSeen.set(pairKey, seenIdx + 1);

          let bend = 0;
          if (totalSame > 1) {
            bend = (seenIdx - (totalSame - 1) / 2) * 34;
          } else if (dx < -40) {
            bend = -34;
          } else if (Math.abs(dy) < 8 && dist > 180) {
            bend = -14;
          }

          const mx = (start.x + end.x) / 2 + nx * bend;
          const my = (start.y + end.y) / 2 + ny * bend;
          const pathD = `M ${start.x.toFixed(1)} ${start.y.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${end.x.toFixed(1)} ${end.y.toFixed(1)}`;

          // Quadratic midpoint at t = 0.5
          const midX = (start.x + 2 * mx + end.x) / 4;
          const midY = (start.y + 2 * my + end.y) / 4;
          const badgeY = Math.max(16, Math.min(214, midY));
          const badgeX = Math.max(16, Math.min(884, midX));

          return `
            <g class="fl-edge-group" data-fl-focus="${idx}" opacity="${opacity}" role="button" tabindex="0" aria-label="Nhấn mạnh bước ${idx + 1}: ${s.label}">
              <path d="${pathD}" fill="none" stroke="${p.dot}" stroke-width="${strokeW}" marker-end="url(#flArr-${idx})" />
              <circle cx="${badgeX.toFixed(1)}" cy="${badgeY.toFixed(1)}" r="12" fill="${p.dot}" stroke="var(--bg-soft)" stroke-width="2.2" />
              <text x="${badgeX.toFixed(1)}" y="${(badgeY + 4).toFixed(1)}" text-anchor="middle" fill="var(--fl-num-ink)" font-size="11.5" font-weight="800" font-family="Inter, Noto Sans KR, Segoe UI, sans-serif">${idx + 1}</text>
            </g>`;
        })
        .join('');

      const nodesSvg = sc.nodes
        .map((n) => {
          const p = PALETTE[n.color] || PALETTE.blue;
          const isRelated = !hasFocus || n.id === activeStep.from || n.id === activeStep.to;
          const opacity = isRelated ? '1' : '0.45';
          const strokeW = hasFocus && isRelated ? 2.5 : 1.7;
          return `
            <g class="fl-node" opacity="${opacity}">
              <rect x="${n.x - 70}" y="${n.y - 28}" width="140" height="56" rx="12" fill="${p.fill}" stroke="${p.stroke}" stroke-width="${strokeW}" />
              <text x="${n.x}" y="${n.y - 4}" text-anchor="middle" fill="${p.title}" font-size="12" font-weight="800" font-family="Inter, Noto Sans KR, Segoe UI, sans-serif">${n.title}</text>
              <text x="${n.x}" y="${n.y + 15}" text-anchor="middle" fill="${p.text}" font-size="10.4" font-weight="600" font-family="Inter, Noto Sans KR, Segoe UI, sans-serif">${n.sub}</text>
            </g>`;
        })
        .join('');

      const scenarioTabs = config.scenarios.length > 1
        ? `<div class="fl-scenarios">
            ${config.scenarios
              .map(
                (item, idx) =>
                  `<button type="button" class="fl-tab ${idx === scenarioIdx ? 'active' : ''}" data-fl-scenario="${idx}">${item.label}</button>`
              )
              .join('')}
          </div>`
        : '';

      const notesHtml = sc.steps
        .map((s, idx) => {
          const p = PALETTE[s.color] || PALETTE.blue;
          const isFocused = idx === activeStepIdx;
          const speakText = extractHangulForSpeech(s.telemetry) || extractHangulForSpeech(s.headline);
          const ttsBtn = speakText
            ? `<button type="button" class="fl-note-tts" data-fl-speak="${speakText.replace(/"/g, '&quot;')}" title="Nghe phát âm tiếng Hàn" aria-label="Nghe ví dụ tiếng Hàn">🔊</button>`
            : '';
          return `
            <div class="fl-note-card ${isFocused ? 'is-focused' : ''}" data-fl-focus="${idx}" style="border-left-color:${p.dot};">
              <div class="fl-note-head">
                <span class="fl-note-num" style="background:${p.dot};">${idx + 1}</span>
                <span class="fl-note-tag" style="background:${p.fill};color:${p.text};border:1px solid ${p.stroke};">${s.label}</span>
                <strong class="fl-note-title">${s.headline}</strong>
              </div>
              <p class="fl-note-detail">${s.detail}</p>
              <div class="fl-note-sample">
                <code>💡 ${s.telemetry}</code>
                ${ttsBtn}
              </div>
            </div>`;
        })
        .join('');

      const headerRight = hasFocus
        ? `<button type="button" class="fl-reset-btn" data-fl-reset>✕ Hiện toàn bộ sơ đồ</button>`
        : `<span class="fl-hint-pill">📌 Nhấn mục 1–${sc.steps.length} để làm nổi nhánh</span>`;

      container.innerHTML = `
        <div class="fl-card">
          <div class="fl-header">
            <div>
              <div class="fl-kicker">🗺️ SƠ ĐỒ TƯ DUY &amp; GHI CHÚ GIẢI THÍCH</div>
              <h3 class="fl-title">${config.title}</h3>
              <p class="fl-sub">${config.subtitle}</p>
            </div>
            ${headerRight}
          </div>

          ${scenarioTabs}

          <div class="fl-stage">
            <svg viewBox="0 0 900 230" width="100%" height="auto" role="img" aria-label="${config.title}">
              <defs>${markerDefs}</defs>
              <rect x="1" y="1" width="898" height="228" rx="14" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.5" />
              ${edgesSvg}
              ${nodesSvg}
            </svg>
          </div>
          <div class="fl-swipe-hint">← Vuốt ngang sơ đồ để xem rõ toàn bộ luồng →</div>

          <div class="fl-notes-list">
            ${notesHtml}
          </div>
        </div>
      `;

      container.querySelectorAll('[data-fl-scenario]').forEach((btn) => {
        btn.addEventListener('click', () => {
          scenarioIdx = Number(btn.dataset.flScenario);
          activeStepIdx = -1;
          render();
        });
      });

      container.querySelectorAll('[data-fl-focus]').forEach((el) => {
        const toggle = () => {
          const idx = Number(el.dataset.flFocus);
          activeStepIdx = activeStepIdx === idx ? -1 : idx;
          render();
        };
        el.addEventListener('click', toggle);
        el.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggle();
          }
        });
      });

      const resetBtn = container.querySelector('[data-fl-reset]');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          activeStepIdx = -1;
          render();
        });
      }

      container.querySelectorAll('[data-fl-speak]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const txt = btn.dataset.flSpeak;
          if (window.TOPIK_TTS && typeof window.TOPIK_TTS.speak === 'function') {
            window.TOPIK_TTS.speak(txt, btn);
          }
        });
      });
    }

    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountFlowLab);
  } else {
    mountFlowLab();
  }
})();

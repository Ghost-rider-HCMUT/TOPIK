/**
 * Extended Inferred Intermediate Korean Grammar Practice Bank — Part 3 (Bài 07 -> Bài 09 · 60 Exercises)
 */
(function () {
  window.TOPIK_GRAMMAR_DRILLS = (window.TOPIK_GRAMMAR_DRILLS || []).concat([
    // =========================================================================
    // BÀI 07: THỜI GIAN, TRÌNH TỰ & SONG SONG (시간 · 순서 · 상태 유지) (20 CÂU MỞ RỘNG)
    // =========================================================================
    {
      id: 'ex-gp07-01', book: 'grammar', lessonId: 'bai-07', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 3–4',
      pattern: '-자마자 (Ngay sau khi)',
      stem: '아기가 엄마 품에 (          ) 울음을 뚝 그치고 금세 잠이 들었다.',
      translation: 'Em bé vừa được ôm vào lòng mẹ là nín khóc ngay và ngủ thiếp đi tức thì.',
      opts: ['안기자마자', '안기는 길에', '안긴 채로', '안길 뻔해서'], ans: 0,
      whyRight: 'Hai sự việc nối tiếp tức thì không có độ trễ ("vừa... là ngay lập tức...") → -자마자.',
      whyWrong: '② -는 길에 chỉ dùng với động từ di chuyển; ③ giữ nguyên trạng thái; ④ suýt nữa.',
      studyTip: 'KHÔNG chia thì quá khứ -았/었- trước -자마자! Phải viết 안기자마자 (không viết 안겼자마자).'
    },
    {
      id: 'ex-gp07-02', book: 'grammar', lessonId: 'bai-07', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 3–4',
      pattern: '-는 길에 (Nhân tiện trên đường đi)',
      stem: '점심 식사를 마치고 사무실로 (          ) 편의점에 들러 커피를 사 왔다.',
      translation: 'Ăn trưa xong, trên đường quay về văn phòng tôi ghé cửa hàng tiện lợi mua cà phê.',
      opts: ['돌아오는 길에', '돌아온 채로', '돌아올 뻔해서', '돌아오자마자'], ans: 0,
      whyRight: 'Động từ di chuyển (돌아오다) + ghé làm việc phụ trên đường → -는 길에.',
      whyWrong: '② giữ trạng thái; ③ suýt nữa; ④ về tới văn phòng rồi mới ghé cửa hàng là sai logic.',
      studyTip: '-는 길에 chỉ đi với động từ di chuyển: 가는 길에, 오는 길에, 출근하는 길에, 퇴근하는 길에, 돌아오는 길에.'
    },
    {
      id: 'ex-gp07-03', book: 'grammar', lessonId: 'bai-07', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 4',
      pattern: '-는 도중에 (Đang giữa chừng thì bị gián đoạn)',
      stem: '온라인 시험을 (          ) 갑자기 인터넷 연결이 끊겨서 당황했다.',
      translation: 'Đang làm bài thi trực tuyến giữa chừng thì đột nhiên mạng bị ngắt khiến tôi hoảng hốt.',
      opts: ['보는 도중에', '보는 길에', '본 채로', '보았자마자'], ans: 0,
      whyRight: 'Hành động đang diễn ra dở dang thì có sự cố chen ngang → -는 도중에 (hoặc N 도중에: 시험 도중에).',
      whyWrong: '② không phải động từ di chuyển; ③ giữ trạng thái; ④ sai hình thái và nghĩa.',
      studyTip: 'Phân biệt -는 동안 (suốt khoảng thời gian) vs -는 도중에 (đang giữa chừng thì có việc bất ngờ cắt ngang).'
    },
    {
      id: 'ex-gp07-04', book: 'grammar', lessonId: 'bai-07', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 4',
      pattern: '-(으)ㄴ 채로 (Giữ nguyên trạng thái kết quả)',
      stem: '너무 피곤했는지 화장을 지우지도 (          ) 침대에 쓰러져 잠이 들었다.',
      translation: 'Chắc vì mệt quá nên cô ấy đổ gục ngủ thiếp trên giường trong trạng thái vẫn chưa tẩy trang.',
      opts: ['않은 채로', '않는 길에', '않을 뻔해서', '않다가'], ans: 0,
      whyRight: 'Giữ nguyên trạng thái "chưa tẩy trang" (화장을 지우지 않은 상태) trong lúc ngủ → -(으)ㄴ 채로.',
      whyWrong: '② di chuyển; ③ suýt nữa; ④ chuyển đổi hành động.',
      studyTip: 'Rất hay gặp dạng phủ định: -지 않은 채로 (trong khi vẫn chưa...), 신발을 신은 채로, 창문을 연 채로.'
    },
    {
      id: 'ex-gp07-05', book: 'grammar', lessonId: 'bai-07', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 4',
      pattern: '-고 말다 (Cuối cùng lại lỡ / Cuối cùng đã đạt được)',
      stem: '비밀을 끝까지 지키려고 했지만 나도 모르게 그만 말실수를 하(          ).',
      translation: 'Tôi định giữ kín bí mật đến cùng nhưng vô tình cuối cùng lại lỡ lời mất rồi.',
      opts: ['고 말았다', '는 길이었다', '는 채로였다', '자마자였다'], ans: 0,
      whyRight: 'Đi cặp với "그만" (lỡ mất) hoặc "결국" (cuối cùng) diễn tả hành động xảy ra ngoài mong muốn → -고 말았다.',
      whyWrong: '②③④ không kết hợp với "그만" để diễn tả sự lỡ làng.',
      studyTip: 'Từ khóa nhận diện -고 말았다: 그만 (lỡ mất — tiếc nuối) hoặc 끝내/결국 (cuối cùng đã hoàn thành).'
    },
    {
      id: 'ex-gp07-06', book: 'grammar', lessonId: 'bai-07', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 4',
      pattern: '-아/어 오다 (Duy trì từ quá khứ tới hiện tại)',
      stem: '그 장인은 지난 40년 동안 한결같은 마음으로 전통 도자기를 만들어 (          ).',
      translation: 'Người nghệ nhân đó suốt 40 năm qua đã giữ trọn tấm lòng chế tác gốm truyền thống cho đến nay.',
      opts: ['왔다', '갔다', '말았다', '뻔했다'], ans: 0,
      whyRight: 'Hành động kéo dài liên tục từ quá khứ ("지난 40년 동안") đến hiện tại → -아/어 오다 (만들어 왔다).',
      whyWrong: '② -아/어 가다 là từ hiện tại tiến dần về tương lai; ③ lỡ mất; ④ suýt nữa.',
      studyTip: 'Trục thời gian: Quá khứ → Hiện tại = -아/어 오다 (연구해 왔다) | Hiện tại → Tương lai = -아/어 가다 (해결해 가다).'
    },
    {
      id: 'ex-gp07-07', book: 'grammar', lessonId: 'bai-07', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 4',
      pattern: 'Bẫy chia quá khứ trước -자마자',
      stem: 'Chọn câu ĐÚNG ngữ pháp khi dùng -자마자:',
      opts: ['시험이 끝나자마자 친구들과 여행을 떠났다.', '시험이 끝났자마자 친구들과 여행을 떠났다.', '아침에 일어났자마자 물을 한 잔 마셨다.', '버스에서 내렸자마자 비가 쏟아지기 시작했다.'], ans: 0,
      whyRight: 'Trước -자마자 TUYỆT ĐỐI không gắn -았/었-! Thì quá khứ chỉ thể hiện ở động từ cuối câu (떠났다).',
      whyWrong: '②③④ đều mắc lỗi gắn -았/었- trước -자마자.',
      studyTip: 'Luôn gắn gốc động từ nguyên dạng + -자마자: 끝나자마자, 일어나자마자, 내리자마자.'
    },
    {
      id: 'ex-gp07-08', book: 'grammar', lessonId: 'bai-07', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 4',
      pattern: 'Bẫy -다가 vs -았/었다가 (Đang dở vs Xong 100%)',
      stem: 'Chọn câu diễn đạt ĐÚNG tình huống "Đã đến thư viện rồi, thấy đóng cửa nên quay về":',
      opts: ['도서관에 갔다가 휴관일이라서 그냥 돌아왔어요.', '도서관에 가다가 휴관일이라서 그냥 돌아왔어요.', '도서관에 간 채로 그냥 돌아왔어요.', '도서관에 갈 뻔해서 그냥 돌아왔어요.'], ans: 0,
      whyRight: 'Phải ĐẾN TỚI NƠI (xong 100% hành động 가다) rồi mới thấy đóng cửa và quay về → bắt buộc dùng -았/었다가 (갔다가).',
      whyWrong: '② 가다가 là "đang đi giữa đường chưa tới thư viện"; ③ giữ trạng thái; ④ suýt nữa.',
      studyTip: 'Test 1 giây: Hành động 1 đã hoàn tất 100% trước khi đảo chiều → -았/었다가 | Mới đi được 50% bị cắt ngang → -다가.'
    },
    {
      id: 'ex-gp07-09', book: 'grammar', lessonId: 'bai-07', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 4',
      pattern: 'Bẫy dùng Tính từ / Động từ không di chuyển với -는 길에',
      stem: 'Chọn câu SAI ngữ pháp khi dùng -는 길에:',
      opts: ['집에서 밥을 먹는 길에 뉴스를 봤어요.', '회사에 출근하는 길에 우체국에 들렀어요.', '학교에서 집으로 돌아오는 길에 친구를 우연히 만났어요.', '시장에 가는 길에 세탁소에서 옷을 찾았어요.'], ans: 0,
      whyRight: '밥을 먹다 không phải động từ di chuyển nên CẤM dùng -는 길에! Phải dùng 밥을 먹으면서 hoặc 밥을 먹는 동안에.',
      whyWrong: '② 출근하다, ③ 돌아오다, ④ 가다 đều là động từ di chuyển nên đúng chuẩn.',
      studyTip: 'Nhìn trước -는 길에: không phải 가다/오다/출근하다/퇴근하다/다녀오다 → loại ngay!'
    },
    {
      id: 'ex-gp07-10', book: 'grammar', lessonId: 'bai-07', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 4',
      pattern: 'Bẫy chia thì hiện tại với -(으)ㄹ 뻔하다',
      stem: 'Chọn câu ĐÚNG ngữ pháp khi dùng -(으)ㄹ 뻔하다:',
      opts: ['길이 미끄러워서 하마터면 넘어질 뻔했다.', '길이 미끄러워서 하마터면 넘어질 뻔한다.', '내일 늦잠을 자서 지각할 뻔할 것이다.', '시험에 합격해서 기분이 좋을 뻔했다.'], ans: 0,
      whyRight: '-(으)ㄹ 뻔하다 chỉ sự việc suýt xảy ra trong QUÁ KHỨ (may mà không xảy ra) nên LUÔN chia quá khứ -(으)ㄹ 뻔했다, và gắn sau Động từ.',
      whyWrong: '②③ không chia hiện tại/tương lai cho 뻔하다; ④ 좋다 là Tính từ không dùng với 뻔했다.',
      studyTip: 'Luôn khóa cứng đuôi quá khứ: -(으)ㄹ 뻔했다 / -(으)ㄹ 뻔했어요!'
    },
    {
      id: 'ex-gp07-11', book: 'grammar', lessonId: 'bai-07', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 4',
      pattern: 'Bẫy khác chủ ngữ với -(으)ㄴ 채로',
      stem: 'Chọn câu SAI ngữ pháp tiếng Hàn:',
      opts: ['아이가 신발을 신은 채로 엄마가 청소를 했다.', '아이가 신발을 신은 채로 거실에 들어왔다.', '텔레비전을 켠 채로 소파에서 잠이 들었다.', '눈을 감은 채로 조용히 음악을 감상했다.'], ans: 0,
      whyRight: '-(으)ㄴ 채로 yêu cầu CÙNG CHỦ NGỮ (S1 = S2) hoặc chủ ngữ vế 2 là người tạo/duy trì trạng thái vế 1! Câu ① chủ ngữ vế 1 (아이) ≠ vế 2 (엄마) nên không tự nhiên.',
      whyWrong: '②③④ đều cùng chủ ngữ giữ trạng thái nên đúng chuẩn.',
      studyTip: 'Kiểm tra chủ ngữ -(으)ㄴ 채로: Ai làm/giữ trạng thái vế 1 thì chính người đó thực hiện vế 2.'
    },
    {
      id: 'ex-gp07-12', book: 'grammar', lessonId: 'bai-07', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 4',
      pattern: 'Chuyển đổi -는 도중에 ↔ -다가',
      stem: 'Câu nào có nghĩa gần nhất với: "발표를 하는 도중에 갑자기 정전이 되었다."',
      translation: 'Đang thuyết trình giữa chừng thì bỗng nhiên bị mất điện.',
      opts: ['발표를 하다가 갑자기 정전이 되었다.', '발표를 하고 나서 갑자기 정전이 되었다.', '발표를 한 채로 갑자기 정전이 되었다.', '발표를 하였더니 정전이 되었다.'], ans: 0,
      whyRight: 'Đang làm hành động dở dang thì sự cố chen vào: -는 도중에 ≈ -다가.',
      whyWrong: '② -고 나서 là thuyết trình XONG RỒI mới mất điện (khác hoàn toàn!); ③ giữ trạng thái; ④ nhân quả trực tiếp.',
      studyTip: 'Cặp đồng nghĩa Câu 3–4: -는 도중에 ↔ -다가 (đang dở thì xảy ra sự cố).'
    },
    {
      id: 'ex-gp07-13', book: 'grammar', lessonId: 'bai-07', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 4',
      pattern: 'Phân biệt -(으)면서 vs -(으)ㄴ 채로',
      stem: 'Chọn câu diễn đạt đúng ý "Ngủ trong khi vẫn đeo kính" (giữ trạng thái kết quả đã đeo từ trước):',
      translation: 'Tôi ngủ trong trạng thái vẫn đeo kính.',
      opts: ['안경을 쓴 채로 잤다.', '안경을 쓰면서 잤다.', '안경을 쓰자마자 잤다.', '안경을 쓰는 길에 잤다.'], ans: 0,
      whyRight: '-(으)면서 là làm 2 động tác đồng thời (đang vừa đeo kính vừa ngủ — vô lý!). Đeo kính xong rồi GIỮ NGUYÊN trạng thái đó lúc ngủ → 안경을 쓴 채로 잤다.',
      whyWrong: '② hành động đeo không thể làm đồng thời suốt lúc ngủ; ③ vừa đeo xong là ngủ ngay; ④ di chuyển.',
      studyTip: 'Phân biệt kinh điển: 음악을 들으면서 공부하다 (2 hành động song song) ≠ 옷을 입은 채로 자다 (giữ nguyên trạng thái đã mặc).'
    },
    {
      id: 'ex-gp07-14', book: 'grammar', lessonId: 'bai-07', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 4',
      pattern: 'Chuyển đổi -자마자 sang văn viết (-기가 무섭게 / -는 대로)',
      stem: 'Câu nào gần nghĩa nhất với: "퇴근 종이 울리자마자 직원들이 사무실을 빠져나갔다."',
      translation: 'Chuông tan làm vừa reo là nhân viên lập tức rời khỏi văn phòng.',
      opts: ['퇴근 종이 울리기가 무섭게 직원들이 사무실을 빠져나갔다.', '퇴근 종이 울리는 도중에 직원들이 빠져나갔다.', '퇴근 종이 울린 채로 직원들이 빠져나갔다.', '퇴근 종이 울릴 뻔해서 직원들이 빠져나갔다.'], ans: 0,
      whyRight: '-기가 무섭게 (vừa mới... là lập tức...) là biểu hiện trung-cao cấp đồng nghĩa trực tiếp và mạnh hơn -자마자!',
      whyWrong: '② đang giữa chừng; ③ giữ trạng thái; ④ suýt nữa.',
      studyTip: 'Cặp đồng nghĩa Cấp 4–5: -자마자 ↔ -기가 무섭게 ↔ -기가 바쁘게.'
    },
    {
      id: 'ex-gp07-15', book: 'grammar', lessonId: 'bai-07', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 4',
      pattern: 'Biến đổi sang -고 나서 (Trình tự rõ ràng sau khi hoàn tất)',
      stem: 'Gộp 2 câu theo đúng trình tự thời gian: "충분히 준비 운동을 하세요." → "그다음에 수영장에 들어가세요."',
      translation: 'Hãy khởi động kỹ xong rồi hãy xuống bể bơi.',
      opts: ['충분히 준비 운동을 하고 나서 수영장에 들어가세요.', '충분히 준비 운동을 하다가 수영장에 들어가세요.', '충분히 준비 운동을 하는 길에 수영장에 들어가세요.', '충분히 준비 운동을 할 뻔해서 수영장에 들어가세요.'], ans: 0,
      whyRight: 'Xong hoàn toàn hành động 1 rồi mới làm hành động 2 (cùng chủ ngữ) → -고 나서.',
      whyWrong: '② đang khởi động dở dang lại bỏ xuống bơi (sai); ③④ sai nghĩa.',
      studyTip: '-고 나서 nhấn mạnh phải hoàn thành xong bước 1 trước khi sang bước 2.'
    },
    {
      id: 'ex-gp07-16', book: 'grammar', lessonId: 'bai-07', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 4–5',
      pattern: 'Phân biệt -아/어 오다 vs -아/어 가다',
      stem: 'Câu nào diễn tả đúng ý "Từ giờ trở đi chúng ta hãy cùng nhau dần dần giải quyết vấn đề này"?',
      translation: 'Từ nay về sau chúng ta hãy cùng nhau từng bước giải quyết vấn đề này.',
      opts: ['앞으로 이 문제를 함께 해결해 나갑시다.', '앞으로 이 문제를 함께 해결해 왔습니다.', '앞으로 이 문제를 함께 해결하고 말았습니다.', '앞으로 이 문제를 함께 해결할 뻔했습니다.'], ans: 0,
      whyRight: '"앞으로" (từ nay về sau — hướng tới tương lai) → dùng -아/어 가다 / -아/어 나가다.',
      whyWrong: '② -아/어 왔다 là từ quá khứ tới hiện tại (mâu thuẫn với 앞으로); ③④ quá khứ.',
      studyTip: 'Nhìn trạng ngữ thời gian: 지금까지 / 그동안 → -아/어 오다 | 앞으로 / 점점 → -아/어 가다/나가다.'
    },
    {
      id: 'ex-gp07-17', book: 'grammar', lessonId: 'bai-07', source: 'practice',
      examRef: 'Luyện mở rộng · Hội thoại', type: 'Hội thoại & Văn viết', level: 'Cấp 3–4',
      pattern: 'Hội thoại ứng dụng -는 길에',
      stem: 'A: 여보, 지금 퇴근하고 있어요?\nB: 응, 막 출발했어. 집에 (          ) 마트에 들러서 우유 좀 사 갈게.',
      translation: 'A: Anh ơi, anh đang tan làm về à? / B: Ừ, anh vừa xuất phát. Trên đường về nhà anh sẽ ghé siêu thị mua ít sữa mang về.',
      opts: ['가는 길에', '간 채로', '가자마자', '갈 뻔해서'], ans: 0,
      whyRight: 'Tiện trên đường về nhà ghé siêu thị → 집에 가는 길에.',
      whyWrong: '②③④ đều sai ngữ cảnh.',
      studyTip: 'Trong giao tiếp gia đình/công sở, "가는 길에 / 오는 길에 + 들르다 (ghé qua)" là cặp đi liền nhau.'
    },
    {
      id: 'ex-gp07-18', book: 'grammar', lessonId: 'bai-07', source: 'practice',
      examRef: 'Luyện mở rộng · Hội thoại', type: 'Hội thoại & Văn viết', level: 'Cấp 4',
      pattern: 'Hội thoại ứng dụng -(으)ㄹ 뻔하다',
      stem: 'A: 깜짝이야! 방금 계단에서 발을 헛디뎠죠? 괜찮아요?\nB: 네, 난간을 잡아서 다행이지 하마터면 크게 (          ).',
      translation: 'A: Giật cả mình! Vừa nãy anh bước hụt ở cầu thang phải không? Có sao không? / B: Vâng, may mà bám được tay vịn chứ không suýt chút nữa thì ngã đau rồi.',
      opts: ['다칠 뻔했어요', '다치고 말았어요', '다친 채로였어요', '다치는 도중이었어요'], ans: 0,
      whyRight: 'May mà bám được tay vịn (thực tế KHÔNG bị thương) + có "하마터면" → 다칠 뻔했어요.',
      whyWrong: '② 다치고 말았어요 nghĩa là ĐÃ bị thương thật rồi (sai ngữ cảnh); ③④ sai nghĩa.',
      studyTip: 'Đối lập quan trọng: -(으)ㄹ 뻔했다 (suýt bị — may không bị) ≠ -고 말았다 (cuối cùng bị thật!).'
    },
    {
      id: 'ex-gp07-19', book: 'grammar', lessonId: 'bai-07', source: 'practice',
      examRef: 'Luyện mở rộng · Văn viết', type: 'Hội thoại & Văn viết', level: 'Cấp 4–5',
      pattern: 'Văn viết Câu 54: -아/어 오다 (Bối cảnh lịch sử/Mở bài)',
      stem: 'Hoàn thiện câu mở bài Câu 54: "인류는 오랜 세월 동안 자연과 공존하며 문명을 발전시켜 (          )."',
      translation: 'Nhân loại suốt bao năm tháng qua đã cùng tồn tại với thiên nhiên và phát triển nền văn minh.',
      opts: ['왔다', '뻔했다', '가는 길이다', '자마자다'], ans: 0,
      whyRight: '"오랜 세월 동안" (suốt thời gian dài tới nay) → 발전시켜 왔다 rất trang trọng và chuẩn văn phong Câu 54.',
      whyWrong: '②③④ sai hoàn toàn văn phong và nghĩa.',
      studyTip: 'Mở bài Câu 54 cực mượt: 현대 사회는 ~을 통해 꾸준히 성장해 왔다.'
    },
    {
      id: 'ex-gp07-20', book: 'grammar', lessonId: 'bai-07', source: 'practice',
      examRef: 'Luyện mở rộng · Văn viết', type: 'Hội thoại & Văn viết', level: 'Cấp 4–5',
      pattern: 'Văn viết Câu 54: -지 않은 채로 (Cảnh báo trạng thái thiếu sót)',
      stem: 'Hoàn thiện câu phân tích vấn đề Câu 54: "충분한 검증을 거치지 (          ) 신기술을 도입하면 예상치 못한 부작용이 생길 수 있다."',
      translation: 'Nếu áp dụng công nghệ mới trong tình trạng chưa trải qua kiểm chứng đầy đủ thì có thể phát sinh tác dụng phụ ngoài dự đoán.',
      opts: ['않은 채로', '않자마자', '않는 길에', '않을 뻔해서'], ans: 0,
      whyRight: 'Mô tả việc làm hành động B trong trạng thái vẫn còn thiếu bước A → -지 않은 채로 (hoặc -지 않은 채).',
      whyWrong: '②③④ sai hoàn toàn ý nghĩa.',
      studyTip: 'Trong văn viết học thuật thường rút gọn "로": -(으)ㄴ 채 (준비되지 않은 채, 해결되지 않은 채).'
    },

    // =========================================================================
    // BÀI 08: LỰA CHỌN, SO SÁNH & MỨC ĐỘ (선택 · 비교 · 정도) (20 CÂU MỞ RỘNG)
    // =========================================================================
    {
      id: 'ex-gp08-01', book: 'grammar', lessonId: 'bai-08', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 4',
      pattern: 'N + 에 비해(서) (So với N thì...)',
      stem: '이 지역은 도심(          ) 생활 물가가 저렴하고 공기도 맑아서 은퇴 후 살기 좋다.',
      translation: 'Khu vực này so với trung tâm thành phố thì chi phí sinh hoạt rẻ hơn và không khí trong lành nên rất thích hợp sống sau nghỉ hưu.',
      opts: ['에 비해', '을수록', '는 대신에', '느니'], ans: 0,
      whyRight: 'So sánh đối chiếu 2 danh từ (이 지역 vs 도심) → N + 에 비해(서).',
      whyWrong: '②③④ chỉ gắn sau động từ/tính từ.',
      studyTip: 'N + 에 비해(서) = N + 에 비하면 (so với N): dùng cực nhiều ở cả Đọc và Viết Câu 53.'
    },
    {
      id: 'ex-gp08-02', book: 'grammar', lessonId: 'bai-08', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 4',
      pattern: '-(으)ㄹ수록 (Càng... càng...)',
      stem: '정보가 넘쳐나는 시대일(          ) 정확한 사실을 가려내는 비판적 사고력이 중요해진다.',
      translation: 'Càng là thời đại ngập tràn thông tin thì năng lực tư duy phản biện biết chọn lọc sự thật chính xác lại càng trở nên quan trọng.',
      opts: ['수록', '정도로', '바에야', '대신에'], ans: 0,
      whyRight: 'Tỷ lệ thuận giữa mức độ thời đại thông tin và tầm quan trọng của tư duy phản biện → Danh từ + 일수록 (시대일수록).',
      whyWrong: '② mức độ; ③ thà... còn hơn; ④ thay vì.',
      studyTip: 'Danh từ + (이)ㄹ수록 (어려운 일일수록, 중요한 문제일수록) là cấu trúc ăn điểm rất cao ở Câu 54!'
    },
    {
      id: 'ex-gp08-03', book: 'grammar', lessonId: 'bai-08', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 4',
      pattern: '-(으)ㄹ 정도로 (Đến mức mà...)',
      stem: '그 소설은 밤을 새워 단숨에 다 읽어 버릴 (          ) 몰입감이 대단했다.',
      translation: 'Cuốn tiểu thuyết đó cuốn hút đến mức tôi thức trắng đêm đọc một mạch hết sạch.',
      opts: ['정도로', '바에야', '대신에', '편으로'], ans: 0,
      whyRight: 'Đưa ví dụ cụ thể ("thức trắng đêm đọc một mạch") để minh họa mức độ cuốn hút cao → -(으)ㄹ 정도로.',
      whyWrong: '② thà... còn hơn; ③ thay vì; ④ sai dạng của 편이다.',
      studyTip: '-(으)ㄹ 정도로 = -(으)ㄹ 만큼 (đến mức độ mà...).'
    },
    {
      id: 'ex-gp08-04', book: 'grammar', lessonId: 'bai-08', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 4',
      pattern: '-는 대신에 (Thay vì / Bù lại)',
      stem: '이번 달에는 외식을 줄이는 (          ) 집에서 건강한 제철 요리를 직접 해 먹기로 했다.',
      translation: 'Tháng này thay vì đi ăn ngoài nhiều, tôi quyết định tự nấu các món ăn theo mùa lành mạnh tại nhà.',
      opts: ['대신에', '수록', '바에야', '셈이다'], ans: 0,
      whyRight: 'Thay thế hành động A (ăn ngoài) bằng hành động B (tự nấu ở nhà) → -는 대신에.',
      whyWrong: '② càng... càng; ③ thà... còn hơn (mang nghĩa chê bai A mạnh hơn và hay đi với 차라리); ④ coi như.',
      studyTip: '2 nghĩa của -(으)ㄴ/는 대신에: ① Thay thế (A 대신에 B) ② Bù trừ (nhỏ nhưng bù lại rẻ: 좁은 대신에 싸다).'
    },
    {
      id: 'ex-gp08-05', book: 'grammar', lessonId: 'bai-08', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 4–5',
      pattern: '-(으)ㄴ/는 셈이다 (Coi như là / Tính ra thì)',
      stem: '초기 투자 비용을 모두 회수했으니 이제부터 나오는 수익은 순수 이익인 (          ).',
      translation: 'Vì đã thu hồi hết chi phí đầu tư ban đầu rồi nên doanh thu từ giờ trở đi coi như là lợi nhuận ròng.',
      opts: ['셈이다', '척이다', '바에야', '뿐이다'], ans: 0,
      whyRight: 'Tổng kết, tính toán quy đổi lại kết quả ("tính ra thì / coi như là...") → -(으)ㄴ/는 셈이다 (Danh từ: -인 셈이다).',
      whyWrong: '② giả vờ; ③ thà... còn hơn; ④ chỉ là.',
      studyTip: 'Hay gặp ở bài đọc kinh tế/đời sống: 결국 ~한 셈이다 (tính ra cuối cùng cũng coi như là...).'
    },
    {
      id: 'ex-gp08-06', book: 'grammar', lessonId: 'bai-08', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 4',
      pattern: '-(으)ㄴ/는 척하다 (Giả vờ)',
      stem: '동생은 어머니가 방에 들어오자마자 게임을 끄고 책을 읽(          ).',
      translation: 'Em trai vừa thấy mẹ bước vào phòng là tắt ngay game rồi giả vờ đang đọc sách.',
      opts: ['는 척했다', '은 셈이었다', '을 뿐이었다', '을 바에야'], ans: 0,
      whyRight: 'Hành động giả vờ đang đọc sách (động từ hiện tại) → -는 척하다 (읽는 척했다).',
      whyWrong: '② coi như; ③ chỉ là; ④ thà.',
      studyTip: 'Chia -(으)ㄴ/는 척하다: Động từ hiện tại -는 척 | Động từ quá khứ -(으)ㄴ 척 | Tính từ -(으)ㄴ 척 (모르는 척, 안 아픈 척, 자는 척).'
    },
    {
      id: 'ex-gp08-07', book: 'grammar', lessonId: 'bai-08', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 4',
      pattern: 'Bẫy dùng -(으)ㄴ/는 편이다 cho sự thật tuyệt đối / con số cụ thể',
      stem: 'Chọn câu KHÔNG tự nhiên vì dùng sai -(으)ㄴ/는 편이다:',
      opts: ['우리 집에서 지하철역까지는 정확히 320미터인 편이다.', '우리 집은 역에서 가까워서 교통이 편리한 편이다.', '나는 남들보다 추위를 많이 타는 편이다.', '이 제품은 비슷한 기능의 타사 제품보다 가격이 저렴한 편이다.'], ans: 0,
      whyRight: '-(으)ㄴ/는 편이다 chỉ dùng cho đánh giá tương đối, mềm mại; KHÔNG dùng cho con số đo đạc chính xác tuyệt đối ("정확히 320미터").',
      whyWrong: '②③④ đều là nhận xét mang tính tương đối nên hoàn toàn tự nhiên.',
      studyTip: 'Tránh dùng 편이다 với các từ tuyệt đối như 정확히, 100%, 절대!'
    },
    {
      id: 'ex-gp08-08', book: 'grammar', lessonId: 'bai-08', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 4',
      pattern: 'Bẫy dùng -(으)ㄹ 바에야 cho 2 lựa chọn đều tốt',
      stem: 'Chọn câu dùng ĐÚNG sắc thái của -(으)ㄹ 바에야 / -느니:',
      opts: ['이렇게 품질이 떨어지는 물건을 살 바에야 차라리 돈을 조금 더 주고 좋은 걸 사겠다.', '맛있는 피자를 먹을 바에야 치킨도 같이 시킵시다.', '친구가 친절할 바에야 나도 친절하게 대해야 한다.', '한국어를 잘할 바에야 열심히 공부하세요.'], ans: 0,
      whyRight: '-(으)ㄹ 바에야 / -느니 chỉ dùng khi vế 1 là phương án KHÔNG hài lòng/tệ, nên thà chọn vế 2 (차라리) còn hơn.',
      whyWrong: '②③④ vế 1 không phải phương án bị chê bai nên dùng -(으)ㄹ 바에야 sai hoàn toàn.',
      studyTip: 'Cặp nhận diện vàng: V1-(으)ㄹ 바에야 / V1-느니 + 차라리 V2-는 게 낫다.'
    },
    {
      id: 'ex-gp08-09', book: 'grammar', lessonId: 'bai-08', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 4',
      pattern: 'Bẫy chia Danh từ / Tính từ với -만큼',
      stem: 'Chọn câu chia ĐÚNG ngữ pháp với 만큼:',
      opts: ['오랫동안 공들여 준비한 만큼 좋은 결과가 있기를 바란다.', '오랫동안 공들여 준비하는 만큼에 좋은 결과가 있기를 바란다.', '동생도 형만큼에 키가 많이 컸다.', '노력할 만큼은 반드시 보상이 없다.'], ans: 0,
      whyRight: 'Động từ quá khứ + -(으)ㄴ 만큼 ("bởi vì đã chuẩn bị công phu đến thế nên..."). Không gắn tiểu từ 에 sau 만큼!',
      whyWrong: '②③ thừa tiểu từ 에 sau 만큼 (sai ngữ pháp); ④ lệch logic.',
      studyTip: 'Sau Danh từ viết liền N만큼 (형만큼, 기대만큼); sau Động/Tính từ viết cách -(으)ㄴ/는/ㄹ 만큼 (노력한 만큼).'
    },
    {
      id: 'ex-gp08-10', book: 'grammar', lessonId: 'bai-08', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 4',
      pattern: 'Bẫy chia Tính từ hiện tại với 척하다',
      stem: 'Chọn câu chia ĐÚNG dạng của 척하다:',
      opts: ['그는 속으로는 긴장했지만 겉으로는 전혀 안 떨리는 척했다.', '그는 부자는 척했다.', '그는 키가 크는 척했다.', '그는 피곤하는 척했다.'], ans: 0,
      whyRight: '떨리다 là động từ hiện tại nên gắn -는 척했다 (안 떨리는 척했다). Danh từ dùng -인 척, Tính từ dùng -(으)ㄴ 척!',
      whyWrong: '② Danh từ phải là 부자인 척했다; ③ 크다 là Tính từ phải là 큰 척했다; ④ 피곤하다 là Tính từ phải là 피곤한 척했다.',
      studyTip: 'Tính từ + -(으)ㄴ 척하다: 예쁜 척하다, 바쁜 척하다, 안 아픈 척하다 (KHÔNG gắn -는!).'
    },
    {
      id: 'ex-gp08-11', book: 'grammar', lessonId: 'bai-08', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 4',
      pattern: 'Bẫy ghép -(으)ㄹ수록 với cấu trúc lặp điều kiện',
      stem: 'Chọn câu chia ĐÚNG mẫu nhấn mạnh "-(으)면 -(으)ㄹ수록":',
      opts: ['이 노래는 들으면 들을수록 가사가 마음에 와닿는다.', '이 노래는 들으면 들수록 가사가 마음에 와닿는다.', '이 노래는 들을면 들을수록 가사가 마음에 와닿는다.', '이 노래는 들으면 듣을수록 가사가 마음에 와닿는다.'], ans: 0,
      whyRight: '듣다 là bất quy tắc ㄷ → đổi thành 들- rồi gắn -(으)면 / -(으)ㄹ수록 → 들으면 들을수록.',
      whyWrong: '② thiếu nguyên âm 으 (không phải gốc ㄹ nên không lược 으 — phải là 들을수록); ③ sai 들을면; ④ quên đổi ㄷ→ㄹ.',
      studyTip: 'Lưu ý: Chỉ động từ gốc ㄹ gốc (살다→살수록) mới không có 으; bất quy tắc ㄷ (듣다→들을수록, 걷다→걸을수록) VẪN CÓ 으!'
    },
    {
      id: 'ex-gp08-12', book: 'grammar', lessonId: 'bai-08', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 4',
      pattern: 'Chuyển đổi -느니 ↔ -(으)ㄹ 바에야',
      stem: 'Viết lại câu sau dùng -(으)ㄹ 바에야: "비싼 돈을 내고 불편한 숙소에 묵느니 차라리 당일치기로 다녀오겠다."',
      translation: 'Thà đi về trong ngày còn hơn trả nhiều tiền mà ở chỗ nghỉ bất tiện.',
      opts: ['비싼 돈을 내고 불편한 숙소에 묵을 바에야 차라리 당일치기로 다녀오겠다.', '비싼 돈을 내고 불편한 숙소에 묵는 대신에 당일치기로 다녀오겠다.', '비싼 돈을 내고 불편한 숙소에 묵을수록 당일치기로 다녀오겠다.', '비싼 돈을 내고 불편한 숙소에 묵은 셈이다.'], ans: 0,
      whyRight: '-느니 ≈ -(으)ㄹ 바에야 (hoặc -(으)ㄹ 바에는): đều diễn tả "thà chọn phương án B còn hơn chịu đựng phương án A".',
      whyWrong: '② mất sắc thái chê bai mạnh và không khớp 차라리; ③④ sai nghĩa.',
      studyTip: 'Cặp đồng nghĩa Câu 3–4: -느니 (차라리) ↔ -(으)ㄹ 바에야 (차라리).'
    },
    {
      id: 'ex-gp08-13', book: 'grammar', lessonId: 'bai-08', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 4',
      pattern: 'Chuyển đổi -(으)ㄹ 뿐이다 (Chỉ... mà thôi)',
      stem: 'Câu nào gần nghĩa nhất với: "그저 남들보다 조금 일찍 시작했을 뿐, 특별한 비결은 없다."',
      translation: 'Chỉ là bắt đầu sớm hơn người khác một chút thôi chứ không có bí quyết gì đặc biệt.',
      opts: ['단지 남들보다 조금 일찍 시작했을 따름이다.', '남들보다 조금 일찍 시작할 뿐만 아니라 비결도 있다.', '남들보다 조금 일찍 시작할 뻔했다.', '남들보다 조금 일찍 시작한 척했다.'], ans: 0,
      whyRight: '-(으)ㄹ 뿐이다 đồng nghĩa văn viết cao cấp với -(으)ㄹ 따름이다 (chỉ... mà thôi).',
      whyWrong: '② không những mà còn; ③ suýt nữa; ④ giả vờ.',
      studyTip: 'Nâng cấp Cấp 5–6: -(으)ㄹ 뿐이다 ↔ -(으)ㄹ 따름이다.'
    },
    {
      id: 'ex-gp08-14', book: 'grammar', lessonId: 'bai-08', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 4',
      pattern: 'Gộp 2 câu bù trừ dùng -(으)ㄴ/는 대신에',
      stem: 'Gộp 2 câu mang sắc thái bù trừ: "이 카페는 위치가 조금 외진 편이다." + "대신 조용하고 커피 값이 아주 싸다."',
      translation: 'Quán cà phê này vị trí hơi khuất một chút nhưng bù lại yên tĩnh và giá cà phê rất rẻ.',
      opts: ['이 카페는 위치가 조금 외진 대신에 조용하고 커피 값이 아주 싸다.', '이 카페는 위치가 조금 외질수록 조용하고 커피 값이 아주 싸다.', '이 카페는 위치가 조금 외질 바에야 조용하고 커피 값이 싸다.', '이 카페는 위치가 조금 외진 척하고 커피 값이 싸다.'], ans: 0,
      whyRight: 'Vế 1 là nhược điểm (vị trí hơi khuất), vế 2 là ưu điểm bù đắp lại (yên tĩnh, rẻ) → -(으)ㄴ 대신에.',
      whyWrong: '② càng khuất càng rẻ (sai logic); ③④ sai nghĩa.',
      studyTip: 'Khác với 반면에 (chỉ đối chiếu lạnh lùng), 대신에 nhấn mạnh sự BÙ TRỪ (hơi thiệt cái này nhưng được bù lại cái kia).'
    },
    {
      id: 'ex-gp08-15', book: 'grammar', lessonId: 'bai-08', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 4',
      pattern: 'Chuyển đổi câu so sánh sang N에 비해(서)',
      stem: 'Chuyển câu sau cho bài viết Câu 53: "작년 매출은 100억 원이었는데 올해 매출은 150억 원으로 50% 늘었다."',
      translation: 'So với năm ngoái, doanh thu năm nay đã tăng 50%.',
      opts: ['작년에 비해 올해 매출이 50% 증가하였다.', '작년 대신에 올해 매출이 50% 증가하였다.', '작년만큼 올해 매출이 50% 증가하였다.', '작년일수록 올해 매출이 50% 증가하였다.'], ans: 0,
      whyRight: 'Mốc so sánh cũ + 에 비해(서) + mốc mới thay đổi thế nào → chuẩn 100% văn phong biểu đồ Câu 53.',
      whyWrong: '② thay vì năm ngoái; ③ bằng năm ngoái (sai số liệu); ④ càng năm ngoái (vô nghĩa).',
      studyTip: 'Khuôn mở câu tăng trưởng Câu 53: [Năm cũ]에 비해 [Năm mới]에는 [Số liệu] 증가하였다 / 감소하였다.'
    },
    {
      id: 'ex-gp08-16', book: 'grammar', lessonId: 'bai-08', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 4–5',
      pattern: 'Dùng -(으)ㄴ/는 만큼 với sắc thái lý do tương xứng',
      stem: 'Câu "이번 대회를 위해 1년 넘게 준비한 만큼 꼭 좋은 성적을 거두고 싶다." dùng -만큼 với nghĩa nào?',
      translation: 'Bởi vì đã chuẩn bị hơn 1 năm cho giải đấu lần này nên tôi rất muốn đạt thành tích tương xứng.',
      opts: ['Vì đã bỏ công sức nhiều như vậy nên kỳ vọng kết quả tương xứng', 'So sánh độ dài 1 năm với cuộc thi khác', 'Thay thế việc chuẩn bị bằng thành tích', 'Giả vờ đã chuẩn bị 1 năm'], ans: 0,
      whyRight: 'Mệnh đề 1 + -(으)ㄴ/는 만큼 còn diễn tả lý do tương xứng ("vì đã... đến mức đó nên...").',
      whyWrong: '②③④ không đúng sắc thái mệnh đề -만큼.',
      studyTip: '2 sắc thái của 만큼: ① Mức độ bằng (기대한 만큼) ② Lý do tương xứng (어려운 일인 만큼 신중해야 한다).'
    },
    {
      id: 'ex-gp08-17', book: 'grammar', lessonId: 'bai-08', source: 'practice',
      examRef: 'Luyện mở rộng · Hội thoại', type: 'Hội thoại & Văn viết', level: 'Cấp 3–4',
      pattern: 'Hội thoại ứng dụng -(으)ㄴ/는 편이다',
      stem: 'A: 수민 씨는 매운 음식을 잘 드시는 편이에요?\nB: 아니요, 떡볶이도 못 먹을 정도로 매운 걸 잘 못 (          ).',
      translation: 'A: Sumin thuộc diện ăn cay giỏi không? / B: Không, tôi thuộc diện không ăn được cay đến mức bánh gạo cay cũng không ăn nổi.',
      opts: ['먹는 편이에요', '먹은 셈이에요', '먹는 척해요', '먹을 바에야요'], ans: 0,
      whyRight: 'Trả lời câu hỏi nhận xét về thói quen/năng lực bản thân → động từ hiện tại -는 편이에요.',
      whyWrong: '② coi như; ③ giả vờ; ④ không đứng cuối câu.',
      studyTip: 'Cấu trúc giao tiếp lịch sự nhất khi nhận xét bản thân hoặc người khác: V-는 편이다 / A-(으)ㄴ 편이다.'
    },
    {
      id: 'ex-gp08-18', book: 'grammar', lessonId: 'bai-08', source: 'practice',
      examRef: 'Luyện mở rộng · Hội thoại', type: 'Hội thoại & Văn viết', level: 'Cấp 4',
      pattern: 'Hội thoại ứng dụng -는 대신에 (Đổi công/thỏa thuận)',
      stem: 'A: 오늘 저녁에 제가 설거지를 다 할게요.\nB: 그래요? 그럼 내가 설거지를 안 하는 (          ) 내일 아침 식사를 준비할게.',
      translation: 'A: Tối nay để tôi rửa hết bát đĩa cho. / B: Thật à? Vậy thay vì việc tôi không rửa bát, sáng mai tôi sẽ nấu bữa sáng.',
      opts: ['대신에', '수록', '정도로', '셈으로'], ans: 0,
      whyRight: 'Trao đổi, bù lại công việc cho nhau → -는 대신에.',
      whyWrong: '②③④ sai nghĩa.',
      studyTip: 'Trong hội thoại trao đổi giúp đỡ: A가 X를 해 주는 대신에 B가 Y를 하다.'
    },
    {
      id: 'ex-gp08-19', book: 'grammar', lessonId: 'bai-08', source: 'practice',
      examRef: 'Luyện mở rộng · Văn viết', type: 'Hội thoại & Văn viết', level: 'Cấp 4–5',
      pattern: 'Văn viết Câu 53: -(으)ㄹ수록 mô tả tương quan biểu đồ',
      stem: 'Hoàn thiện câu phân tích biểu đồ Câu 53: "조사 결과, 소득 수준이 (          ) 문화생활에 지출하는 비용이 커지는 것으로 나타났다."',
      translation: 'Kết quả khảo sát cho thấy mức thu nhập càng cao thì chi phí chi cho đời sống văn hóa càng lớn.',
      opts: ['높을수록', '높을 바에야', '높은 척할수록', '높은 셈이라서'], ans: 0,
      whyRight: 'Tương quan tỷ lệ thuận giữa 2 biến số (thu nhập cao ↔ chi tiêu văn hóa lớn) → -(으)ㄹ수록.',
      whyWrong: '②③④ sai hoàn toàn nghĩa và văn phong.',
      studyTip: 'Mẫu ăn điểm tối đa khi đề Câu 53 chia theo nhóm tuổi / thu nhập: 연령이 높을수록 / 낮을수록 ~하는 것으로 나타났다.'
    },
    {
      id: 'ex-gp08-20', book: 'grammar', lessonId: 'bai-08', source: 'practice',
      examRef: 'Luyện mở rộng · Văn viết', type: 'Hội thoại & Văn viết', level: 'Cấp 5',
      pattern: 'Văn viết Câu 54: -(으)ㄴ/는 만큼 nêu lập luận trách nhiệm',
      stem: 'Hoàn thiện câu nghị luận Câu 54: "언론이 사회에 미치는 영향력이 막대한 (          ) 보도의 정확성과 공정성을 지켜야 한다."',
      translation: 'Vì sức ảnh hưởng của truyền thông đối với xã hội vô cùng to lớn nên cần giữ gìn tính chính xác và công bằng trong đưa tin.',
      opts: ['만큼', '척하고', '바에야', '편이고'], ans: 0,
      whyRight: 'Ảnh hưởng lớn bao nhiêu thì trách nhiệm tương xứng bấy nhiêu → -(으)ㄴ/는 만큼.',
      whyWrong: '②③④ sai nghĩa.',
      studyTip: 'Khung câu cực hay cho Câu 54: [A]의 영향력이 큰 만큼 [B]의 책임도 무겁다 / ~해야 한다.'
    },

    // =========================================================================
    // BÀI 09: TRÍCH DẪN GIÁN TIẾP & RÚT GỌN (간접화법 · 축약형) (20 CÂU MỞ RỘNG)
    // =========================================================================
    {
      id: 'ex-gp09-01', book: 'grammar', lessonId: 'bai-09', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 3–4',
      pattern: 'Trích dẫn trần thuật Động từ hiện tại (-ㄴ/는다고 하다)',
      stem: '기상청 발표에 따르면 다음 주부터 본격적인 장마가 (          ).',
      translation: 'Theo thông báo của Cục Khí tượng, mùa mưa chính thức sẽ bắt đầu từ tuần sau.',
      opts: ['시작된다고 한다', '시작되다고 한다', '시작되라고 한다', '시작되자고 한다'], ans: 0,
      whyRight: '시작되다 là ĐỘNG TỪ ở thì hiện tại (không patchim) → bắt buộc thêm ㄴ trước -다고 → 시작된다고 한다.',
      whyWrong: '② thiếu ㄴ (chỉ Tính từ mới dùng thẳng -다고); ③ mệnh lệnh; ④ rủ rê.',
      studyTip: 'Bẫy số 1 của gián tiếp trần thuật: Động từ hiện tại PHẢI có -ㄴ/는- (간다고, 먹는다고); Tính từ KHÔNG có (예쁘다고, 춥다고)!'
    },
    {
      id: 'ex-gp09-02', book: 'grammar', lessonId: 'bai-09', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 4',
      pattern: 'Trích dẫn trần thuật Danh từ (-(이)라고 하다)',
      stem: '그 식당 주인은 이 비법 소스가 할머니 대부터 내려온 가문의 (          ).',
      translation: 'Chủ quán đó nói rằng loại sốt bí truyền này là bí quyết gia truyền từ đời bà.',
      opts: ['비결이라고 했다', '비결다고 했다', '비결는다고 했다', '비결자고 했다'], ans: 0,
      whyRight: 'Danh từ có patchim (비결) trong trích dẫn trần thuật → -(이)라고 하다 (비결이라고 했다).',
      whyWrong: '②③④ chia sai quy tắc Danh từ.',
      studyTip: 'Danh từ gián tiếp trần thuật: có patchim → 이라고 (학생이라고), không patchim → 라고 (의사라고).'
    },
    {
      id: 'ex-gp09-03', book: 'grammar', lessonId: 'bai-09', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 4',
      pattern: 'Trích dẫn câu hỏi (-냐고 하다 / -(으)냐고 하다)',
      stem: '면접관이 나에게 우리 회사에 지원한 동기가 무엇이(          ) 물었다.',
      translation: 'Người phỏng vấn hỏi tôi động cơ ứng tuyển vào công ty là gì.',
      opts: ['냐고', '다고', '라고', '자고'], ans: 0,
      whyRight: 'Động từ tường thuật là "물었다" (đã hỏi) → trích dẫn câu hỏi dùng -냐고 (무엇이냐고).',
      whyWrong: '② trần thuật; ③ mệnh lệnh; ④ thỉnh dụ.',
      studyTip: 'Thấy động từ cuối câu là 묻다 / 질문하다 / 물어보다 → 100% chọn -냐고!'
    },
    {
      id: 'ex-gp09-04', book: 'grammar', lessonId: 'bai-09', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 4',
      pattern: 'Trích dẫn mệnh lệnh phủ định (-지 말라고 하다)',
      stem: '의사 선생님께서 당분간 맵고 짠 음식을 (          ) 신신당부하셨다.',
      translation: 'Bác sĩ đã dặn dò đi dặn dò lại rằng tạm thời đừng ăn đồ cay và mặn.',
      opts: ['먹지 말라고', '먹지 않으라고', '먹지 말자고', '먹지 않는다고'], ans: 0,
      whyRight: 'Mệnh lệnh phủ định "-지 마세요" chuyển sang gián tiếp thành "-지 말라고 하다" (rút gọn: -지 말래요).',
      whyWrong: '② không dùng -지 않으라고 cho mệnh lệnh; ③ rủ đừng ăn (thỉnh dụ); ④ trần thuật.',
      studyTip: 'Phủ định mệnh lệnh: -지 마세요 → -지 말라고 하다 / -지 말래요 | Phủ định rủ rê: -지 맙시다 → -지 말자고 하다 / -지 말재요.'
    },
    {
      id: 'ex-gp09-05', book: 'grammar', lessonId: 'bai-09', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 4',
      pattern: 'Xác nhận tin nghe đồn (-ㄴ/는다면서요? / -(이)라면서요?)',
      stem: '민지 씨, 다음 달에 프랑스 본사로 발령이 (          )? 정말 축하해요!',
      translation: 'Minji ơi, nghe nói tháng sau bạn được điều chuyển sang trụ sở Pháp phải không? Chúc mừng nhé!',
      opts: ['난다면서요', '나래요', '나재요', '나냬요'], ans: 0,
      whyRight: 'Hỏi xác nhận thông tin đã nghe trước đó với sắc thái ngạc nhiên/chúc mừng → -ㄴ/는다면서요? (발령이 나다 → 난다면서요?).',
      whyWrong: '② mệnh lệnh; ③ rủ rê; ④ câu hỏi tường thuật.',
      studyTip: 'Chia -다면서요? giống hệt trần thuật: V hiện tại -ㄴ/는다면서요? | A -다면서요? | Quá khứ -았/었다면서요? | N -(이)라면서요?'
    },
    {
      id: 'ex-gp09-06', book: 'grammar', lessonId: 'bai-09', source: 'practice',
      examRef: 'Luyện mở rộng · Điền câu', type: 'Luyện ứng dụng · Điền câu', level: 'Cấp 4–5',
      pattern: 'Định ngữ trích dẫn (-ㄴ/는다는 + Danh từ)',
      stem: '꾸준한 독서가 치매 예방에 도움이 (          ) 연구 결과가 발표되어 주목을 받고 있다.',
      translation: 'Kết quả nghiên cứu rằng việc đọc sách đều đặn giúp phòng ngừa chứng suy giảm trí nhớ đã được công bố và thu hút sự chú ý.',
      opts: ['된다는', '되라는', '되자는', '되냐는'], ans: 0,
      whyRight: 'Mệnh đề trần thuật bổ nghĩa cho danh từ "연구 결과" → 되다 (động từ hiện tại) + -ㄴ다는 = 된다는.',
      whyWrong: '② mệnh lệnh; ③ rủ rê; ④ câu hỏi.',
      studyTip: 'Các danh từ tủ đi sau -(ㄴ/는)다는: 소식 (tin), 사실 (sự thật), 생각 (suy nghĩ), 의견 (ý kiến), 연구 결과 (kết quả nghiên cứu).'
    },
    {
      id: 'ex-gp09-07', book: 'grammar', lessonId: 'bai-09', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 4',
      pattern: 'Bẫy 주다 → 달라고 vs 주라고 (Đòi cho mình vs Cho người thứ 3)',
      stem: 'Chọn câu chuyển ĐÚNG từ câu trực tiếp: 팀장님이 나에게 "이 서류를 김 대리에게 전해 주세요."',
      translation: 'Trưởng nhóm bảo tôi hãy chuyển tài liệu này cho Phó phòng Kim.',
      opts: ['팀장님이 나에게 이 서류를 김 대리에게 전해 주라고 하셨다.', '팀장님이 나에게 이 서류를 김 대리에게 전해 달라고 하셨다.', '팀장님이 나에게 이 서류를 김 대리에게 전해 준다고 하셨다.', '팀장님이 나에게 이 서류를 김 대리에게 전해 주자고 하셨다.'], ans: 0,
      whyRight: 'Người nhận tài liệu là NGƯỜI THỨ 3 (김 대리 — không phải trưởng nhóm) → giữ nguyên 주라고! (Chỉ đổi sang 달라고 khi người nhận chính là người nói câu gốc).',
      whyWrong: '② 달라고 sẽ bị hiểu nhầm là đưa cho trưởng nhóm; ③ trần thuật; ④ rủ rê.',
      studyTip: 'Test người nhận của 주다: Đưa cho CHÍNH người ra lệnh → 달라고 | Đưa cho NGƯỜI KHÁC → 주라고!'
    },
    {
      id: 'ex-gp09-08', book: 'grammar', lessonId: 'bai-09', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 4',
      pattern: 'Bẫy Động từ vs Tính từ trong rút gọn -대요',
      stem: 'Chọn câu SAI ngữ pháp khi dùng dạng rút gọn -대요:',
      opts: ['뉴스에서 내일부터 기름값이 또 오르대요.', '뉴스에서 내일부터 기름값이 또 오른대요.', '친구가 제주도 날씨가 아주 따뜻하대요.', '동생이 어제 시험이 정말 어려웠대요.'], ans: 0,
      whyRight: '오르다 là ĐỘNG TỪ ở thì hiện tại → phải gắn ㄴ trước -대요 thành 오른대요 (như câu ②)! Viết 오르대요 là sai!',
      whyWrong: '② động từ hiện tại 오른대요 (đúng); ③ tính từ 따뜻하대요 (đúng); ④ quá khứ 어려웠대요 (đúng).',
      studyTip: 'Động từ hiện tại rút gọn PHẢI có ㄴ/는: 간대요, 먹는다→먹는대요, 온대요, 오른대요!'
    },
    {
      id: 'ex-gp09-09', book: 'grammar', lessonId: 'bai-09', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 4',
      pattern: 'Bẫy chia Danh từ rút gọn -(이)래요 (Không phải 대요!)',
      stem: 'Chọn câu ĐÚNG dạng rút gọn cho Danh từ:',
      opts: ['저분이 새로 오신 부장님이래요.', '저분이 새로 오신 부장님대요.', '오늘이 지수 생일인대요.', '민수가 원래 대학생는대요.'], ans: 0,
      whyRight: 'Danh từ + (이)라고 해요 rút gọn thành -(이)래요 (부장님이래요, 학생이래요, 의사래요)!',
      whyWrong: '②③④ không tồn tại dạng -님대요 / -인대요 / -는대요 cho danh từ trích dẫn.',
      studyTip: 'Nhớ ngoại lệ cực hay bẫy Nghe: N-(이)래요 có 2 nghĩa — vừa là trần thuật Danh từ (학생이래요 = nghe nói là sinh viên), vừa giống hình thức mệnh lệnh động từ!'
    },
    {
      id: 'ex-gp09-10', book: 'grammar', lessonId: 'bai-09', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 4',
      pattern: 'Bẫy chia ㄹ 탈락 trước -ㄴ다고 / -라고',
      stem: 'Chọn câu chia ĐÚNG ngữ pháp gián tiếp với động từ gốc ㄹ (만들다, 살다):',
      opts: ['친구가 요즘 집에서 직접 빵을 만든대요.', '친구가 요즘 집에서 직접 빵을 만들대요.', '친구가 요즘 집에서 직접 빵을 만들는대요.', '친구가 서울에 살는다고 했어요.'], ans: 0,
      whyRight: 'Gốc ㄹ gặp ㄴ trong -ㄴ대요/-ㄴ다고 thì rụng ㄹ → 만든대요, 산다고 했어요!',
      whyWrong: '② thiếu ㄴ; ③④ quên lược bỏ ㄹ.',
      studyTip: 'Gốc ㄹ trong gián tiếp hiện tại: 살다→산대요, 만들다→만든대요, 알다→안대요, 팔다→판대요.'
    },
    {
      id: 'ex-gp09-11', book: 'grammar', lessonId: 'bai-09', source: 'practice',
      examRef: 'Luyện mở rộng · Bắt lỗi', type: 'Bắt lỗi ngữ pháp', level: 'Cấp 4',
      pattern: 'Bẫy dùng sai -래요 (Mệnh lệnh) vs -재요 (Thỉnh dụ)',
      stem: 'Câu trực tiếp: 선배가 "우리 내일 같이 점심 먹읍시다." → Chọn câu chuyển ĐÚNG:',
      translation: 'Tiền bối rủ ngày mai chúng ta cùng ăn trưa nhé.',
      opts: ['선배가 내일 같이 점심 먹재요.', '선배가 내일 같이 점심 먹으래요.', '선배가 내일 같이 점심 먹는대요.', '선배가 내일 같이 점심 먹냬요.'], ans: 0,
      whyRight: '"같이 ~읍시다" là lời rủ rê cùng làm (thỉnh dụ) → -자고 해요 → rút gọn -재요 (먹재요).',
      whyWrong: '② 먹으래요 là ra lệnh ("bảo tôi đi ăn đi"); ③ trần thuật; ④ câu hỏi.',
      studyTip: 'Thấy "같이 / 우리 ~자 / ~ㅂ시다" → luôn chọn -자고 해요 / -재요.'
    },
    {
      id: 'ex-gp09-12', book: 'grammar', lessonId: 'bai-09', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 4',
      pattern: 'Rút gọn câu hỏi -냐고 해요 → -냬요',
      stem: 'Chuyển câu tường thuật sau sang dạng rút gọn hội thoại tự nhiên: "어머니께서 언제 집에 들어오냐고 하세요."',
      translation: 'Mẹ hỏi khi nào con về đến nhà.',
      opts: ['어머니께서 언제 집에 들어오냬요.', '어머니께서 언제 집에 들어온대요.', '어머니께서 언제 집에 들어오래요.', '어머니께서 언제 집에 들어오재요.'], ans: 0,
      whyRight: '-냐고 하세요 rút gọn thành -냬요 (hoặc kính ngữ -냬세요 / -냐시네요).',
      whyWrong: '② trần thuật; ③ mệnh lệnh; ④ rủ rê.',
      studyTip: '4 cặp rút gọn vàng: -다고→-대요 | -냐고→-냬요 | -(으)라고→-(으)래요 | -자고→-재요.'
    },
    {
      id: 'ex-gp09-13', book: 'grammar', lessonId: 'bai-09', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 4',
      pattern: 'Chuyển đổi câu khuyên nhủ sang mệnh lệnh gián tiếp',
      stem: 'Chuyển câu trực tiếp: 선생님이 "시험 볼 때 절대 당황하지 마세요." sang gián tiếp rút gọn:',
      translation: 'Thầy dặn lúc thi tuyệt đối đừng hoảng hốt.',
      opts: ['선생님이 시험 볼 때 절대 당황하지 말래요.', '선생님이 시험 볼 때 절대 당황하지 말재요.', '선생님이 시험 볼 때 절대 당황하지 않는대요.', '선생님이 시험 볼 때 절대 당황하지 마래요.'], ans: 0,
      whyRight: '-지 마세요 → -지 말라고 해요 → rút gọn thành -지 말래요.',
      whyWrong: '② rủ đừng hoảng; ③ trần thuật; ④ sai hình thái (phải có ㄹ: 말래요, không viết 마래요!).',
      studyTip: 'Luôn nhớ patchim ㄹ của 말다: -지 말래요 (bảo đừng) & -지 말재요 (rủ đừng).'
    },
    {
      id: 'ex-gp09-14', book: 'grammar', lessonId: 'bai-09', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 4',
      pattern: 'Chuyển đổi sang định ngữ trích dẫn câu hỏi (-냐는 + N)',
      stem: 'Gộp câu thành cụm danh từ: "언제 결혼하냐고 묻는 질문이 제일 부담스럽다." → "언제 결혼하(          ) 질문이 제일 부담스럽다."',
      translation: 'Câu hỏi rằng bao giờ kết hôn là áp lực nhất.',
      opts: ['냐는', '다는', '라는', '자는'], ans: 0,
      whyRight: 'Mệnh đề câu hỏi bổ nghĩa trực tiếp cho danh từ "질문" (câu hỏi) → -냐고 하는 rút gọn thành -냐는!',
      whyWrong: '② trần thuật; ③ mệnh lệnh; ④ rủ rê.',
      studyTip: 'Định ngữ trích dẫn cũng có đủ 4 loại: -다는 소식 (tin), -냐는 질문 (câu hỏi), -라는 지시 (chỉ thị), -자는 제안 (đề nghị cùng làm).'
    },
    {
      id: 'ex-gp09-15', book: 'grammar', lessonId: 'bai-09', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 4',
      pattern: 'Định ngữ trích dẫn đề nghị (-자는 + 제안/의견)',
      stem: 'Điền đúng dạng định ngữ trích dẫn: "주 4일제를 도입하(          ) 의견이 점점 힘을 얻고 있다."',
      translation: 'Ý kiến đề xuất cùng áp dụng chế độ làm việc 4 ngày/tuần đang ngày càng được ủng hộ.',
      opts: ['자는', '다는', '냐는', '라는'], ans: 0,
      whyRight: 'Đề xuất cùng thực hiện một chính sách ("hãy cùng áp dụng...") bổ nghĩa cho 의견/제안 → -자고 하는 rút gọn thành -자는.',
      whyWrong: '②③④ khác sắc thái đề xuất thỉnh dụ.',
      studyTip: 'Trong Đọc báo chí TOPIK II: ~하자는 주장/제안/의견 (đề xuất/chủ trương hãy cùng...).'
    },
    {
      id: 'ex-gp09-16', book: 'grammar', lessonId: 'bai-09', source: 'practice',
      examRef: 'Luyện mở rộng · Biến đổi câu', type: 'Biến đổi câu', level: 'Cấp 4–5',
      pattern: 'Chuyển câu trần thuật sang văn viết học thuật (-다고 볼 수 있다)',
      stem: 'Nâng cấp câu kết luận Câu 54: "이것은 단순한 개인의 문제가 아니다." → "이것은 단순한 개인의 문제가 (          )."',
      translation: 'Có thể xem rằng đây không chỉ là vấn đề đơn thuần của cá nhân.',
      opts: ['아니라고 볼 수 있다', '아니다고 볼 수 있다', '아니냐고 볼 수 있다', '아니자고 볼 수 있다'], ans: 0,
      whyRight: '아니다 (không phải) chia trích dẫn trần thuật giống Danh từ 이다 → 아니라고 (KHÔNG viết 아니다고!).',
      whyWrong: '② 아니다고 là lỗi sai rất phổ biến; ③④ sai loại câu.',
      studyTip: 'Ghi nhớ ngoại lệ vàng: 이다 → (이)라고 | 아니다 → 아니라고 (không bao giờ viết 아니다고!).'
    },
    {
      id: 'ex-gp09-17', book: 'grammar', lessonId: 'bai-09', source: 'practice',
      examRef: 'Luyện mở rộng · Hội thoại', type: 'Hội thoại & Văn viết', level: 'Cấp 4',
      pattern: 'Hội thoại nghe tin đồn với -다면서요?',
      stem: 'A: 수지 씨, 이번에 새 아파트로 이사(          )? 집들이 언제 할 거예요?\nB: 소문이 벌써 났네요! 다음 주에 정리 끝나면 꼭 초대할게요.',
      translation: 'A: Suji ơi, nghe nói lần này bạn chuyển sang căn hộ mới rồi phải không? Bao giờ làm tân gia thế? / B: Tin đồn lan nhanh quá! Tuần sau dọn xong tôi nhất định mời bạn.',
      opts: ['했다면서요', '하래요', '하재요', '하냬요'], ans: 0,
      whyRight: 'Xác nhận tin đã chuyển nhà (quá khứ) → -았/었다면서요? (이사했다면서요?).',
      whyWrong: '②③④ không mang nghĩa "nghe nói... phải không?".',
      studyTip: 'Câu mở đầu hội thoại phần Nghe TOPIK II rất hay dùng -다면서요? để mở chủ đề hỏi thăm.'
    },
    {
      id: 'ex-gp09-18', book: 'grammar', lessonId: 'bai-09', source: 'practice',
      examRef: 'Luyện mở rộng · Hội thoại', type: 'Hội thoại & Văn viết', level: 'Cấp 4',
      pattern: 'Hội thoại truyền đạt lời nhắn (주다→달래요)',
      stem: 'A: 방금 지훈 씨가 전화했는데 뭐래요?\nB: 급한 회의가 생겨서 10분쯤 늦을 것 같다고 먼저 식사하고 (          ).',
      translation: 'A: Vừa nãy Jihun gọi điện nói gì thế? / B: Anh ấy bảo có cuộc họp gấp nên chắc trễ khoảng 10 phút, bảo mọi người cứ ăn trước đi.',
      opts: ['있으래요', '있대요', '있재요', '있냬요'], ans: 0,
      whyRight: 'Truyền đạt lời nhắn/đề nghị của Jihun ("먼저 식사하고 있으세요") → -(으)래요 = 있으래요.',
      whyWrong: '② trần thuật; ③ rủ cùng ăn (Jihun đang trễ không ăn cùng lúc đó được); ④ câu hỏi.',
      studyTip: 'Nghe kỹ câu hỏi "뭐래요?" (Họ bảo gì thế?) rồi khớp đúng loại câu: kể chuyện→-대요, dặn dò→-래요, rủ→-재요, hỏi→-냬요.'
    },
    {
      id: 'ex-gp09-19', book: 'grammar', lessonId: 'bai-09', source: 'practice',
      examRef: 'Luyện mở rộng · Văn viết', type: 'Hội thoại & Văn viết', level: 'Cấp 4–5',
      pattern: 'Văn viết báo chí & Câu 53: -다고 밝혔다 / -다고 응답했다',
      stem: 'Hoàn thiện câu mô tả khảo sát Câu 53: "응답자의 62%는 ‘업무 스트레스’ 때문에 이직을 고민한 적이 (          ) 응답했다."',
      translation: '62% người được hỏi trả lời rằng họ từng cân nhắc chuyển việc vì áp lực công việc.',
      opts: ['있다고', '있는다고', '있으라고', '있자고'], ans: 0,
      whyRight: '있다/없다 chia gián tiếp trần thuật giống Tính từ → 있다고 (KHÔNG viết 있는다고!).',
      whyWrong: '② 있는다고 là lỗi sai kinh điển!; ③ mệnh lệnh; ④ rủ rê.',
      studyTip: 'Lưu ý: Ở định ngữ hiện tại, 있다 chia -는 (있는); NHƯNG ở trích dẫn gián tiếp, 있다 chia thẳng -다고 (있다고, 없다고)!'
    },
    {
      id: 'ex-gp09-20', book: 'grammar', lessonId: 'bai-09', source: 'practice',
      examRef: 'Luyện mở rộng · Văn viết', type: 'Hội thoại & Văn viết', level: 'Cấp 5',
      pattern: 'Văn viết Câu 54: -다는 점에서 (Ở điểm rằng...)',
      stem: 'Hoàn thiện câu phân tích học thuật Câu 54: "재택근무는 출퇴근 시간을 절약할 수 (          ) 직장인들에게 큰 호응을 얻고 있다."',
      translation: 'Làm việc tại nhà nhận được sự hưởng ứng lớn từ nhân viên văn phòng ở điểm là có thể tiết kiệm thời gian đi lại.',
      opts: ['있다는 점에서', '있으라는 점에서', '있자는 점에서', '있냐는 점에서'], ans: 0,
      whyRight: '-(ㄴ/는)다는 점에서 (xét ở điểm rằng...) là cấu trúc chuyển ý và lập luận cực kỳ ăn điểm ở Câu 54!',
      whyWrong: '②③④ sai loại câu trích dẫn.',
      studyTip: 'Khuôn vàng Câu 54: ~할 수 있다는 점에서 긍정적이다 / ~할 수 있다는 점에서 우려가 크다.'
    },
  ]);
})();

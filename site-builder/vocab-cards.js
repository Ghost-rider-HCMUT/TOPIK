/**
 * Interactive 3D Flashcard Studio, Pastel Card Wall, Korean TTS (ko-KR) & Instant Quiz
 * for all 10 TOPIK in 30 Days Units (vocab-01 .. vocab-10).
 * Zero external dependencies — persists mastery in localStorage.
 */
(function () {
  const STORAGE_KNOWN = 'topik_known_vocab_cards_v1';

  const DECKS = {
    'vocab-01': [
      { id: 'v01-1', day: 'DAY 01 · TÍNH CÁCH', kr: '적극적이다', hanja: 'Tích cực (積極)', vi: 'Tích cực, chủ động', pair: '↔ 소극적이다 (thụ động)', exKr: '회의에 적극적으로 참여해야 합니다.', exVi: 'Cần tham gia cuộc họp một cách chủ động.', tone: 'peach' },
      { id: 'v01-2', day: 'DAY 01 · TÍNH CÁCH', kr: '꼼꼼하다', hanja: 'Thuần Hàn · Tính từ', vi: 'Tỉ mỉ, cẩn thận chi tiết', pair: '≈ 세심하다 ↔ 덜렁대다', exKr: '계약서를 꼼꼼하게 확인하세요.', exVi: 'Hãy kiểm tra hợp đồng thật tỉ mỉ.', tone: 'sage' },
      { id: 'v01-3', day: 'DAY 01 · TÍNH CÁCH', kr: '사교적이다', hanja: 'Xã giao (社交)', vi: 'Hòa đồng, giỏi giao tiếp', pair: '≈ 외향적이다 ↔ 내성적이다', exKr: '사교적인 성격 덕분에 친구가 많아요.', exVi: 'Nhờ tính cách hòa đồng nên tôi có nhiều bạn.', tone: 'honey' },
      { id: 'v01-4', day: 'DAY 01 · TÍNH CÁCH', kr: '원만하다', hanja: 'Viên mãn (圓滿)', vi: 'Hòa nhã, êm đẹp', pair: '≈ 부드럽다', exKr: '직장 동료들과 대인 관계가 원만해요.', exVi: 'Quan hệ xã giao với đồng nghiệp rất êm đẹp.', tone: 'sky' },
      { id: 'v01-5', day: 'DAY 01 · TÍNH CÁCH', kr: '신중하다', hanja: 'Thận trọng (愼重)', vi: 'Thận trọng, chín chắn', pair: '↔ 성급하다 (nóng vội)', exKr: '중요한 결정은 신중하게 내려야 한다.', exVi: 'Quyết định quan trọng phải đưa ra thật thận trọng.', tone: 'lav' },
      { id: 'v01-6', day: 'DAY 01 · TÍNH CÁCH', kr: '배려하다', hanja: 'Bối lự (配慮)', vi: 'Quan tâm, nghĩ cho người khác', pair: '↔ 이기적이다 (ích kỷ)', exKr: '상대방을 배려하는 태도가 중요하다.', exVi: 'Thái độ quan tâm nghĩ cho đối phương rất quan trọng.', tone: 'sage' },
      { id: 'v01-7', day: 'DAY 02 · CẢM XÚC', kr: '뿌듯하다', hanja: 'Thuần Hàn · Tâm trạng', vi: 'Tự hào, mãn nguyện tràn đầy', pair: '≈ 보람차다', exKr: '목표를 달성해서 마음이 뿌듯했어요.', exVi: 'Đạt được mục tiêu nên lòng thấy rất tự hào mãn nguyện.', tone: 'peach' },
      { id: 'v01-8', day: 'DAY 02 · CẢM XÚC', kr: '서운하다', hanja: 'Thuần Hàn · Tâm trạng', vi: 'Chạnh lòng, buồn tủi nhẹ', pair: '≈ 섭섭하다', exKr: '친구가 생일을 잊어서 좀 서운했어요.', exVi: 'Bạn quên sinh nhật nên tôi hơi chạnh lòng.', tone: 'lav' },
      { id: 'v01-9', day: 'DAY 02 · CẢM XÚC', kr: '안도하다', hanja: 'An đổ (安堵)', vi: 'Nhẹ nhõm, thở phào', pair: '≈ 후련하다', exKr: '합격 소식을 듣고 안도의 한숨을 쉬었다.', exVi: 'Nghe tin đậu tôi thở phào nhẹ nhõm.', tone: 'sage' },
      { id: 'v01-10', day: 'DAY 02 · CẢM XÚC', kr: '억울하다', hanja: 'Ức uất (抑鬱)', vi: 'Oan ức, ấm ức', pair: 'Cụm: 오해를 받다', exKr: '잘못한 게 없는데 혼나서 억울했어요.', exVi: 'Không làm sai gì mà bị mắng nên thấy rất oan ức.', tone: 'peach' },
      { id: 'v01-11', day: 'DAY 03 · QUAN HỆ', kr: '갈등을 겪다', hanja: 'Cát đằng (葛藤)', vi: 'Trải qua mâu thuẫn, xung đột', pair: '↔ 갈등을 해소하다', exKr: '세대 차이로 갈등을 겪는 경우가 많다.', exVi: 'Có nhiều trường hợp gặp mâu thuẫn do cách biệt thế hệ.', tone: 'honey' },
      { id: 'v01-12', day: 'DAY 03 · QUAN HỆ', kr: '공감하다', hanja: 'Cộng cảm (共感)', vi: 'Đồng cảm, thấu hiểu', pair: 'Cụm: 공감대를 형성하다', exKr: '많은 독자들이 그 글에 깊이 공감했다.', exVi: 'Nhiều độc giả đã đồng cảm sâu sắc với bài viết đó.', tone: 'sky' },
    ],

    'vocab-02': [
      { id: 'v02-1', day: 'DAY 04 · NHÀ Ở', kr: '전세 / 월세', hanja: 'Truyền thế / Nguyệt thế', vi: 'Thuê cọc lớn / Thuê trả tháng', pair: 'Cụm: 보증금 (tiền cọc)', exKr: '요즘은 전세보다 월세를 찾는 사람이 늘었다.', exVi: 'Gần đây người tìm thuê theo tháng tăng hơn thuê cọc lớn.', tone: 'peach' },
      { id: 'v02-2', day: 'DAY 04 · NHÀ Ở', kr: '관리비', hanja: 'Quản lý phí (管理費)', vi: 'Phí quản lý chung cư/tòa nhà', pair: '≈ 공과금 (điện nước gas)', exKr: '이 원룸은 월세와 관리비가 별도예요.', exVi: 'Phòng trọ này tính riêng tiền thuê tháng và phí quản lý.', tone: 'sky' },
      { id: 'v02-3', day: 'DAY 04 · NHÀ Ở', kr: '층간 소음', hanja: 'Tầng gian tao âm', vi: 'Tiếng ồn giữa các tầng chung cư', pair: 'Cụm: 이웃과 갈등', exKr: '아파트 층간 소음 문제가 점점 심각해진다.', exVi: 'Vấn đề tiếng ồn giữa các tầng chung cư ngày càng nghiêm trọng.', tone: 'honey' },
      { id: 'v02-4', day: 'DAY 04 · NHÀ Ở', kr: '채광 / 통풍', hanja: 'Thái quang / Thông phong', vi: 'Ánh sáng tự nhiên / Độ thoáng gió', pair: 'Cụm: 남향 집 (hướng nam)', exKr: '남향이라 채광이 좋고 통풍도 잘됩니다.', exVi: 'Vì hướng nam nên nhiều ánh sáng và rất thoáng gió.', tone: 'sage' },
      { id: 'v02-5', day: 'DAY 05 · ẨM THỰC', kr: '유통기한', hanja: 'Lưu thông kỳ hạn', vi: 'Hạn lưu hành / Hạn sử dụng', pair: '≈ 소비기한 (hạn tiêu thụ)', exKr: '식품을 사기 전에 유통기한을 꼭 확인해요.', exVi: 'Trước khi mua thực phẩm nhất định phải xem hạn sử dụng.', tone: 'lav' },
      { id: 'v02-6', day: 'DAY 05 · ẨM THỰC', kr: '간편식', hanja: 'Giản tiện thực', vi: 'Đồ ăn chế biến sẵn tiện lợi', pair: '1인 가구 증가', exKr: '1인 가구가 늘면서 간편식 시장이 커졌다.', exVi: 'Hộ 1 người tăng khiến thị trường đồ ăn chế biến sẵn lớn mạnh.', tone: 'peach' },
      { id: 'v02-7', day: 'DAY 06 · TIÊU DÙNG', kr: '교환 / 환불', hanja: 'Giao hoán / Hoàn phất', vi: 'Đổi hàng / Hoàn tiền', pair: 'Cụm: 영수증 지참', exKr: '영수증이 있어야 환불이 가능합니다.', exVi: 'Phải có hóa đơn mới có thể hoàn tiền.', tone: 'sage' },
      { id: 'v02-8', day: 'DAY 06 · TIÊU DÙNG', kr: '불량품', hanja: 'Bất lương phẩm', vi: 'Hàng lỗi, sản phẩm kém chất lượng', pair: '≈ 파손되다 (bị vỡ hỏng)', exKr: '불량품인 경우 무료로 교환해 드립니다.', exVi: 'Trường hợp là hàng lỗi chúng tôi đổi miễn phí.', tone: 'honey' },
      { id: 'v02-9', day: 'DAY 06 · TIÊU DÙNG', kr: '충동구매', hanja: 'Xung động cấu mãi', vi: 'Mua sắm bốc đồng không kế hoạch', pair: '↔ 합리적 소비', exKr: '충동구매를 줄이려면 장바구니에 담아 두세요.', exVi: 'Để giảm mua bốc đồng hãy để tạm đồ trong giỏ hàng.', tone: 'peach' },
      { id: 'v02-10', day: 'DAY 06 · TIÊU DÙNG', kr: '중고 거래', hanja: 'Trung cổ giao dịch', vi: 'Giao dịch mua bán đồ cũ', pair: '≈ 알뜰 소비 (tiết kiệm)', exKr: '최근 젊은 층 사이에서 중고 거래가 인기다.', exVi: 'Gần đây giao dịch đồ cũ rất thịnh hành trong giới trẻ.', tone: 'sky' },
      { id: 'v02-11', day: 'DAY 06 · TIÊU DÙNG', kr: '품절되다', hanja: 'Phẩm tuyệt (品切)', vi: 'Hết hàng (bán sạch)', pair: '≈ 매진되다 (hết vé)', exKr: '인기 상품이 출시 하루 만에 품절되었다.', exVi: 'Sản phẩm hot đã cháy hàng chỉ sau 1 ngày ra mắt.', tone: 'lav' },
      { id: 'v02-12', day: 'DAY 06 · TIÊU DÙNG', kr: '가성비', hanja: 'Giá tính tỷ (價性比)', vi: 'Tỷ lệ chất lượng trên giá tiền', pair: 'Cụm: 가성비가 뛰어나다', exKr: '이 제품은 가격에 비해 가성비가 아주 좋다.', exVi: 'Sản phẩm này có tỷ lệ chất lượng/giá rất tốt.', tone: 'sage' },
    ],

    'vocab-03': [
      { id: 'v03-1', day: 'DAY 07 · GIÁO DỤC', kr: '전공을 살리다', hanja: 'Chuyên công (專攻)', vi: 'Phát huy đúng chuyên ngành học', pair: '↔ 교양 과목 (đại cương)', exKr: '대학 전공을 살려 IT 기업에 취직했다.', exVi: 'Tôi phát huy đúng chuyên ngành đại học để vào công ty IT.', tone: 'sage' },
      { id: 'v03-2', day: 'DAY 07 · GIÁO DỤC', kr: '사교육 / 공교육', hanja: 'Tư giáo dục / Công giáo dục', vi: 'Học thêm tư nhân / Giáo dục công', pair: 'Cụm: 사교육비 부담', exKr: '과도한 사교육비 부담을 줄여야 한다.', exVi: 'Cần giảm gánh nặng chi phí học thêm quá mức.', tone: 'peach' },
      { id: 'v03-3', day: 'DAY 07 · GIÁO DỤC', kr: '평생 교육', hanja: 'Bình sinh giáo dục', vi: 'Giáo dục suốt đời', pair: 'Tủ Câu 54 TOPIK II', exKr: '고령화 사회에서 평생 교육이 필수적이다.', exVi: 'Trong xã hội già hóa, giáo dục suốt đời là thiết yếu.', tone: 'sky' },
      { id: 'v03-4', day: 'DAY 07 · GIÁO DỤC', kr: '창의력', hanja: 'Sáng ý lực (創意力)', vi: 'Sức sáng tạo, năng lực sáng tạo', pair: '≈ 사고력 (tư duy)', exKr: '암기 위주보다 창의력을 기르는 교육이 필요하다.', exVi: 'Cần giáo dục nuôi dưỡng sáng tạo hơn là chỉ học thuộc.', tone: 'honey' },
      { id: 'v03-5', day: 'DAY 08 · TUYỂN DỤNG', kr: '채용 / 지원', hanja: 'Thái dụng / Chí nguyện', vi: 'Tuyển dụng (công ty) / Ứng tuyển', pair: 'Cụm: 채용 공고', exKr: '대기업 하반기 신입 사원 채용에 지원했다.', exVi: 'Tôi đã ứng tuyển đợt tuyển nhân viên mới nửa cuối năm.', tone: 'lav' },
      { id: 'v03-6', day: 'DAY 08 · TUYỂN DỤNG', kr: '이력서를 제출하다', hanja: 'Lý lịch thư (履歷書)', vi: 'Nộp hồ sơ / CV xin việc', pair: '→ 서류 합격 → 면접', exKr: '마감일 전까지 이력서를 제출해야 합니다.', exVi: 'Phải nộp CV trước ngày hết hạn.', tone: 'peach' },
      { id: 'v03-7', day: 'DAY 08 · TUYỂN DỤNG', kr: '자격증을 취득하다', hanja: 'Tư cách chứng (資格證)', vi: 'Thi lấy chứng chỉ hành nghề', pair: 'Cụm cố định TOPIK', exKr: '취업을 위해 컴퓨터 자격증을 취득했다.', exVi: 'Tôi đã thi lấy chứng chỉ tin học để xin việc.', tone: 'sage' },
      { id: 'v03-8', day: 'DAY 08 · TUYỂN DỤNG', kr: '적성에 맞다', hanja: 'Thích tính (適性)', vi: 'Phù hợp năng khiếu, sở trường', pair: 'Câu 54 chọn nghề', exKr: '보수뿐만 아니라 적성에 맞는 일을 찾아야 한다.', exVi: 'Ngoài lương, cần tìm công việc hợp với năng khiếu.', tone: 'honey' },
      { id: 'v03-9', day: 'DAY 09 · CÔNG SỞ', kr: '업무를 처리하다', hanja: 'Nghiệp vụ xử lý', vi: 'Xử lý công việc chuyên môn', pair: '≈ 업무를 담당하다', exKr: '신속하고 정확하게 업무를 처리했다.', exVi: 'Tôi đã xử lý công việc nhanh chóng và chính xác.', tone: 'sky' },
      { id: 'v03-10', day: 'DAY 09 · CÔNG SỞ', kr: '승진하다', hanja: 'Thăng tiến (昇進)', vi: 'Thăng chức, lên chức', pair: '↔ 퇴직하다 (nghỉ việc)', exKr: '뛰어난 실적 덕분에 과장으로 승진했다.', exVi: 'Nhờ thành tích xuất sắc nên được thăng lên trưởng phòng.', tone: 'sage' },
      { id: 'v03-11', day: 'DAY 09 · CÔNG SỞ', kr: '재택근무', hanja: 'Tại trạch cần vụ', vi: 'Làm việc từ xa tại nhà (WFH)', pair: '≈ 유연근무제', exKr: '재택근무 도입 후 직원 만족도가 높아졌다.', exVi: 'Sau khi áp dụng làm tại nhà, độ hài lòng nhân viên tăng.', tone: 'lav' },
      { id: 'v03-12', day: 'DAY 09 · CÔNG SỞ', kr: '업무 효율성', hanja: 'Nghiệp vụ hiệu suất tính', vi: 'Hiệu suất công việc', pair: 'Cụm: 효율성을 높이다', exKr: '충분한 휴식은 업무 효율성을 높여 준다.', exVi: 'Nghỉ ngơi đầy đủ giúp nâng cao hiệu suất công việc.', tone: 'peach' },
    ],

    'vocab-04': [
      { id: 'v04-1', day: 'DAY 10 · KINH TẾ', kr: '경기 침체', hanja: 'Cảnh khí trầm trệ', vi: 'Suy thoái kinh tế', pair: '↔ 경기 회복 (phục hồi)', exKr: '경기 침체로 인해 소비가 크게 줄었다.', exVi: 'Do suy thoái kinh tế nên tiêu dùng giảm mạnh.', tone: 'peach' },
      { id: 'v04-2', day: 'DAY 10 · KINH TẾ', kr: '수요와 공급', hanja: 'Nhu yếu · Cung cấp', vi: 'Cung và cầu thị trường', pair: 'Cụm: 수요가 급증하다', exKr: '수요가 급증하면서 제품 가격이 올랐다.', exVi: 'Nhu cầu tăng vọt khiến giá sản phẩm tăng theo.', tone: 'sky' },
      { id: 'v04-3', day: 'DAY 10 · KINH TẾ', kr: '물가 상승', hanja: 'Vật giá thượng thăng', vi: 'Vật giá leo thang, lạm phát', pair: '↔ 물가 안정', exKr: '물가 상승으로 서민들의 부담이 커졌다.', exVi: 'Vật giá tăng khiến gánh nặng người dân lớn hơn.', tone: 'honey' },
      { id: 'v04-4', day: 'DAY 10 · KINH TẾ', kr: '수출 / 수입', hanja: 'Xuất khẩu / Nhập khẩu', vi: 'Xuất khẩu / Nhập khẩu', pair: 'Cụm: 수출액 증가', exKr: '올해 반도체 수출액이 사상 최대를 기록했다.', exVi: 'Kim ngạch xuất khẩu bán dẫn năm nay lập kỷ lục.', tone: 'sage' },
      { id: 'v04-5', day: 'DAY 11 · TÀI CHÍNH', kr: '적자 / 흑자', hanja: 'Xích tự / Hắc tự', vi: 'Thâm hụt (lỗ) / Thặng dư (lãi)', pair: 'Cặp trái nghĩa kinh tế', exKr: '비용 절감을 통해 3년 만에 흑자로 전환했다.', exVi: 'Nhờ cắt giảm chi phí đã chuyển sang có lãi sau 3 năm.', tone: 'lav' },
      { id: 'v04-6', day: 'DAY 11 · TÀI CHÍNH', kr: '비용을 절감하다', hanja: 'Phí dụng tiết giảm', vi: 'Cắt giảm, tiết kiệm chi phí', pair: '≈ 지출을 줄이다', exKr: '자동화를 도입해 생산 비용을 절감했다.', exVi: 'Áp dụng tự động hóa để cắt giảm chi phí sản xuất.', tone: 'sage' },
      { id: 'v04-7', day: 'DAY 11 · TÀI CHÍNH', kr: '경쟁력을 강화하다', hanja: 'Cạnh tranh lực cường hóa', vi: 'Tăng cường năng lực cạnh tranh', pair: 'Cụm hay ra Câu 54', exKr: '기업은 기술 혁신으로 경쟁력을 강화해야 한다.', exVi: 'Doanh nghiệp cần tăng cạnh tranh bằng đổi mới công nghệ.', tone: 'peach' },
      { id: 'v04-8', day: 'DAY 12 · CÂU 53', kr: '꾸준히 증가하다', hanja: 'Đồ thị Câu 53 📈', vi: 'Tăng lên đều đặn liên tục', pair: '↔ 점차 감소하다', exKr: '2015년부터 2025년까지 꾸준히 증가하였다.', exVi: 'Từ 2015 đến 2025 đã tăng lên đều đặn.', tone: 'sage' },
      { id: 'v04-9', day: 'DAY 12 · CÂU 53', kr: '급증하다 / 급감하다', hanja: 'Cấp tăng / Cấp giảm', vi: 'Tăng vọt / Giảm đột ngột mạnh', pair: '≈ 대폭 증가/감소', exKr: '코로나 이후 온라인 거래량이 급증했다.', exVi: 'Sau dịch, lượng giao dịch trực tuyến tăng vọt.', tone: 'honey' },
      { id: 'v04-10', day: 'DAY 12 · CÂU 53', kr: '비율을 차지하다', hanja: 'Tỷ suất · Chiếm cứ', vi: 'Chiếm tỷ lệ (%) trong biểu đồ', pair: 'Mẫu tủ Câu 53!', exKr: '가격이 45%로 가장 높은 비율을 차지했다.', exVi: 'Giá cả chiếm tỷ lệ cao nhất với 45%.', tone: 'sky' },
      { id: 'v04-11', day: 'DAY 12 · CÂU 53', kr: '소폭 상승하다', hanja: 'Tiểu phúc thượng thăng', vi: 'Tăng nhẹ một mức nhỏ', pair: '↔ 대폭 하락하다', exKr: '전년 대비 이용률이 소폭 상승하였다.', exVi: 'Tỷ lệ sử dụng tăng nhẹ so với năm trước.', tone: 'lav' },
      { id: 'v04-12', day: 'DAY 12 · CÂU 53', kr: '유지되다', hanja: 'Duy trì (維持)', vi: 'Được duy trì ổn định đi ngang', pair: 'Cụm: 비슷한 수준을 유지', exKr: '5년간 큰 변동 없이 비슷한 수준이 유지되었다.', exVi: 'Trong 5 năm mức độ tương đương được duy trì không đổi lớn.', tone: 'peach' },
    ],

    'vocab-05': [
      { id: 'v05-1', day: 'DAY 13 · Y TẾ', kr: '증상이 나타나다', hanja: 'Chứng trạng (症狀)', vi: 'Xuất hiện triệu chứng bệnh', pair: '↔ 증상이 완화되다', exKr: '감기 증상이 나타나면 충분히 쉬어야 한다.', exVi: 'Nếu xuất hiện triệu chứng cảm cần nghỉ ngơi đầy đủ.', tone: 'peach' },
      { id: 'v05-2', day: 'DAY 13 · Y TẾ', kr: '건강 검진', hanja: 'Kiện khang kiểm chẩn', vi: 'Khám sức khỏe định kỳ', pair: 'Cụm: 조기 발견', exKr: '정기적인 건강 검진으로 질병을 조기 발견한다.', exVi: 'Phát hiện sớm bệnh tật qua khám sức khỏe định kỳ.', tone: 'sage' },
      { id: 'v05-3', day: 'DAY 13 · Y TẾ', kr: '복용하다', hanja: 'Phục dụng (服用)', vi: 'Uống thuốc (văn viết trang trọng)', pair: 'Cụm: 처방전에 따라', exKr: '식후 30분에 처방받은 약을 복용하세요.', exVi: 'Hãy uống thuốc theo đơn sau bữa ăn 30 phút.', tone: 'sky' },
      { id: 'v05-4', day: 'DAY 13 · Y TẾ', kr: '부작용', hanja: 'Phó tác dụng (副作用)', vi: 'Tác dụng phụ (thuốc / chính sách)', pair: 'Dùng cả Y tế & Câu 54!', exKr: '약을 남용하면 심각한 부작용이 생길 수 있다.', exVi: 'Lạm dụng thuốc có thể gây tác dụng phụ nghiêm trọng.', tone: 'honey' },
      { id: 'v05-5', day: 'DAY 13 · Y TẾ', kr: '악화되다', hanja: 'Ác hóa (惡化)', vi: 'Trở nên tồi tệ / Bệnh trở nặng', pair: '↔ 호전되다 (khá lên)', exKr: '제때 치료하지 않아 병세가 악화되었다.', exVi: 'Không điều trị kịp thời khiến bệnh trở nặng.', tone: 'peach' },
      { id: 'v05-6', day: 'DAY 14 · MIỄN DỊCH', kr: '면역력을 높이다', hanja: 'Miễn dịch lực', vi: 'Nâng cao sức đề kháng miễn dịch', pair: '↔ 면역력이 떨어지다', exKr: '규칙적인 운동은 면역력을 높이는 데 좋다.', exVi: 'Tập thể dục đều đặn rất tốt để nâng cao miễn dịch.', tone: 'sage' },
      { id: 'v05-7', day: 'DAY 14 · MIỄN DỊCH', kr: '숙면을 취하다', hanja: 'Thục miên (熟眠)', vi: 'Ngủ ngon, ngủ sâu giấc', pair: '↔ 불면증 (mất ngủ)', exKr: '잠들기 전 스마트폰을 보지 않아야 숙면을 취한다.', exVi: 'Không xem điện thoại trước khi ngủ mới ngủ sâu được.', tone: 'lav' },
      { id: 'v05-8', day: 'DAY 14 · MIỄN DỊCH', kr: '만성 피로', hanja: 'Mạn tính bì lao', vi: 'Mệt mỏi mãn tính kéo dài', pair: '≈ 수면 부족', exKr: '과로와 수면 부족이 만성 피로의 원인이다.', exVi: 'Làm việc quá sức và thiếu ngủ là nguyên nhân mệt mãn tính.', tone: 'honey' },
      { id: 'v05-9', day: 'DAY 14 · MIỄN DỊCH', kr: '예방 접종', hanja: 'Dự phòng tiếp chủng', vi: 'Tiêm vắc-xin phòng bệnh', pair: 'Cụm: 질병을 예방하다', exKr: '겨울이 오기 전에 독감 예방 접종을 맞았다.', exVi: 'Tôi đã tiêm vắc-xin cúm trước khi mùa đông tới.', tone: 'sky' },
      { id: 'v05-10', day: 'DAY 15 · TINH THẦN', kr: '스트레스를 해소하다', hanja: 'Giải tiêu (解消)', vi: 'Giải tỏa căng thẳng áp lực', pair: '≈ 스트레스를 풀다', exKr: '가벼운 산책으로 스트레스를 해소한다.', exVi: 'Tôi giải tỏa căng thẳng bằng việc đi dạo nhẹ.', tone: 'sage' },
      { id: 'v05-11', day: 'DAY 15 · TINH THẦN', kr: '체력을 기르다', hanja: 'Thể lực (體力)', vi: 'Rèn luyện, nâng cao thể lực', pair: '≈ 체력을 유지하다', exKr: '매일 아침 조깅을 하며 체력을 기르고 있다.', exVi: 'Tôi chạy bộ mỗi sáng để rèn luyện thể lực.', tone: 'peach' },
      { id: 'v05-12', day: 'DAY 15 · TINH THẦN', kr: '여가 시간', hanja: 'Dư hạ thời gian', vi: 'Thời gian rảnh rỗi, giải trí', pair: 'Cụm: 여가를 활용하다', exKr: '주말 여가 시간을 활용해 취미를 즐긴다.', exVi: 'Tôi tận dụng thời gian rảnh cuối tuần theo đuổi sở thích.', tone: 'lav' },
    ],

    'vocab-06': [
      { id: 'v06-1', day: 'DAY 16 · MÔI TRƯỜNG', kr: '지구 온난화', hanja: 'Địa cầu ôn noãn hóa', vi: 'Sự nóng lên toàn cầu', pair: 'Cụm: 온실가스 배출', exKr: '지구 온난화로 이상 기후가 잦아지고 있다.', exVi: 'Biến đổi nóng toàn cầu làm khí hậu cực đoan xảy ra thường xuyên.', tone: 'peach' },
      { id: 'v06-2', day: 'DAY 16 · MÔI TRƯỜNG', kr: '미세먼지', hanja: 'Vi tế phấn trần', vi: 'Bụi mịn trong không khí', pair: '≈ 대기 오염', exKr: '미세먼지 농도가 짙으니 마스크를 착용하세요.', exVi: 'Nồng độ bụi mịn dày đặc nên hãy đeo khẩu trang.', tone: 'honey' },
      { id: 'v06-3', day: 'DAY 16 · MÔI TRƯỜNG', kr: '생태계 파괴', hanja: 'Sinh thái hệ phá hoại', vi: 'Phá hủy hệ sinh thái tự nhiên', pair: 'Cụm: 멸종 위기', exKr: '무분별한 개발은 생태계 파괴로 이어진다.', exVi: 'Phát triển bừa bãi dẫn đến phá hủy hệ sinh thái.', tone: 'peach' },
      { id: 'v06-4', day: 'DAY 16 · MÔI TRƯỜNG', kr: '일회용품', hanja: 'Nhất hồi dụng phẩm', vi: 'Đồ dùng một lần (ly/ống hút nhựa)', pair: 'Cụm: 사용을 줄이다', exKr: '카페에서 일회용품 대신 텀블러를 사용한다.', exVi: 'Ở quán cà phê tôi dùng bình cá nhân thay đồ 1 lần.', tone: 'sage' },
      { id: 'v06-5', day: 'DAY 16 · MÔI TRƯỜNG', kr: '분리배출', hanja: 'Phân ly bài xuất', vi: 'Phân loại rác thải đúng quy định', pair: '→ 재활용 (tái chế)', exKr: '자원 재활용을 위해 분리배출을 철저히 해야 한다.', exVi: 'Phải phân loại rác triệt để để tái chế tài nguyên.', tone: 'sage' },
      { id: 'v06-6', day: 'DAY 16 · MÔI TRƯỜNG', kr: '친환경', hanja: 'Thân hoàn cảnh', vi: 'Thân thiện với môi trường', pair: 'Cụm: 친환경 제품', exKr: '친환경 에너지 개발에 투자가 확대되고 있다.', exVi: 'Đầu tư phát triển năng lượng thân thiện môi trường đang mở rộng.', tone: 'sky' },
      { id: 'v06-7', day: 'DAY 16 · MÔI TRƯỜNG', kr: '지속 가능한 발전', hanja: 'Trì tục khả năng phát triển', vi: 'Phát triển bền vững (Từ tủ Câu 54)', pair: 'Môi trường & Kinh tế', exKr: '미래 세대를 위해 지속 가능한 발전을 추구해야 한다.', exVi: 'Cần theo đuổi phát triển bền vững cho thế hệ tương lai.', tone: 'lav' },
      { id: 'v06-8', day: 'DAY 17 · THỜI TIẾT', kr: '일교차가 크다', hanja: 'Nhật giao sai (日較差)', vi: 'Chênh lệch nhiệt độ ngày đêm lớn', pair: 'Nghe dự báo thời tiết', exKr: '환절기에는 일교차가 커서 감기에 걸리기 쉽다.', exVi: 'Lúc giao mùa biên độ nhiệt lớn nên rất dễ bị cảm.', tone: 'honey' },
      { id: 'v06-9', day: 'DAY 17 · THỜI TIẾT', kr: '폭염 / 한파', hanja: 'Bạo viêm / Hàn ba', vi: 'Nắng nóng gay gắt / Rét đậm', pair: '≈ 폭우 · 가뭄', exKr: '올여름 기록적인 폭염이 계속되었다.', exVi: 'Mùa hè năm nay đợt nắng nóng kỷ lục kéo dài liên tục.', tone: 'peach' },
      { id: 'v06-10', day: 'DAY 18 · GIAO THÔNG', kr: '교통 체증', hanja: 'Giao thông trệ chứng', vi: 'Tắc nghẽn giao thông, kẹt xe', pair: '≈ 교통 혼잡', exKr: '출퇴근 시간대 교통 체증을 완화할 대책이 필요하다.', exVi: 'Cần đối sách giảm ùn tắc giao thông giờ cao điểm.', tone: 'sky' },
      { id: 'v06-11', day: 'DAY 18 · GIAO THÔNG', kr: '대중교통', hanja: 'Đại chúng giao thông', vi: 'Phương tiện giao thông công cộng', pair: '↔ 자가용 (xe cá nhân)', exKr: '대중교통을 이용하면 환경 보호에 도움이 된다.', exVi: 'Dùng giao thông công cộng giúp ích cho bảo vệ môi trường.', tone: 'sage' },
      { id: 'v06-12', day: 'DAY 18 · ĐÔ THỊ', kr: '녹지 공간', hanja: 'Lục địa không gian', vi: 'Không gian cây xanh đô thị', pair: '↔ 도시화 (đô thị hóa)', exKr: '도심 속 녹지 공간을 확충하려는 노력이 늘고 있다.', exVi: 'Nỗ lực mở rộng không gian cây xanh giữa đô thị đang tăng.', tone: 'lav' },
    ],

    'vocab-07': [
      { id: 'v07-1', day: 'DAY 19 · DI SẢN', kr: '보존하다', hanja: 'Bảo tồn (保存)', vi: 'Bảo tồn, giữ gìn nguyên vẹn', pair: 'Cặp: 보존과 계승', exKr: '문화유산을 원형 그대로 보존해야 한다.', exVi: 'Phải bảo tồn di sản văn hóa nguyên trạng.', tone: 'sage' },
      { id: 'v07-2', day: 'DAY 19 · DI SẢN', kr: '계승하다', hanja: 'Kế thừa (繼承)', vi: 'Kế thừa, tiếp nối truyền thống', pair: 'Cụm: 전통을 계승하다', exKr: '조상의 전통을 현대적으로 계승하고 있다.', exVi: 'Đang kế thừa truyền thống cha ông theo cách hiện đại.', tone: 'honey' },
      { id: 'v07-3', day: 'DAY 19 · DI SẢN', kr: '복원하다', hanja: 'Phục nguyên (復元)', vi: 'Phục dựng, khôi phục như ban đầu', pair: '≈ 발굴하다 (khai quật)', exKr: '훼손된 문화재를 정밀하게 복원하였다.', exVi: 'Đã phục dựng tỉ mỉ di sản văn hóa bị hư hại.', tone: 'peach' },
      { id: 'v07-4', day: 'DAY 19 · DI SẢN', kr: '고유하다', hanja: 'Cố hữu (固有)', vi: 'Độc đáo, vốn có riêng biệt', pair: '≈ 독창적이다 (sáng tạo)', exKr: '각 나라는 고유한 풍습과 역사를 지닌다.', exVi: 'Mỗi quốc gia mang phong tục và lịch sử riêng biệt.', tone: 'lav' },
      { id: 'v07-5', day: 'DAY 20 · NGHỆ THUẬT', kr: '감상하다', hanja: 'Cảm thưởng (鑑賞)', vi: 'Thưởng thức, cảm thụ tác phẩm', pair: 'Nhạc, tranh, phim, thơ', exKr: '미술관에서 유명 화가의 작품을 감상했다.', exVi: 'Tôi thưởng thức tác phẩm họa sĩ nổi tiếng tại bảo tàng.', tone: 'sky' },
      { id: 'v07-6', day: 'DAY 20 · NGHỆ THUẬT', kr: '관람하다', hanja: 'Quan lãm (觀覽)', vi: 'Xem triển lãm, biểu diễn trực tiếp', pair: 'Cụm: 전시회/공연을 관람', exKr: '주말에 가족과 함께 뮤지컬 공연을 관람했다.', exVi: 'Cuối tuần tôi cùng gia đình đi xem buổi diễn nhạc kịch.', tone: 'sage' },
      { id: 'v07-7', day: 'DAY 20 · NGHỆ THUẬT', kr: '여운이 남다', hanja: 'Dư vận (餘韻)', vi: 'Để lại dư âm lắng đọng sâu sắc', pair: 'Đọc văn học / phim ảnh', exKr: '엔딩 장면이 오랫동안 깊은 여운을 남겼다.', exVi: 'Cảnh kết phim để lại dư âm sâu lắng rất lâu.', tone: 'lav' },
      { id: 'v07-8', day: 'DAY 20 · HALLYU', kr: '대중문화', hanja: 'Đại chúng văn hóa', vi: 'Văn hóa đại chúng', pair: '≈ 한류 열풍 (cơn sốt Hallyu)', exKr: '한국의 대중문화가 전 세계적으로 사랑받고 있다.', exVi: 'Văn hóa đại chúng Hàn Quốc được yêu mến toàn cầu.', tone: 'peach' },
      { id: 'v07-9', day: 'DAY 21 · ĐA VĂN HÓA', kr: '편견', hanja: 'Thiên kiến (偏見)', vi: 'Định kiến, thành kiến phiến diện', pair: '≈ 고정관념 (khuôn mẫu)', exKr: '타문화에 대한 편견을 버리는 것이 중요하다.', exVi: 'Việc bỏ đi định kiến với văn hóa khác rất quan trọng.', tone: 'honey' },
      { id: 'v07-10', day: 'DAY 21 · ĐA VĂN HÓA', kr: '다양성을 존중하다', hanja: 'Đa dạng tính tôn trọng', vi: 'Tôn trọng sự đa dạng', pair: 'Cụm tủ Câu 54!', exKr: '다문화 사회에서는 문화적 다양성을 존중해야 한다.', exVi: 'Trong xã hội đa văn hóa cần tôn trọng sự đa dạng văn hóa.', tone: 'sage' },
      { id: 'v07-11', day: 'DAY 21 · ĐA VĂN HÓA', kr: '문화 교류', hanja: 'Văn hóa giao lưu', vi: 'Giao lưu văn hóa giữa các nước', pair: 'Cụm: 교류가 활발하다', exKr: '양국 간의 문화 교류가 더욱 활발해지고 있다.', exVi: 'Giao lưu văn hóa hai nước ngày càng sôi nổi hơn.', tone: 'sky' },
      { id: 'v07-12', day: 'DAY 21 · ĐA VĂN HÓA', kr: '적응하다', hanja: 'Thích ứng (適應)', vi: 'Thích nghi với môi trường mới', pair: 'Cụm: 새로운 환경에 적응', exKr: '외국인들이 한국 생활에 잘 적응하도록 지원한다.', exVi: 'Hỗ trợ người nước ngoài thích nghi tốt với đời sống Hàn Quốc.', tone: 'peach' },
    ],

    'vocab-08': [
      { id: 'v08-1', day: 'DAY 22 · CÔNG NGHỆ', kr: '순기능 / 역기능', hanja: 'Thuận cơ năng / Nghịch cơ năng', vi: 'Mặt tích cực / Mặt tiêu cực (tác hại)', pair: 'Cặp đắt giá nhất Câu 54!', exKr: '인공지능 기술의 순기능과 역기능을 함께 살펴야 한다.', exVi: 'Cần xem xét cả mặt tích cực lẫn tiêu cực của công nghệ AI.', tone: 'sage' },
      { id: 'v08-2', day: 'DAY 22 · CÔNG NGHỆ', kr: '대체하다', hanja: 'Đại thế (代替)', vi: 'Thay thế (công việc, nguồn lực)', pair: 'AI가 일자리를 대체하다', exKr: '단순 반복 업무는 인공지능이 대체할 가능성이 크다.', exVi: 'Công việc lặp lại đơn giản rất có thể bị AI thay thế.', tone: 'peach' },
      { id: 'v08-3', day: 'DAY 22 · CÔNG NGHỆ', kr: '개인정보 유출', hanja: 'Cá nhân tình báo lưu xuất', vi: 'Rò rỉ thông tin cá nhân', pair: '≈ 사생활 침해', exKr: '개인정보 유출을 막기 위해 보안을 강화해야 한다.', exVi: 'Phải tăng cường bảo mật để ngăn rò rỉ dữ liệu cá nhân.', tone: 'honey' },
      { id: 'v08-4', day: 'DAY 22 · CÔNG NGHỆ', kr: '디지털 격차', hanja: 'Digital cách sai (格差)', vi: 'Khoảng cách tiếp cận công nghệ số', pair: 'Cụm: 격차를 해소하다', exKr: '고령층의 디지털 격차를 해소하기 위한 교육이 필요하다.', exVi: 'Cần đào tạo để thu hẹp khoảng cách số ở người cao tuổi.', tone: 'lav' },
      { id: 'v08-5', day: 'DAY 22 · CÔNG NGHỆ', kr: '상용화되다', hanja: 'Thương dụng hóa', vi: 'Được thương mại hóa rộng rãi', pair: 'Cụm: 자율주행차 상용화', exKr: '몇 년 안에 자율주행 기술이 상용화될 전망이다.', exVi: 'Dự báo công nghệ xe tự lái sẽ thương mại hóa trong vài năm tới.', tone: 'sky' },
      { id: 'v08-6', day: 'DAY 23 · TRUYỀN THÔNG', kr: '허위 정보', hanja: 'Hư ngụy tình báo', vi: 'Thông tin sai lệch, tin giả', pair: '≈ 가짜 뉴스', exKr: 'SNS를 통해 허위 정보가 빠르게 확산되고 있다.', exVi: 'Thông tin sai lệch đang lan truyền nhanh qua mạng xã hội.', tone: 'peach' },
      { id: 'v08-7', day: 'DAY 23 · TRUYỀN THÔNG', kr: '확산되다', hanja: 'Khuếch tán (擴散)', vi: 'Lan truyền, lan rộng nhanh chóng', pair: '≈ 파급력이 크다', exKr: '올바른 소비 문화가 사회 전반으로 확산되었다.', exVi: 'Văn hóa tiêu dùng đúng đắn đã lan rộng toàn xã hội.', tone: 'sage' },
      { id: 'v08-8', day: 'DAY 23 · TRUYỀN THÔNG', kr: '비판적으로 수용하다', hanja: 'Phê phán · Thụ dung', vi: 'Tiếp nhận có tư duy phản biện', pair: 'Cụm vàng Câu 54!', exKr: '언론 보도를 무조건 믿지 말고 비판적으로 수용해야 한다.', exVi: 'Đừng tin mù quáng báo chí mà phải tiếp nhận có phản biện.', tone: 'lav' },
      { id: 'v08-9', day: 'DAY 23 · TRUYỀN THÔNG', kr: '객관적이다', hanja: 'Khách quan (客觀)', vi: 'Khách quan, công tâm', pair: '↔ 주관적이다 (chủ quan)', exKr: '기자는 객관적인 시각으로 사실을 보도해야 한다.', exVi: 'Nhà báo phải đưa tin sự thật với góc nhìn khách quan.', tone: 'sky' },
      { id: 'v08-10', day: 'DAY 24 · NGHIÊN CỨU', kr: '가설을 세우다', hanja: 'Giả thuyết (假說)', vi: 'Đặt ra giả thuyết khoa học', pair: '→ 실험 → 결과 도출', exKr: '연구팀은 가설을 세우고 3년간 실험을 진행했다.', exVi: 'Nhóm nghiên cứu đặt giả thuyết và thí nghiệm suốt 3 năm.', tone: 'honey' },
      { id: 'v08-11', day: 'DAY 24 · NGHIÊN CỨU', kr: '입증하다', hanja: 'Lập chứng (立證)', vi: 'Chứng minh rõ ràng bằng bằng chứng', pair: '≈ 증명하다', exKr: '임상 시험을 통해 신약의 효과를 입증하였다.', exVi: 'Đã chứng minh hiệu quả thuốc mới qua thử nghiệm lâm sàng.', tone: 'sage' },
      { id: 'v08-12', day: 'DAY 24 · NGHIÊN CỨU', kr: '신뢰성', hanja: 'Tín lại tính (信賴性)', vi: 'Độ tin cậy (dữ liệu, nguồn tin)', pair: '≈ 정확도 (độ chính xác)', exKr: '통계 자료의 신뢰성을 먼저 검증해야 한다.', exVi: 'Phải kiểm chứng độ tin cậy của dữ liệu thống kê trước tiên.', tone: 'peach' },
    ],

    'vocab-09': [
      { id: 'v09-1', day: 'DAY 25 · DÂN SỐ', kr: '저출산 · 고령화', hanja: 'Đê xuất sản · Cao linh hóa', vi: 'Tỷ lệ sinh thấp · Già hóa dân số', pair: 'Cụm: 현상이 심화되다', exKr: '저출산·고령화 문제는 국가적 과제로 떠올랐다.', exVi: 'Vấn đề sinh thấp - già hóa nổi lên thành bài toán quốc gia.', tone: 'peach' },
      { id: 'v09-2', day: 'DAY 25 · DÂN SỐ', kr: '1인 가구', hanja: 'Nhất nhân gia hộ', vi: 'Hộ gia đình 1 người (độc thân)', pair: 'Chủ đề tủ Câu 53!', exKr: '1인 가구 증가로 소형 주택 수요가 늘었다.', exVi: 'Hộ 1 người tăng kéo theo nhu cầu nhà cỡ nhỏ tăng.', tone: 'sky' },
      { id: 'v09-3', day: 'DAY 25 · XÃ HỘI', kr: '양극화', hanja: 'Lưỡng cực hóa (兩極化)', vi: 'Phân hóa hai cực (giàu - nghèo)', pair: '≈ 빈부 격차', exKr: '소득 양극화를 완화하기 위한 복지 정책이 필요하다.', exVi: 'Cần chính sách phúc lợi để giảm phân hóa thu nhập.', tone: 'honey' },
      { id: 'v09-4', day: 'DAY 25 · XÃ HỘI', kr: '사회적 약자', hanja: 'Xã hội đích nhược giả', vi: 'Nhóm người yếu thế trong xã hội', pair: 'Cụm: 약자를 보호하다', exKr: '사회적 약자를 배려하는 제도가 확대되어야 한다.', exVi: 'Cần mở rộng chế độ quan tâm bảo vệ nhóm yếu thế.', tone: 'sage' },
      { id: 'v09-5', day: 'DAY 26 · CHÍNH SÁCH', kr: '대책을 마련하다', hanja: 'Đối sách (對策)', vi: 'Đề ra, chuẩn bị đối sách giải quyết', pair: 'Cụm vàng Câu 54!', exKr: '정부는 실효성 있는 대책을 시급히 마련해야 한다.', exVi: 'Chính phủ cần khẩn trương lập đối sách thực chất.', tone: 'lav' },
      { id: 'v09-6', day: 'DAY 26 · CHÍNH SÁCH', kr: '규제를 강화하다', hanja: 'Quy chế cường hóa', vi: 'Siết chặt quy định quản lý', pair: '↔ 규제를 완화하다 (nới lỏng)', exKr: '환경 오염 기업에 대한 규제를 강화하였다.', exVi: 'Đã siết chặt quy định với doanh nghiệp gây ô nhiễm.', tone: 'peach' },
      { id: 'v09-7', day: 'DAY 26 · CHÍNH SÁCH', kr: '제도를 개선하다', hanja: 'Chế độ cải thiện', vi: 'Cải thiện, sửa đổi hoàn thiện chế độ', pair: '≈ 보완하다 (bổ sung)', exKr: '현실에 맞지 않는 낡은 제도를 개선해야 한다.', exVi: 'Cần cải thiện các chế độ lỗi thời không hợp thực tế.', tone: 'sage' },
      { id: 'v09-8', day: 'DAY 26 · DƯ LUẬN', kr: '찬반 논란', hanja: 'Tán phản luận nan', vi: 'Tranh cãi giữa phe ủng hộ & phản đối', pair: 'Cụm: 여론 (dư luận)', exKr: '새로운 법안을 두고 찬반 논란이 뜨겁다.', exVi: 'Tranh cãi ủng hộ - phản đối về dự luật mới rất gay gắt.', tone: 'honey' },
      { id: 'v09-9', day: 'DAY 26 · DƯ LUẬN', kr: '사회적 합의', hanja: 'Xã hội đích hợp ý', vi: 'Sự đồng thuận xã hội', pair: 'Cụm: 합의를 이끌어 내다', exKr: '갈등을 줄이려면 충분한 사회적 합의가 필요하다.', exVi: 'Để giảm xung đột cần đủ sự đồng thuận xã hội.', tone: 'sky' },
      { id: 'v09-10', day: 'DAY 27 · PHÁP LUẬT', kr: '법을 준수하다', hanja: 'Pháp tuân thủ (遵守)', vi: 'Tuân thủ pháp luật', pair: '↔ 법을 위반하다 (vi phạm)', exKr: '모든 시민은 교통 법규를 철저히 준수해야 한다.', exVi: 'Mọi công dân phải tuân thủ nghiêm luật giao thông.', tone: 'sage' },
      { id: 'v09-11', day: 'DAY 27 · PHÁP LUẬT', kr: '권리와 의무', hanja: 'Quyền lợi · Nghĩa vụ', vi: 'Quyền lợi và nghĩa vụ', pair: 'Cặp khái niệm cơ bản', exKr: '권리를 주장하는 만큼 의무도 다해야 한다.', exVi: 'Đòi hỏi quyền lợi bao nhiêu cũng phải tròn nghĩa vụ bấy nhiêu.', tone: 'lav' },
      { id: 'v09-12', day: 'DAY 27 · PHÁP LUẬT', kr: '공익 / 사익', hanja: 'Công ích / Tư ích', vi: 'Lợi ích công cộng / Lợi ích cá nhân', pair: 'Cặp trái nghĩa báo chí', exKr: '개인의 사익보다 공익을 우선시해야 한다.', exVi: 'Cần đặt lợi ích công cộng lên trên lợi ích cá nhân.', tone: 'peach' },
    ],

    'vocab-10': [
      { id: 'v10-1', day: 'DAY 28 · HÁN-HÀN', kr: '비대면', hanja: 'Phi đối diện (非對面)', vi: 'Không gặp mặt trực tiếp, online', pair: 'Tiền tố 비(非) = không', exKr: '비대면 서비스가 일상 속에 자리 잡았다.', exVi: 'Dịch vụ không tiếp xúc đã định hình trong đời sống.', tone: 'sky' },
      { id: 'v10-2', day: 'DAY 28 · HÁN-HÀN', kr: '재발 방지', hanja: 'Tái phát phòng chỉ', vi: 'Phòng ngừa tái diễn sự cố', pair: 'Tiền tố 재(再) = lại', exKr: '사고의 원인을 분석해 재발 방지 대책을 세웠다.', exVi: 'Phân tích nguyên nhân tai nạn để lập kế hoạch chống tái diễn.', tone: 'sage' },
      { id: 'v10-3', day: 'DAY 28 · HÁN-HÀN', kr: '과소비', hanja: 'Quá tiêu phí (過消費)', vi: 'Tiêu dùng quá mức, phung phí', pair: 'Tiền tố 과(過) = quá', exKr: '과소비를 자제하고 계획적으로 지출해야 한다.', exVi: 'Cần tiết chế tiêu xài quá độ và chi tiêu có kế hoạch.', tone: 'peach' },
      { id: 'v10-4', day: 'DAY 29 · PHÓ TỪ', kr: '도저히', hanja: 'Phó từ + Phủ định!', vi: 'Không tài nào, tuyệt đối không thể', pair: '≈ 전혀 · 결코 (+ 못/안)', exKr: '너무 복잡해서 도저히 이해할 수 없었다.', exVi: 'Phức tạp quá nên không tài nào hiểu nổi.', tone: 'honey' },
      { id: 'v10-5', day: 'DAY 29 · PHÓ TỪ', kr: '오히려', hanja: 'Phó từ lật ý Đọc!', vi: 'Trái lại, ngược lại (bất ngờ)', pair: 'Hay ra Câu 19–22 Đọc', exKr: '무리하게 운동하면 오히려 건강을 해칠 수 있다.', exVi: 'Tập quá sức thì trái lại còn gây hại sức khỏe.', tone: 'lav' },
      { id: 'v10-6', day: 'DAY 29 · PHÓ TỪ', kr: '하마터면', hanja: 'Phó từ + -(으)ㄹ 뻔!', vi: 'Suýt chút nữa thì', pair: 'Đi cặp -(으)ㄹ 뻔했다', exKr: '하마터면 중요한 약속을 잊어버릴 뻔했다.', exVi: 'Suýt chút nữa thì tôi quên mất cuộc hẹn quan trọng.', tone: 'peach' },
      { id: 'v10-7', day: 'DAY 30 · THÀNH NGỮ', kr: '발이 넓다', hanja: 'Nghĩa đen: Chân rộng', vi: 'Quan hệ rộng rãi, quen biết nhiều', pair: 'Thành ngữ tủ TOPIK II', exKr: '민수 씨는 발이 넓어서 모르는 사람이 없다.', exVi: 'Minsu quan hệ rất rộng nên không ai là không biết.', tone: 'sage' },
      { id: 'v10-8', day: 'DAY 30 · THÀNH NGỮ', kr: '눈이 높다', hanja: 'Nghĩa đen: Mắt cao', vi: 'Kén chọn, tiêu chuẩn chọn lựa cao', pair: 'Thành ngữ tủ TOPIK II', exKr: '눈이 높아서 마음에 드는 집을 찾기 어렵다.', exVi: 'Kén chọn quá nên khó tìm được căn nhà ưng ý.', tone: 'sky' },
      { id: 'v10-9', day: 'DAY 30 · THÀNH NGỮ', kr: '귀가 얇다', hanja: 'Nghĩa đen: Tai mỏng', vi: 'Cả tin, dễ bị lung lay theo người khác', pair: 'Thành ngữ tủ TOPIK II', exKr: '귀가 얇아서 남의 말에 쉽게 흔들린다.', exVi: 'Cả tin nên rất dễ bị dao động bởi lời người khác.', tone: 'honey' },
      { id: 'v10-10', day: 'DAY 30 · THÀNH NGỮ', kr: '입이 무겁다', hanja: 'Nghĩa đen: Miệng nặng', vi: 'Kín miệng, giỏi giữ bí mật', pair: '↔ 입이 가볍다 (lẻo mép)', exKr: '그 친구는 입이 무거워서 비밀을 믿고 맡긴다.', exVi: 'Bạn ấy kín miệng nên tôi yên tâm kể bí mật.', tone: 'lav' },
      { id: 'v10-11', day: 'DAY 30 · THÀNH NGỮ', kr: '한눈을 팔다', hanja: 'Nghĩa đen: Bán 1 mắt', vi: 'Lơ đãng, mất tập trung', pair: 'Thành ngữ hay ra Nghe', exKr: '운전할 때 한눈을 팔면 큰 사고로 이어진다.', exVi: 'Khi lái xe mà lơ đãng dễ dẫn tới tai nạn lớn.', tone: 'peach' },
      { id: 'v10-12', day: 'DAY 30 · TỤC NGỮ', kr: '티끌 모아 태산', hanja: 'Tích tiểu thành đại', vi: 'Góp nhỏ thành lớn (kiên trì/tiết kiệm)', pair: 'Tục ngữ tủ Câu 54!', exKr: '티끌 모아 태산이라는 말처럼 매일 조금씩 공부하자.', exVi: 'Như câu tích tiểu thành đại, hãy học mỗi ngày một chút.', tone: 'sage' },
    ],
  };

  function readKnownSet() {
    try {
      const arr = JSON.parse(localStorage.getItem(STORAGE_KNOWN) || '[]');
      return new Set(Array.isArray(arr) ? arr : []);
    } catch {
      return new Set();
    }
  }

  function saveKnownSet(set) {
    try {
      localStorage.setItem(STORAGE_KNOWN, JSON.stringify(Array.from(set)));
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
      const utter = new SpeechSynthesisUtterance(text.replace(/\s*\/\s*/g, ', '));
      utter.lang = 'ko-KR';
      utter.rate = 0.92;
      window.speechSynthesis.speak(utter);
    } catch {}
  }

  function escapeHtml(s) {
    return String(s || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function mountVocabStudio() {
    const host = document.getElementById('vocabFlashcardStudio');
    if (!host) return;
    const lessonId = document.body.dataset.lessonId || '';
    const baseCards = DECKS[lessonId];
    if (!baseCards || !baseCards.length) return;

    let mode = 'deck'; // 'deck' | 'wall' | 'quiz'
    let filterUnknown = false;
    let cardsOrder = baseCards.slice();
    let idx = 0;
    let isFlipped = false;
    let openTiles = new Set();

    // Quiz state
    let quizList = [];
    let quizIdx = 0;
    let quizScore = 0;
    let quizAnswered = false;
    let quizPicked = -1;
    let quizOptions = [];

    function getActiveCards() {
      const known = readKnownSet();
      const list = filterUnknown ? cardsOrder.filter((c) => !known.has(c.id)) : cardsOrder;
      return list;
    }

    function buildQuizQuestion() {
      if (quizIdx >= quizList.length) return;
      const target = quizList[quizIdx];
      const distractors = shuffleArray(baseCards.filter((c) => c.id !== target.id)).slice(0, 3);
      quizOptions = shuffleArray([target, ...distractors]);
      quizAnswered = false;
      quizPicked = -1;
    }

    function startQuiz() {
      quizList = shuffleArray(baseCards).slice(0, Math.min(6, baseCards.length));
      quizIdx = 0;
      quizScore = 0;
      buildQuizQuestion();
    }

    function render() {
      const known = readKnownSet();
      const knownCount = baseCards.filter((c) => known.has(c.id)).length;
      const activeList = getActiveCards();
      if (idx >= activeList.length) idx = Math.max(0, activeList.length - 1);

      let bodyHtml = '';

      if (mode === 'deck') {
        if (activeList.length === 0) {
          bodyHtml = `
            <div style="text-align:center;padding:34px 16px;">
              <div style="font-size:40px;margin-bottom:8px;">🎉</div>
              <strong style="display:block;font-size:17px;color:var(--text-strong);margin-bottom:6px;">Tuyệt vời! Bạn đã thuộc 100% thẻ từ vựng chặng này!</strong>
              <p style="margin:0 0 16px;color:var(--text-muted);font-size:14px;">Chuyển sang chế độ Trắc nghiệm nhanh để kiểm tra phản xạ hoặc tắt bộ lọc để ôn lại toàn bộ.</p>
              <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
                <button type="button" class="btn btn-primary" data-vc-mode="quiz">⚡ Làm Trắc nghiệm nhanh</button>
                <button type="button" class="btn btn-secondary" data-vc-filter-off>Xem lại tất cả ${baseCards.length} thẻ</button>
              </div>
            </div>`;
        } else {
          const card = activeList[idx];
          const isKnown = known.has(card.id);
          bodyHtml = `
            <div class="vc-deck-wrap">
              <div class="vc-scene" id="vcFlipScene" title="Bấm vào thẻ hoặc nhấn Space để lật">
                <div class="vc-card3d ${isFlipped ? 'is-flipped' : ''}">
                  <div class="vc-face vc-face-front">
                    <div class="vc-face-top">
                      <span class="vc-day-tag">${escapeHtml(card.day)}</span>
                      <button type="button" class="vc-tts-btn" data-vc-speak="${escapeHtml(card.kr)}" title="Nghe phát âm tiếng Hàn">🔊 Phát âm</button>
                    </div>
                    <div class="vc-word-center">
                      <div class="vc-kr-word">${escapeHtml(card.kr)}</div>
                      <span class="vc-hanja-hint">${escapeHtml(card.hanja)}</span>
                    </div>
                    <div class="vc-flip-hint">👆 Chạm vào thẻ (hoặc nhấn phím <code>Space</code>) để lật xem nghĩa &amp; ví dụ</div>
                  </div>

                  <div class="vc-face vc-face-back">
                    <div class="vc-face-top">
                      <span class="vc-day-tag" style="color:var(--emerald);">${escapeHtml(card.kr)}</span>
                      <button type="button" class="vc-tts-btn" data-vc-speak="${escapeHtml(card.exKr)}" title="Nghe đọc câu ví dụ">🔊 Đọc câu mẫu</button>
                    </div>
                    <div>
                      <div class="vc-meaning">${escapeHtml(card.vi)}</div>
                      <span class="vc-pair-chip">${escapeHtml(card.pair)}</span>
                      <div class="vc-example-box">
                        <div class="vc-example-kr">${escapeHtml(card.exKr)}</div>
                        <div class="vc-example-vi">${escapeHtml(card.exVi)}</div>
                      </div>
                    </div>
                    <div class="vc-flip-hint">Bấm lại để úp thẻ · Dùng <code>←</code> / <code>→</code> để chuyển thẻ</div>
                  </div>
                </div>
              </div>

              <div class="vc-deck-actions">
                <div class="vc-nav-group">
                  <button type="button" class="vc-mini-btn" data-vc-prev>← Trước</button>
                  <span class="vc-counter">${idx + 1} / ${activeList.length}</span>
                  <button type="button" class="vc-mini-btn" data-vc-next>Sau →</button>
                </div>
                <div class="vc-nav-group">
                  <button type="button" class="vc-review-btn" data-vc-mark="review">📌 Ôn lại sau</button>
                  <button type="button" class="vc-know-btn ${isKnown ? 'is-known' : ''}" data-vc-mark="known">${isKnown ? '✓ Đã thuộc từ này' : '✅ Đánh dấu đã thuộc'}</button>
                </div>
              </div>
            </div>`;
        }
      } else if (mode === 'wall') {
        const list = activeList.length ? activeList : baseCards;
        bodyHtml = `
          <p style="margin:0 0 14px;font-size:13.2px;color:var(--text-muted);">
            💡 Bấm vào từng thẻ màu pastel để mở rộng câu ví dụ thực chiến, hoặc bấm <strong>🔊</strong> để nghe phát âm tiếng Hàn bản ngữ.
          </p>
          <div class="vc-wall-grid">
            ${list
              .map((c) => {
                const isKnown = known.has(c.id);
                const isOpen = openTiles.has(c.id);
                return `
                  <div class="vc-tile tone-${c.tone} ${isKnown ? 'is-known' : ''} ${isOpen ? 'is-open' : ''}" data-vc-tile="${c.id}">
                    <div>
                      <div class="vc-tile-head">
                        <span style="font-size:10.5px;font-weight:800;color:var(--text-muted);letter-spacing:0.04em;">${escapeHtml(c.day)}</span>
                        <div style="display:flex;gap:5px;">
                          <button type="button" class="vc-tts-btn" style="padding:3px 8px;font-size:11.5px;" data-vc-speak="${escapeHtml(c.kr)}" aria-label="Phát âm">🔊</button>
                          <button type="button" class="vc-tts-btn" style="padding:3px 8px;font-size:11.5px;${isKnown ? 'background:var(--emerald);color:#fff;border-color:var(--emerald);' : ''}" data-vc-toggle-known="${c.id}" title="Đánh dấu đã thuộc">${isKnown ? '✓' : '○'}</button>
                        </div>
                      </div>
                      <div class="vc-tile-kr" style="margin-top:6px;">${escapeHtml(c.kr)}</div>
                      <div class="vc-tile-vi">${escapeHtml(c.vi)}</div>
                      <div class="vc-tile-sub">${escapeHtml(c.hanja)} · ${escapeHtml(c.pair)}</div>
                    </div>
                    <div class="vc-tile-ex">
                      <div class="vc-example-kr">${escapeHtml(c.exKr)}</div>
                      <div class="vc-example-vi">${escapeHtml(c.exVi)}</div>
                    </div>
                  </div>`;
              })
              .join('')}
          </div>`;
      } else {
        // Instant Active Recall Quiz Mode
        if (quizIdx >= quizList.length) {
          const pct = Math.round((quizScore / quizList.length) * 100);
          bodyHtml = `
            <div class="vc-quiz-box" style="text-align:center;padding:24px 10px;">
              <div style="font-size:44px;margin-bottom:8px;">${pct >= 80 ? '🏆' : '💪'}</div>
              <strong style="display:block;font-size:20px;color:var(--text-strong);margin-bottom:6px;">Kết quả: ${quizScore} / ${quizList.length} câu đúng (${pct}%)</strong>
              <p style="margin:0 0 18px;color:var(--text-muted);font-size:14px;">${pct >= 80 ? 'Phản xạ từ vựng rất tốt! Bạn sẵn sàng chuyển sang chặng tiếp theo.' : 'Hãy lật lại các thẻ chưa thuộc rồi làm thêm 1 lượt nữa nhé!'}</p>
              <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
                <button type="button" class="btn btn-primary" data-vc-quiz-restart>🔄 Luyện lượt mới</button>
                <button type="button" class="btn btn-secondary" data-vc-mode="deck">🎴 Quay lại Thẻ lật 3D</button>
              </div>
            </div>`;
        } else {
          const q = quizList[quizIdx];
          bodyHtml = `
            <div class="vc-quiz-box">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;font-size:13px;font-weight:700;color:var(--text-muted);">
                <span>Câu ${quizIdx + 1} / ${quizList.length}</span>
                <span style="color:var(--emerald);">Đúng: ${quizScore}</span>
              </div>
              <div class="vc-quiz-prompt">
                <div style="font-size:11.5px;font-weight:800;color:var(--amber);margin-bottom:6px;">CHỌN NGHĨA TIẾNG VIỆT ĐÚNG NHẤT</div>
                <div class="vc-kr-word" style="font-size:32px;margin-bottom:8px;">${escapeHtml(q.kr)}</div>
                <button type="button" class="vc-tts-btn" data-vc-speak="${escapeHtml(q.kr)}">🔊 Nghe phát âm</button>
              </div>
              <div class="vc-quiz-options">
                ${quizOptions
                  .map((opt, oIdx) => {
                    let cls = '';
                    if (quizAnswered) {
                      if (opt.id === q.id) cls = 'is-correct';
                      else if (oIdx === quizPicked) cls = 'is-wrong';
                    }
                    return `<button type="button" class="vc-opt-btn ${cls}" data-vc-opt="${oIdx}" ${quizAnswered ? 'disabled' : ''}>${oIdx + 1}. ${escapeHtml(opt.vi)}</button>`;
                  })
                  .join('')}
              </div>
              ${
                quizAnswered
                  ? `<div class="vc-example-box" style="margin-top:14px;">
                       <div class="vc-example-kr">${escapeHtml(q.exKr)}</div>
                       <div class="vc-example-vi">${escapeHtml(q.exVi)} · <strong>${escapeHtml(q.pair)}</strong></div>
                     </div>
                     <div style="text-align:right;margin-top:12px;">
                       <button type="button" class="btn btn-primary" data-vc-quiz-next>${quizIdx + 1 < quizList.length ? 'Câu tiếp theo →' : 'Xem kết quả →'}</button>
                     </div>`
                  : ''
              }
            </div>`;
        }
      }

      host.innerHTML = `
        <div class="vc-studio">
          <div class="vc-top">
            <div>
              <div class="vc-kicker">✨ THẺ HỌC TỪ VỰNG TƯƠNG TÁC · PHÁT ÂM HÀN BẢN NGỮ</div>
              <h3 class="vc-heading">Flashcards &amp; Luyện Phản xạ Từ vựng (${baseCards.length} từ cốt lõi)</h3>
            </div>
            <span class="vc-mastery-pill">✓ Đã thuộc ${knownCount}/${baseCards.length} từ</span>
          </div>

          <div class="vc-mode-tabs">
            <div class="vc-tabs-left">
              <button type="button" class="vc-mode-btn ${mode === 'deck' ? 'active' : ''}" data-vc-mode="deck">🎴 Thẻ lật 3D</button>
              <button type="button" class="vc-mode-btn ${mode === 'wall' ? 'active' : ''}" data-vc-mode="wall">🗂️ Lưới thẻ màu</button>
              <button type="button" class="vc-mode-btn ${mode === 'quiz' ? 'active' : ''}" data-vc-mode="quiz">⚡ Trắc nghiệm nhanh</button>
            </div>
            ${
              mode !== 'quiz'
                ? `<div class="vc-filter-row">
                     <button type="button" class="vc-mini-btn ${filterUnknown ? 'active' : ''}" data-vc-filter-toggle>${filterUnknown ? '🔍 Đang lọc: Chưa thuộc' : '🔍 Chỉ ôn từ chưa thuộc'}</button>
                     <button type="button" class="vc-mini-btn" data-vc-shuffle>🔀 Xáo trộn</button>
                   </div>`
                : ''
            }
          </div>

          <div class="vc-body">${bodyHtml}</div>
        </div>
      `;

      // Bind events
      host.querySelectorAll('[data-vc-mode]').forEach((btn) => {
        btn.addEventListener('click', () => {
          mode = btn.dataset.vcMode;
          isFlipped = false;
          if (mode === 'quiz') startQuiz();
          render();
        });
      });

      host.querySelectorAll('[data-vc-speak]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          speakKorean(btn.dataset.vcSpeak, btn);
        });
      });

      const scene = host.querySelector('#vcFlipScene');
      if (scene) {
        scene.addEventListener('click', () => {
          isFlipped = !isFlipped;
          const cardEl = scene.querySelector('.vc-card3d');
          if (cardEl) cardEl.classList.toggle('is-flipped', isFlipped);
        });
      }

      const prevBtn = host.querySelector('[data-vc-prev]');
      const nextBtn = host.querySelector('[data-vc-next]');
      if (prevBtn) {
        prevBtn.addEventListener('click', () => {
          idx = (idx - 1 + activeList.length) % activeList.length;
          isFlipped = false;
          render();
        });
      }
      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          idx = (idx + 1) % activeList.length;
          isFlipped = false;
          render();
        });
      }

      host.querySelectorAll('[data-vc-mark]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const card = activeList[idx];
          if (!card) return;
          const set = readKnownSet();
          if (btn.dataset.vcMark === 'known') {
            if (set.has(card.id)) set.delete(card.id);
            else {
              set.add(card.id);
              if (!filterUnknown && idx < activeList.length - 1) idx++;
            }
          } else {
            set.delete(card.id);
            if (activeList.length > 1) idx = (idx + 1) % activeList.length;
          }
          saveKnownSet(set);
          isFlipped = false;
          render();
        });
      });

      const filterToggle = host.querySelector('[data-vc-filter-toggle]');
      if (filterToggle) {
        filterToggle.addEventListener('click', () => {
          filterUnknown = !filterUnknown;
          idx = 0;
          isFlipped = false;
          render();
        });
      }
      const filterOff = host.querySelector('[data-vc-filter-off]');
      if (filterOff) {
        filterOff.addEventListener('click', () => {
          filterUnknown = false;
          idx = 0;
          render();
        });
      }

      const shuffleBtn = host.querySelector('[data-vc-shuffle]');
      if (shuffleBtn) {
        shuffleBtn.addEventListener('click', () => {
          cardsOrder = shuffleArray(cardsOrder);
          idx = 0;
          isFlipped = false;
          render();
        });
      }

      host.querySelectorAll('[data-vc-tile]').forEach((tile) => {
        tile.addEventListener('click', () => {
          const id = tile.dataset.vcTile;
          if (openTiles.has(id)) openTiles.delete(id);
          else openTiles.add(id);
          render();
        });
      });

      host.querySelectorAll('[data-vc-toggle-known]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const id = btn.dataset.vcToggleKnown;
          const set = readKnownSet();
          if (set.has(id)) set.delete(id);
          else set.add(id);
          saveKnownSet(set);
          render();
        });
      });

      host.querySelectorAll('[data-vc-opt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (quizAnswered) return;
          quizPicked = Number(btn.dataset.vcOpt);
          quizAnswered = true;
          const q = quizList[quizIdx];
          if (quizOptions[quizPicked] && quizOptions[quizPicked].id === q.id) {
            quizScore++;
            speakKorean(q.kr);
          }
          render();
        });
      });

      const quizNext = host.querySelector('[data-vc-quiz-next]');
      if (quizNext) {
        quizNext.addEventListener('click', () => {
          quizIdx++;
          buildQuizQuestion();
          render();
        });
      }
      const quizRestart = host.querySelector('[data-vc-quiz-restart]');
      if (quizRestart) {
        quizRestart.addEventListener('click', () => {
          startQuiz();
          render();
        });
      }
    }

    // Keyboard shortcuts when studying Deck mode (ignore when typing in inputs)
    document.addEventListener('keydown', (e) => {
      if (mode !== 'deck') return;
      const tag = (e.target && e.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      const activeList = getActiveCards();
      if (!activeList.length) return;
      if (e.code === 'Space' && !e.ctrlKey && !e.metaKey) {
        const rect = host.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          e.preventDefault();
          isFlipped = !isFlipped;
          const cardEl = host.querySelector('#vcFlipScene .vc-card3d');
          if (cardEl) cardEl.classList.toggle('is-flipped', isFlipped);
        }
      } else if (e.key.toLowerCase() === 'a' && !e.ctrlKey && !e.metaKey) {
        const card = activeList[idx];
        if (card) speakKorean(isFlipped ? card.exKr : card.kr);
      } else if (e.key === 'ArrowRight') {
        idx = (idx + 1) % activeList.length;
        isFlipped = false;
        render();
      } else if (e.key === 'ArrowLeft') {
        idx = (idx - 1 + activeList.length) % activeList.length;
        isFlipped = false;
        render();
      }
    });

    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountVocabStudio);
  } else {
    mountVocabStudio();
  }
})();

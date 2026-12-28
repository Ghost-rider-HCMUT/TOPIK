import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { generateAppIconPng } from './png-icon.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const GRAMMAR_DIR = path.join(ROOT_DIR, 'lessons');
const VOCAB_DIR = path.join(ROOT_DIR, 'vocab-lessons');
const WRITING_DIR = path.join(ROOT_DIR, 'writing-lessons');
const DOCS_DIR = path.join(ROOT_DIR, 'docs');
const ASSETS_SRC = path.join(GRAMMAR_DIR, 'assets');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const ASSET_VER = String(Date.now());

const GRAMMAR_PARTS = [
  {
    id: 'part-1',
    tag: 'PHẦN 1',
    title: 'Nền tảng Biến đổi, Phỏng đoán & Tương phản',
    desc: 'Làm chủ 7 bất quy tắc chia đuôi (불규칙), hệ thống biểu hiện phỏng đoán, chuyển ý tương phản và phân biệt tận gốc các mẫu nguyên nhân — lý do.',
    lessons: [1, 2, 3, 4],
  },
  {
    id: 'part-2',
    tag: 'PHẦN 2',
    title: 'Điều kiện, Mục đích, Thời gian & So sánh',
    desc: 'Vận dụng chính xác câu điều kiện giả định, cấu trúc mục đích/thói quen, trình tự hành động song song và các mẫu lựa chọn — so sánh mức độ.',
    lessons: [5, 6, 7, 8],
  },
  {
    id: 'part-3',
    tag: 'PHẦN 3',
    title: 'Trích dẫn Gián tiếp, Bị động & Sai khiến',
    desc: 'Hai chuyên đề xương sống quyết định điểm TOPIK II: tường thuật gián tiếp + dạng rút gọn nói tự nhiên, và phân biệt rạch ròi Bị động (피동) vs Sai khiến (사동).',
    lessons: [9, 10],
  },
  {
    id: 'part-4',
    tag: 'PHẦN 4',
    title: 'Sắc thái Cảm xúc, Văn viết Học thuật & Tổng ôn',
    desc: 'Hối tiếc, ngạc nhiên, hồi tưởng quá khứ, chuyển đổi văn nói sang văn viết học thuật (문어체) và tổng ôn phân biệt cặp ngữ pháp dễ nhầm trong đề thi.',
    lessons: [11, 12],
  },
];

const GRAMMAR_META = [
  {
    num: 1,
    id: 'bai-01',
    file: 'bai-01-nen-tang-topik-va-7-bat-quy-tac.md',
    shortTitle: 'Nền tảng TOPIK II & 7 Bất quy tắc (불규칙)',
    summary: 'Bức tranh đề thi TOPIK II, quy tắc gắn đuôi có/không 받침, phân biệt 7 bất quy tắc (ㄷ·ㅂ·ㄹ·ㅎ·ㅅ·ㅡ·르) và định ngữ thì (-(으)ㄴ/는/(으)ㄹ).',
  },
  {
    num: 2,
    id: 'bai-02',
    file: 'bai-02-bieu-hien-phong-doan-va-du-doan.md',
    shortTitle: 'Phỏng đoán & Dự đoán (추측 · 예상)',
    summary: '-(으)ㄹ 것 같다, -나 보다 / -(으)ㄴ가 보다, -(으)ㄹ 텐데, -(으)ㄹ 모양이다, -(으)ㄹ지도 모르다, -(으)ㄹ 테니까 và thang mức độ chắc chắn.',
  },
  {
    num: 3,
    id: 'bai-03',
    file: 'bai-03-tuong-phan-nhuong-bo-va-chuyen-y.md',
    shortTitle: 'Tương phản, Nhượng bộ & Chuyển ý (대조 · 양보)',
    summary: '-는데 / -(으)ㄴ데, -(으)ㄴ/는데도, -더라도, -기는 하지만, -는 반면에, -고도 — cách chọn đúng liên từ tương phản trong Đọc & Viết.',
  },
  {
    num: 4,
    id: 'bai-04',
    file: 'bai-04-nguyen-nhan-ly-do-va-ket-qua.md',
    shortTitle: 'Nguyên nhân, Lý do & Kết quả (이유 · 원인)',
    summary: '-느라고, -는 바람에, -는 탓에, -(으)ㄴ/는 덕분에, -길래, -기에, -(으)므로 — phân biệt sắc thái tích cực / tiêu cực / ngoài ý muốn.',
  },
  {
    num: 5,
    id: 'bai-05',
    file: 'bai-05-dieu-kien-gia-dinh-va-mo-rong.md',
    shortTitle: 'Điều kiện, Giả định & Mở rộng (조건 · 가정)',
    summary: '-(ㄴ/는)다면, -거든, -기만 하면, -(으)ㄹ 뿐만 아니라, -(으)ㄴ/는 한, -아/어야 — bẫy câu điều kiện hay xuất hiện ở Câu 51–54.',
  },
  {
    num: 6,
    id: 'bai-06',
    file: 'bai-06-muc-dich-no-luc-va-thoi-quen.md',
    shortTitle: 'Mục đích, Nỗ lực & Thói quen (목적 · 습관)',
    summary: '-(으)려고, -기 위해서, -도록, -게 되다, -곤 하다, -기 마련이다, -(으)ㄹ 뿐만 아니라 — chọn chuẩn mục đích cho câu mệnh lệnh vs trần thuật.',
  },
  {
    num: 7,
    id: 'bai-07',
    file: 'bai-07-thoi-gian-trinh-tu-va-song-song.md',
    shortTitle: 'Thời gian, Trình tự & Song song (시간 · 순서)',
    summary: '-자마자, -는 길에, -는 도중에, -(으)ㄴ 채로, -(으)ㄹ 뻔하다, -다(가), -았/었다가 — phân biệt -다가 vs -았/었다가 và -는 동안 vs -는 도중에.',
  },
  {
    num: 8,
    id: 'bai-08',
    file: 'bai-08-lua-chon-so-sanh-va-muc-do.md',
    shortTitle: 'Lựa chọn, So sánh & Mức độ (선택 · 비교 · 정도)',
    summary: '-(으)ㄹ 바에야, -느니, -는 대신에, -만큼, -에 비해(서), -(으)ㄹ 정도로, -(으)ㄹ수록 — bộ khung so sánh bắt buộc cho Câu 53 biểu đồ.',
  },
  {
    num: 9,
    id: 'bai-09',
    file: 'bai-09-trich-dan-gian-tiep-va-rut-gon.md',
    shortTitle: 'Trích dẫn Gián tiếp & Dạng Rút gọn (간접화법)',
    summary: '4 loại câu (-다고/-냐고/-(으)라고/-자고 하다), quy tắc 주다→달라고/주라고 và rút gọn tự nhiên (-대요/-냬요/-래요/-재요, -다면서요).',
  },
  {
    num: 10,
    id: 'bai-10',
    file: 'bai-10-bi-dong-va-sai-khien.md',
    shortTitle: 'Bị động (피동) & Sai khiến (사동) A–Z',
    summary: 'Tiếp vị ngữ -이/히/리/기- & -우/구/추-, -아/어지다 vs -게 되다, -게 하다, lỗi lặp bị động (이중 피동) và cách phân biệt nhanh bằng tân ngữ 을/를.',
  },
  {
    num: 11,
    id: 'bai-11',
    file: 'bai-11-hoi-tiec-bat-ngo-hoi-tuong-va-giai-thich.md',
    shortTitle: 'Hối tiếc, Bất ngờ, Hồi tưởng & Giải thích',
    summary: '-(으)ㄹ 걸 그랬다, -았/었어야 했는데, -다니, -거든요, -잖아요, -던 vs -았던, -더라(고요) — ăn trọn điểm phần Nghe hội thoại TOPIK II.',
  },
  {
    num: 12,
    id: 'bai-12',
    file: 'bai-12-van-viet-hoc-thuat-va-tong-on-topik-ii.md',
    shortTitle: 'Văn viết Học thuật (문어체) & Tổng ôn TOPIK II',
    summary: 'Chuyển đổi đuôi -는다/ㄴ다, cấu trúc Câu 51–52, khuôn vàng Biểu đồ Câu 53, Nghị luận Câu 54 và tổng ôn phân biệt cặp ngữ pháp dễ nhầm.',
  },
];

const VOCAB_STAGES = [
  {
    id: 'stage-1',
    tag: 'GIAI ĐOẠN 1 · DAY 01–15',
    title: 'Đời sống, Con người, Giáo dục, Kinh tế & Sức khỏe',
    desc: '15 ngày đầu của lộ trình TOPIK in 30 Days: từ vựng cốt lõi về tính cách, cảm xúc, gia đình, sinh hoạt, học tập, nghề nghiệp, tài chính và y tế.',
    units: [1, 2, 3, 4, 5],
  },
  {
    id: 'stage-2',
    tag: 'GIAI ĐOẠN 2 · DAY 16–30',
    title: 'Môi trường, Văn hóa, Công nghệ, Xã hội & Thành ngữ',
    desc: '15 ngày nước rút chinh phục TOPIK II cấp 4–6: môi trường, lịch sử, khoa học IT, chính trị pháp luật, gốc Hán-Hàn (한자어), phó từ và tục ngữ.',
    units: [6, 7, 8, 9, 10],
  },
];

const VOCAB_META = [
  {
    num: 1,
    id: 'vocab-01',
    stage: 1,
    days: 'DAY 01–03',
    file: 'day-01-03-con-nguoi-tinh-cach-cam-xuc.md',
    shortTitle: 'Day 01–03 · Con người, Tính cách & Cảm xúc',
    summary: 'Từ vựng miêu tả ngoại hình, tính cách (성격), sắc thái cảm xúc (감정) hay ra trong Câu 1–12 Đọc & Nghe tâm trạng nhân vật.',
  },
  {
    num: 2,
    id: 'vocab-02',
    stage: 1,
    days: 'DAY 04–06',
    file: 'day-04-06-sinh-hoat-nha-o-tieu-dung.md',
    shortTitle: 'Day 04–06 · Sinh hoạt, Nhà ở & Tiêu dùng',
    summary: 'Thuê nhà (전세/월세), sinh hoạt đô thị, ẩm thực, mua sắm, đổi trả hàng và quảng cáo dịch vụ trong phần Đọc ngắn TOPIK II.',
  },
  {
    num: 3,
    id: 'vocab-03',
    stage: 1,
    days: 'DAY 07–09',
    file: 'day-07-09-giao-duc-hoc-tap-nghe-nghiep.md',
    shortTitle: 'Day 07–09 · Giáo dục, Học tập & Công việc',
    summary: 'Từ vựng trường học, nghiên cứu, tuyển dụng (취업), thăng tiến, văn hóa công sở (직장 생활) và bài viết Câu 54 chủ đề giáo dục.',
  },
  {
    num: 4,
    id: 'vocab-04',
    stage: 1,
    days: 'DAY 10–12',
    file: 'day-10-12-kinh-te-tai-chinh-thi-truong.md',
    shortTitle: 'Day 10–12 · Kinh tế, Tài chính & Thị trường',
    summary: 'Cung cầu, lạm phát, doanh thu, đầu tư, tiêu dùng thông minh và bộ động từ tăng/giảm chuyên dụng cho bài phân tích Biểu đồ Câu 53.',
  },
  {
    num: 5,
    id: 'vocab-05',
    stage: 1,
    days: 'DAY 13–15',
    file: 'day-13-15-y-te-suc-khoe-the-thao.md',
    shortTitle: 'Day 13–15 · Y tế, Sức khỏe & Đời sống tinh thần',
    summary: 'Triệu chứng, phòng bệnh, miễn dịch, áp lực tâm lý (스트레스), chế độ ăn uống và thói quen giải trí lành mạnh.',
  },
  {
    num: 6,
    id: 'vocab-06',
    stage: 2,
    days: 'DAY 16–18',
    file: 'day-16-18-moi-truong-thien-nhien-do-thi.md',
    shortTitle: 'Day 16–18 · Môi trường, Thiên nhiên & Đô thị',
    summary: 'Biến đổi khí hậu, bụi mịn (미세먼지), tái chế, năng lượng tái tạo, giao thông công cộng — chủ đề cực nóng của Đọc & Viết TOPIK II.',
  },
  {
    num: 7,
    id: 'vocab-07',
    stage: 2,
    days: 'DAY 19–21',
    file: 'day-19-21-van-hoa-nghe-thuat-lich-su.md',
    shortTitle: 'Day 19–21 · Văn hóa, Nghệ thuật & Lịch sử',
    summary: 'Làn sóng Hallyu, di sản truyền thống, triển lãm nghệ thuật, giao thoa đa văn hóa (다문화) và từ vựng bài đọc văn học.',
  },
  {
    num: 8,
    id: 'vocab-08',
    stage: 2,
    days: 'DAY 22–24',
    file: 'day-22-24-khoa-hoc-cong-nghe-truyen-thong.md',
    shortTitle: 'Day 22–24 · Khoa học, Công nghệ & Truyền thông',
    summary: 'AI, dữ liệu cá nhân, tin giả, báo chí (언론), mạng xã hội và tác động 2 mặt của công nghệ — "tủ" Câu 54 TOPIK II.',
  },
  {
    num: 9,
    id: 'vocab-09',
    stage: 2,
    days: 'DAY 25–27',
    file: 'day-25-27-xa-hoi-chinh-tri-phap-luat.md',
    shortTitle: 'Day 25–27 · Xã hội, Chính sách & Pháp luật',
    summary: 'Già hóa dân số (고령화), tỷ lệ sinh thấp (저출산), phúc lợi, bình đẳng, quyền lợi và các thuật ngữ thời sự bản tin Nghe/Đọc.',
  },
  {
    num: 10,
    id: 'vocab-10',
    stage: 2,
    days: 'DAY 28–30',
    file: 'day-28-30-han-han-pho-tu-thanh-ngu-tuc-ngu.md',
    shortTitle: 'Day 28–30 · Gốc Hán-Hàn, Phó từ & Thành ngữ',
    summary: 'Hệ thống gốc Hán-Hàn (한자어) nhân 5 tốc độ nhớ từ, phó từ nối câu (부사) ăn điểm Câu 1–4 Đọc và 30 thành ngữ/tục ngữ (관용어·속담) hay thi nhất.',
  },
];

const DOCS_META = [
  {
    id: 'tu-dien-ngu-phap',
    srcFile: '02-TU-DIEN-NGU-PHAP-TOPIK-II.md',
    outSlug: 'tu-dien-ngu-phap.html',
    shortTitle: 'Từ điển 100+ Mẫu Ngữ pháp Trung cấp',
    badge: 'TRA CỨU NHANH',
    isGlossary: true,
    filterPlaceholder: 'Lọc nhanh theo mẫu ngữ pháp, nghĩa Việt hoặc chủ đề (vd: 느라고, 바람에, giả định, trích dẫn, văn viết)...',
    desc: 'Sổ tay tra cứu 100+ cấu trúc cốt lõi từ cuốn Ngữ Pháp Tiếng Hàn Thông Dụng Trung Cấp — hỗ trợ lọc trực tiếp tức thì.',
  },
  {
    id: 'cap-de-nham',
    srcFile: '03-CAP-NGU-PHAP-DE-NHAM.md',
    outSlug: 'cap-ngu-phap-de-nham.html',
    shortTitle: '25 Cặp Ngữ pháp Dễ nhầm Kinh điển',
    badge: 'SO SÁNH',
    isGlossary: true,
    filterPlaceholder: 'Lọc cặp dễ nhầm (vd: 느라고, 바람에, 덕분에, 다면, 던, 아/어지다)...',
    desc: 'Phân biệt sắc thái, điều kiện chủ ngữ và ví dụ đúng/sai của 25 cặp ngữ pháp dễ mất điểm nhất trong TOPIK II.',
  },
  {
    id: 'lo-trinh',
    srcFile: '01-LO-TRINH-HOC-TOPIK-FULL.md',
    outSlug: 'lo-trinh-hoc-full.html',
    shortTitle: 'Lộ trình 30 Ngày Chinh phục TOPIK II',
    badge: 'LỘ TRÌNH',
    isGlossary: false,
    desc: 'Kế hoạch ghép song song 12 bài Ngữ pháp Trung cấp + 30 Ngày Từ vựng TOPIK theo từng tuần.',
  },
];

const VOCAB_GLOSSARY_META = {
  id: 'tu-dien-han-han',
  srcFile: '04-SO-TAY-HAN-HAN-VA-PHO-TU.md',
  outSlug: 'tu-dien-han-han.html',
  shortTitle: 'Sổ tay Hán-Hàn, Phó từ & Biểu đồ Câu 53',
  badge: 'TRA CỨU NHANH',
  filterPlaceholder: 'Lọc nhanh gốc Hán-Hàn, phó từ hoặc cụm từ Câu 53 (vd: 학, 생, 증가, 반면, 결국)...',
  desc: 'Bảng lọc nhanh 60+ gốc Hán-Hàn (한자어), 40+ phó từ nối câu và bộ khung từ vựng chuyên dụng cho Câu 53–54 TOPIK II.',
};

const WRITING_STAGES = [
  {
    id: 'wr-stage-1',
    tag: 'CHẶNG 1 · CÂU 51 (10 ĐIỂM · 5 PHÚT)',
    title: 'Hoàn thành Văn bản Thực dụng (실용문 완성하기 · p. 12–50)',
    desc: 'Làm chủ 3 luật dấu câu sống còn, kính ngữ -습니다/-습니까? và trọn bộ 10 dạng thư tín, thông báo, hỏi đáp, xin lỗi, kiến nghị.',
    lessons: [1, 2],
  },
  {
    id: 'wr-stage-2',
    tag: 'CHẶNG 2 · CÂU 52 (10 ĐIỂM · 5 PHÚT)',
    title: 'Hoàn thành Đoạn văn Học thuật ngắn (짧은 글 완성하기 · p. 52–89)',
    desc: 'Thuộc 7 mô hình đoạn văn khoa học & kỹ thuật soi gương đối xứng từ khóa bằng 100% đuôi văn viết -는다/ㄴ다/다.',
    lessons: [3, 4],
  },
  {
    id: 'wr-stage-3',
    tag: 'CHẶNG 3 · CÂU 53 (30 ĐIỂM · 10 PHÚT · 200–300자)',
    title: 'Phân tích Biểu đồ & Kết quả Khảo sát (조사 결과 설명하기 · p. 90–169)',
    desc: '12 luật giấy ô vuông 원고지, 4 dạng biểu đồ, 7 mô-đun hộp thông tin và 8 khuôn vàng ghép bài 250–290 chữ không mất điểm oan.',
    lessons: [5, 6, 7],
  },
  {
    id: 'wr-stage-4',
    tag: 'CHẶNG 4 · CÂU 54 (50 ĐIỂM · 30 PHÚT · 600–700자) & 5 ĐỀ FULL',
    title: 'Viết Nghị luận 700 Chữ & Chiến thuật Phòng thi (자기 생각 쓰기 · p. 170–301)',
    desc: '25 câu chuyển 구어체→문어체, 11 dạng đoạn văn 200 chữ, 4 kiểu Mở bài, 5 khuôn nghị luận 650 chữ và 5 Đề Thi Thử Full.',
    lessons: [8, 9, 10, 11, 12],
  },
];

const WRITING_META = [
  { num: 1, id: 'writing-01', qTag: 'CÂU 51 · DẠNG 1–5', file: 'bai-01-cau-51-nen-tang-va-5-dang-cong-vu.md', shortTitle: 'Câu 51: Nền tảng & 5 Dạng Công vụ – Thông báo', summary: '3 luật dấu câu ( ). ( )? ( ), kính ngữ -습니다/-습니까? và công thức cho Thông báo, Hỏi đáp, Cấm đoán, Xin lượng thứ, Thay đổi/Hủy.' },
  { num: 2, id: 'writing-02', qTag: 'CÂU 51 · DẠNG 6–10', file: 'bai-02-cau-51-5-dang-ung-xu-va-de-du-doan.md', shortTitle: 'Câu 51: 5 Dạng Ứng xử Lịch sự & Đề Dự đoán', summary: 'Công thức mềm mại cho Nhờ vả, Từ chối khéo, Mời/Chúc mừng, Cảm ơn/Xin lỗi, Kiến nghị + 3 đề thực chiến giải chi tiết.' },
  { num: 3, id: 'writing-03', qTag: 'CÂU 52 · MÔ HÌNH 1–4', file: 'bai-03-cau-52-nen-tang-va-4-mo-hinh-dau.md', shortTitle: 'Câu 52: Nền tảng Văn viết & 4 Mô hình Diễn dịch', summary: 'Chia chuẩn -는다/ㄴ다/다, khóa đuôi 왜냐하면~기 때문이다 và 4 mô hình Giải thích, Kết luận, Chuyển ngoặt, Ví dụ.' },
  { num: 4, id: 'writing-04', qTag: 'CÂU 52 · MÔ HÌNH 5–7', file: 'bai-04-cau-52-3-mo-hinh-nang-cao-va-de-du-doan.md', shortTitle: 'Câu 52: 3 Mô hình Trích dẫn – So sánh & Đề Dự đoán', summary: 'Kỹ thuật soi gương đối xứng cho Trích dẫn tục ngữ, Ưu–Nhược điểm, So sánh 2 đối tượng + 3 đề thực chiến Câu 52.' },
  { num: 5, id: 'writing-05', qTag: 'CÂU 53 · BIỂU ĐỒ', file: 'bai-05-cau-53-luat-wongoji-va-4-dang-bieu-do.md', shortTitle: 'Câu 53: 12 Luật 원고지, Mở bài & 4 Dạng Biểu đồ', summary: 'Quy tắc viết ô vuông 원고지 không mất điểm oan, Mở bài khảo sát và công thức cho 4 dạng biểu đồ xếp hạng & tăng/giảm.' },
  { num: 6, id: 'writing-06', qTag: 'CÂU 53 · KẾT QUẢ', file: 'bai-06-cau-53-7-mo-dun-ket-qua-khao-sat.md', shortTitle: 'Câu 53: 7 Mô-đun Diễn giải Hộp Thông tin', summary: 'Biến gạch đầu dòng khô thành câu Cấp 5–6 cho 7 loại hộp: Nguyên nhân, Đối sách, Vấn đề/Hiệu quả, Ảnh hưởng, Triển vọng, Ví dụ, Ưu–Nhược.' },
  { num: 7, id: 'writing-07', qTag: 'CÂU 53 · 300자 FULL', file: 'bai-07-cau-53-8-khuon-vang-300-chu.md', shortTitle: 'Câu 53: 8 Khuôn Vàng Ghép Bài 200–300 Chữ', summary: 'Khung lắp ghép 250–290 chữ cho đủ 8 dạng đề thật (Kỳ 47, 60, 64, 76, 83) + 3 bài mẫu 30/30 điểm phân tích màu từng câu.' },
  { num: 8, id: 'writing-08', qTag: 'CÂU 54 · 문어체', file: 'bai-08-cau-54-chuyen-doi-van-viet-va-tu-noi.md', shortTitle: 'Câu 54: Chuyển đổi 25 Câu 문어체 & Từ nối Logic', summary: 'Bảng đầy đủ 25 câu chuyển 구어체→문어체 (trang 175 sách gốc) và hệ thống từ nối & từ chỉ thị 6 chức năng ăn trọn 26đ Ngôn ngữ.' },
  { num: 9, id: 'writing-09', qTag: 'CÂU 54 · ĐOẠN 1–6', file: 'bai-09-cau-54-viet-doan-van-6-dang-dau.md', shortTitle: 'Câu 54: Viết Đoạn 200 Chữ (6 Dạng đầu)', summary: 'Công thức 3 lớp cho 1 đoạn văn & giải pháp 2 tầng (Cá nhân + Xã hội) áp dụng cho Vấn đề, Nguyên nhân, Giải pháp, Ví dụ, Điều kiện, Vai trò.' },
  { num: 10, id: 'writing-10', qTag: 'CÂU 54 · MỞ & KẾT', file: 'bai-10-cau-54-5-dang-nang-cao-va-mo-ket-bai.md', shortTitle: 'Câu 54: 5 Dạng Đoạn Nâng cao + 4 Kiểu Mở & Kết bài', summary: 'Công thức Tầm quan trọng, Tính cần thiết, Tính 2 mặt, Quan điểm, Tán thành/Phản đối + 4 chiến thuật Mở bài trang 215.' },
  { num: 11, id: 'writing-11', qTag: 'CÂU 54 · 700자 FULL', file: 'bai-11-cau-54-5-khuon-vang-700-chu.md', shortTitle: 'Câu 54: 5 Khuôn Vàng Nghị luận 600–700 Chữ', summary: 'Bản đồ phân bổ 90+180+180+200=650 chữ cho 5 dạng đề lớn + 2 bài văn mẫu Cấp 6 đề thật Kỳ 47 (Lời khen) & Kỳ 96 (Tập trung).' },
  { num: 12, id: 'writing-12', qTag: '50 PHÚT · 5 ĐỀ FULL', file: 'bai-12-cau-54-chien-thuat-50-phut-va-5-de-full.md', shortTitle: 'Chiến thuật 50 Phút & 5 Đề Thi Thử Full (51–54)', summary: 'Nhịp độ thép 5+5+10+30 phút, Rubric tự chấm 100 điểm NIIED và 5 bộ đề thi thử trọn bộ Câu 51–54 kèm bài mẫu chi tiết.' },
];

const WRITING_GLOSSARY_META = {
  id: 'so-tay-viet-topik',
  srcFile: '05-SO-TAY-VIET-TOPIK-51-54.md',
  outSlug: 'so-tay-viet-topik.html',
  shortTitle: 'Sổ tay 100+ Công thức Viết & Luật 원고지',
  badge: 'TRA CỨU VIẾT',
  filterPlaceholder: 'Lọc nhanh công thức Câu 51–54, từ nối, lỗi văn nói hoặc luật 원고지 (vd: 53, tăng, nguyên nhân, mở bài)...',
  desc: 'Tra cứu tức thì toàn bộ khuôn câu Câu 51–54, bảng chuyển văn nói → văn viết và 8 luật giấy ô vuông 원고지 chuẩn NIIED.',
};

const FILE_ROUTE_MAP = new Map([
  ['01-LO-TRINH-HOC-TOPIK-FULL.md', 'docs/lo-trinh-hoc-full.html'],
  ['02-TU-DIEN-NGU-PHAP-TOPIK-II.md', 'docs/tu-dien-ngu-phap.html'],
  ['03-CAP-NGU-PHAP-DE-NHAM.md', 'docs/cap-ngu-phap-de-nham.html'],
  ['04-SO-TAY-HAN-HAN-VA-PHO-TU.md', 'vocab/tu-dien-han-han.html'],
  ['05-SO-TAY-VIET-TOPIK-51-54.md', 'writing/so-tay-viet-topik.html'],
]);

for (const l of GRAMMAR_META) {
  const htmlSlug = l.file.replace(/\.md$/, '.html');
  FILE_ROUTE_MAP.set(l.file, `lessons/${htmlSlug}`);
  FILE_ROUTE_MAP.set(`lessons/${l.file}`, `lessons/${htmlSlug}`);
}
for (const v of VOCAB_META) {
  const htmlSlug = v.file.replace(/\.md$/, '.html');
  FILE_ROUTE_MAP.set(v.file, `vocab/${htmlSlug}`);
  FILE_ROUTE_MAP.set(`vocab-lessons/${v.file}`, `vocab/${htmlSlug}`);
}
for (const w of WRITING_META) {
  const htmlSlug = w.file.replace(/\.md$/, '.html');
  FILE_ROUTE_MAP.set(w.file, `writing/${htmlSlug}`);
  FILE_ROUTE_MAP.set(`writing-lessons/${w.file}`, `writing/${htmlSlug}`);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function stripTags(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function slugifyHeading(text) {
  const clean = stripTags(text)
    .replace(/`/g, '')
    .toLowerCase()
    .normalize('NFC')
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .trim()
    .replace(/\s+/g, '-');
  return clean || 'section';
}

function rewriteUrl(url, rootPrefix) {
  if (!url) return url;
  const trimmed = url.trim();
  if (trimmed.startsWith('#') || /^https?:\/\//i.test(trimmed) || trimmed.startsWith('mailto:')) {
    return trimmed;
  }

  let normalized = trimmed.replace(/^\.\//, '');
  const [pathPart, hashPart] = normalized.split('#');
  const hashSuffix = hashPart ? `#${hashPart}` : '';
  const decodedPath = decodeURIComponent(pathPart);
  const baseName = path.basename(decodedPath);

  if (FILE_ROUTE_MAP.has(decodedPath)) {
    return rootPrefix + FILE_ROUTE_MAP.get(decodedPath) + hashSuffix;
  }
  if (FILE_ROUTE_MAP.has(baseName)) {
    return rootPrefix + FILE_ROUTE_MAP.get(baseName) + hashSuffix;
  }
  if (/\.(svg|png|jpg|jpeg|webp)$/i.test(baseName)) {
    return rootPrefix + 'assets/' + baseName;
  }
  return trimmed;
}

function rewriteHtmlLinks(htmlBlock, rootPrefix) {
  let out = htmlBlock.replace(/\b(href|src)=["']([^"']+)["']/gi, (full, attr, val) => {
    const rewritten = rewriteUrl(val, rootPrefix);
    return `${attr}="${rewritten}"`;
  });
  out = out.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, url) => {
    const rewritten = rewriteUrl(url, rootPrefix);
    const isExt = /^https?:\/\//i.test(rewritten);
    const extAttrs = isExt ? ' target="_blank" rel="noopener noreferrer"' : '';
    return `<a href="${escapeHtml(rewritten)}"${extAttrs}>${label}</a>`;
  });
  return out;
}

function renderInlineSimple(s) {
  let out = s;
  out = out.replace(/\*\*\*([^*\n]+?)\*\*\*/g, '<strong><em>$1</em></strong>');
  out = out.replace(/\*\*([^*\n]+?)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/~~([^~\n]+?)~~/g, '<del>$1</del>');
  out = out.replace(/(?<!\*)\*([^*\n]+?)\*(?!\*)/g, '<em>$1</em>');
  out = out.replace(/(?<![\w/])_([^_\n]+?)_(?![\w])/g, '<em>$1</em>');
  return out;
}

function renderInline(text, rootPrefix) {
  let s = text;

  const codes = [];
  s = s.replace(/`([^`\n]+)`/g, (_, inner) => {
    const idx = codes.length;
    codes.push(`<code>${escapeHtml(inner)}</code>`);
    return `\u0000CODE${idx}\u0000`;
  });

  const imgs = [];
  s = s.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_, alt, src) => {
    const idx = imgs.length;
    const url = rewriteUrl(src, rootPrefix);
    imgs.push(`<img src="${escapeHtml(url)}" alt="${escapeHtml(alt)}" loading="lazy" />`);
    return `\u0000IMG${idx}\u0000`;
  });

  const links = [];
  s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, url) => {
    const idx = links.length;
    const rewritten = rewriteUrl(url, rootPrefix);
    const isExt = /^https?:\/\//i.test(rewritten);
    const extAttrs = isExt ? ' target="_blank" rel="noopener noreferrer"' : '';
    const innerLabel = renderInlineSimple(label);
    links.push(`<a href="${escapeHtml(rewritten)}"${extAttrs}>${innerLabel}</a>`);
    return `\u0000LINK${idx}\u0000`;
  });

  s = rewriteHtmlLinks(s, rootPrefix);
  s = renderInlineSimple(s);

  s = s.replace(/\u0000LINK(\d+)\u0000/g, (_, i) => links[Number(i)]);
  s = s.replace(/\u0000IMG(\d+)\u0000/g, (_, i) => imgs[Number(i)]);
  s = s.replace(/\u0000CODE(\d+)\u0000/g, (_, i) => codes[Number(i)]);

  return s;
}

function parseList(lines, startIdx, rootPrefix, pageSlug, nextTaskId) {
  const firstMatch = lines[startIdx].match(/^(\s*)([-*]|\d+\.)\s+(.*)$/);
  const baseIndent = firstMatch[1].length;
  const isOrdered = /^\d+\.$/.test(firstMatch[2]);
  const isTaskList = !isOrdered && /^\[[ xX]\]\s+/.test(firstMatch[3]);
  const tag = isOrdered ? 'ol' : 'ul';

  const items = [];
  let i = startIdx;

  while (i < lines.length) {
    const raw = lines[i];
    if (!raw.trim()) {
      let peek = i + 1;
      while (peek < lines.length && !lines[peek].trim()) peek++;
      if (peek < lines.length) {
        const pm = lines[peek].match(/^(\s*)([-*]|\d+\.)\s+/);
        if (pm && pm[1].length >= baseIndent) {
          i = peek;
          continue;
        }
      }
      break;
    }

    const m = raw.match(/^(\s*)([-*]|\d+\.)\s+(.*)$/);
    if (!m) {
      if (items.length > 0 && raw.match(/^\s{2,}/)) {
        items[items.length - 1].text += ' ' + raw.trim();
        i++;
        continue;
      }
      break;
    }

    const indent = m[1].length;
    const itemOrdered = /^\d+\.$/.test(m[2]);

    if (indent < baseIndent) break;

    if (indent > baseIndent) {
      const sub = parseList(lines, i, rootPrefix, pageSlug, nextTaskId);
      if (items.length > 0) {
        items[items.length - 1].subHtml += sub.html;
      }
      i = sub.nextIndex;
      continue;
    }

    if (itemOrdered !== isOrdered) break;

    items.push({ text: m[3], subHtml: '' });
    i++;
  }

  const cls = isTaskList ? ' class="task-list"' : '';
  const itemsHtml = items
    .map((it) => {
      if (isTaskList) {
        const tm = it.text.match(/^\[([ xX])\]\s+(.*)$/);
        if (tm) {
          const checked = tm[1].toLowerCase() === 'x' ? ' checked' : '';
          const cbId = `${pageSlug}-chk-${nextTaskId()}`;
          return `<li class="task-item"><input type="checkbox" id="${cbId}"${checked} /><label for="${cbId}">${renderInline(tm[2], rootPrefix)}</label>${it.subHtml}</li>`;
        }
      }
      return `<li>${renderInline(it.text, rootPrefix)}${it.subHtml}</li>`;
    })
    .join('\n');

  return { html: `<${tag}${cls}>\n${itemsHtml}\n</${tag}>`, nextIndex: i };
}

function parseMarkdown(mdText, options) {
  const { rootPrefix, pageSlug, collectToc = true } = options;
  const lines = mdText.replace(/\r\n/g, '\n').split('\n');
  const toc = [];
  const usedIds = new Map();
  let taskIdx = 0;
  let firstDetailsInserted = false;
  let imgCount = 0;

  function uniqueId(raw) {
    const base = slugifyHeading(raw);
    const n = usedIds.get(base) || 0;
    usedIds.set(base, n + 1);
    return n === 0 ? base : `${base}-${n + 1}`;
  }

  function parseBlockRange(lineArr) {
    const out = [];
    let i = 0;

    while (i < lineArr.length) {
      const line = lineArr[i];
      const trimmed = line.trim();

      if (!trimmed) {
        i++;
        continue;
      }

      const fenceMatch = trimmed.match(/^```(\S*)\s*$/);
      if (fenceMatch) {
        const lang = fenceMatch[1] || 'text';
        const codeLines = [];
        i++;
        while (i < lineArr.length && !lineArr[i].trim().startsWith('```')) {
          codeLines.push(lineArr[i]);
          i++;
        }
        i++;
        const codeStr = codeLines.join('\n');
        if (lang.toLowerCase() === 'mermaid') {
          imgCount++;
          out.push(
            `<figure class="diagram-figure mermaid-figure">` +
              `<div class="diagram-toolbar">` +
                `<span class="diagram-badge">✨ Sơ đồ Tư duy Động #${imgCount}</span>` +
                `<span style="font-size:12px;color:#94a3b8;">Đồ họa vector tự động</span>` +
              `</div>` +
              `<div class="mermaid-stage"><pre class="mermaid">${escapeHtml(codeStr)}</pre></div>` +
            `</figure>`
          );
        } else {
          out.push(
            `<div class="code-block-wrap">` +
              `<div class="code-block-header"><span>${escapeHtml(lang)}</span><button type="button" class="copy-code-btn">Sao chép</button></div>` +
              `<pre><code class="language-${escapeHtml(lang)}">${escapeHtml(codeStr)}</code></pre>` +
            `</div>`
          );
        }
        continue;
      }

      if (/^<details[\s>]/i.test(trimmed)) {
        if (!firstDetailsInserted) {
          firstDetailsInserted = true;
          out.push(
            `<div class="answers-toolbar">` +
              `<button type="button" class="btn btn-secondary" id="expandAllDetails" style="padding:6px 12px;font-size:12.5px;">📂 Mở tất cả đáp án</button>` +
              `<button type="button" class="btn btn-secondary" id="collapseAllDetails" style="padding:6px 12px;font-size:12.5px;">📁 Thu gọn tất cả</button>` +
            `</div>`
          );
        }
        let summaryHtml = 'Xem chi tiết';
        const innerLines = [];
        i++;
        let depth = 1;
        while (i < lineArr.length && depth > 0) {
          const cur = lineArr[i];
          const curTrim = cur.trim();
          if (/^<details[\s>]/i.test(curTrim)) depth++;
          if (/^<\/details>/i.test(curTrim)) {
            depth--;
            if (depth === 0) {
              i++;
              break;
            }
          }
          const sumMatch = curTrim.match(/^<summary>([\s\S]*?)<\/summary>$/i);
          if (sumMatch && innerLines.length === 0) {
            summaryHtml = rewriteHtmlLinks(sumMatch[1], rootPrefix);
          } else {
            innerLines.push(cur);
          }
          i++;
        }
        const bodyHtml = parseBlockRange(innerLines);
        out.push(`<details><summary>${summaryHtml}</summary><div class="details-body">${bodyHtml}</div></details>`);
        continue;
      }

      if (/^<table[\s>]/i.test(trimmed)) {
        const tblLines = [];
        let depth = 0;
        while (i < lineArr.length) {
          const cur = lineArr[i];
          const opens = (cur.match(/<table[\s>]/gi) || []).length;
          const closes = (cur.match(/<\/table>/gi) || []).length;
          depth += opens - closes;
          tblLines.push(cur);
          i++;
          if (depth <= 0) break;
        }
        const tblHtml = rewriteHtmlLinks(tblLines.join('\n'), rootPrefix);
        out.push(`<div class="table-wrap">${tblHtml}</div>`);
        continue;
      }

      if (/^<div[\s>]/i.test(trimmed)) {
        const divLines = [];
        let depth = 0;
        while (i < lineArr.length) {
          const cur = lineArr[i];
          const opens = (cur.match(/<div[\s>]/gi) || []).length;
          const closes = (cur.match(/<\/div>/gi) || []).length;
          depth += opens - closes;
          divLines.push(cur);
          i++;
          if (depth <= 0) break;
        }
        out.push(rewriteHtmlLinks(divLines.join('\n'), rootPrefix));
        continue;
      }

      if (/^([-*_])\1{2,}\s*$/.test(trimmed)) {
        out.push('<hr />');
        i++;
        continue;
      }

      const headMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
      if (headMatch) {
        const level = headMatch[1].length;
        const rawTitle = headMatch[2].trim();
        const id = uniqueId(rawTitle);
        const rendered = renderInline(rawTitle, rootPrefix);
        if (collectToc && (level === 2 || level === 3)) {
          toc.push({ level, id, text: stripTags(rendered) });
        }
        out.push(`<h${level} id="${id}">${rendered}</h${level}>`);
        i++;
        continue;
      }

      const imgMatch = trimmed.match(/^!\[([^\]]*)\]\(([^)]+)\)\s*$/);
      if (imgMatch) {
        imgCount++;
        const alt = imgMatch[1].trim() || 'Sơ đồ minh họa';
        const src = rewriteUrl(imgMatch[2].trim(), rootPrefix);
        const staticSrc = src.replace(/assets\/([^/]+\.svg)$/i, 'assets-static/$1');
        out.push(
          `<figure class="diagram-figure">` +
            `<div class="diagram-toolbar">` +
              `<span class="diagram-badge">✨ Sơ đồ Tư duy SVG #${imgCount}</span>` +
              `<button type="button" class="diagram-zoom-btn">🔍 Phóng to toàn màn hình</button>` +
            `</div>` +
            `<div class="diagram-stage"><img src="${escapeHtml(src)}" data-anim-src="${escapeHtml(src)}" data-static-src="${escapeHtml(staticSrc)}" alt="${escapeHtml(alt)}" loading="lazy" decoding="async" /></div>` +
            `<figcaption class="diagram-caption">${escapeHtml(alt)}</figcaption>` +
          `</figure>`
        );
        i++;
        continue;
      }

      if (trimmed.startsWith('>')) {
        const bqLines = [];
        while (i < lineArr.length && lineArr[i].trim().startsWith('>')) {
          bqLines.push(lineArr[i].trim().replace(/^>\s?/, ''));
          i++;
        }
        const bqHtml = bqLines
          .filter((l) => l.length > 0)
          .map((l) => `<p>${renderInline(l, rootPrefix)}</p>`)
          .join('');
        out.push(`<blockquote>${bqHtml}</blockquote>`);
        continue;
      }

      if (
        trimmed.startsWith('|') &&
        i + 1 < lineArr.length &&
        /^\|[\s:|-]+\|$/.test(lineArr[i + 1].trim())
      ) {
        const parseRow = (rowStr) =>
          rowStr
            .trim()
            .replace(/^\|/, '')
            .replace(/\|$/, '')
            .split('|')
            .map((cell) => cell.trim());

        const headers = parseRow(lineArr[i]);
        i += 2;
        const rows = [];
        while (i < lineArr.length && lineArr[i].trim().startsWith('|')) {
          rows.push(parseRow(lineArr[i]));
          i++;
        }
        const thead = `<thead><tr>${headers.map((h) => `<th>${renderInline(h, rootPrefix)}</th>`).join('')}</tr></thead>`;
        const tbody = `<tbody>${rows
          .map((r) => `<tr>${r.map((c) => `<td>${renderInline(c, rootPrefix)}</td>`).join('')}</tr>`)
          .join('')}</tbody>`;
        out.push(`<div class="table-wrap"><table class="md-table">${thead}${tbody}</table></div>`);
        continue;
      }

      if (/^(\s*)([-*]|\d+\.)\s+/.test(line)) {
        const listResult = parseList(lineArr, i, rootPrefix, pageSlug, () => taskIdx++);
        out.push(listResult.html);
        i = listResult.nextIndex;
        continue;
      }

      const pLines = [];
      while (i < lineArr.length) {
        const cur = lineArr[i];
        const ct = cur.trim();
        if (
          !ct ||
          /^#{1,4}\s/.test(ct) ||
          ct.startsWith('```') ||
          ct.startsWith('>') ||
          /^([-*_])\1{2,}\s*$/.test(ct) ||
          /^!\[[^\]]*\]\([^)]+\)\s*$/.test(ct) ||
          /^<(table|div|details)[\s>]/i.test(ct) ||
          /^(\s*)([-*]|\d+\.)\s+/.test(cur) ||
          (ct.startsWith('|') && i + 1 < lineArr.length && /^\|[\s:|-]+\|$/.test(lineArr[i + 1].trim()))
        ) {
          break;
        }
        pLines.push(ct);
        i++;
      }
      out.push(`<p>${renderInline(pLines.join(' '), rootPrefix)}</p>`);
    }

    return out.join('\n');
  }

  const html = parseBlockRange(lines);
  return { html, toc, imgCount };
}

function buildSidebarHtml(rootPrefix, activeId, book = 'grammar') {
  if (book === 'library') return '';

  let navBodyHtml = '';
  let progressLabel = 'Tiến độ môn này';
  let progressInit = '0/12 bài (0%)';
  const showFlowToggle = book === 'grammar';

  if (book === 'writing') {
    progressLabel = 'Tiến độ học';
    progressInit = '0/12 bài (0%)';
    const stagesHtml = WRITING_STAGES.map((st) => {
      const items = st.lessons
        .map((num) => {
          const w = WRITING_META.find((x) => x.num === num);
          const href = `${rootPrefix}writing/${w.file.replace(/\.md$/, '.html')}`;
          const activeCls = activeId === w.id ? ' active' : '';
          return `
            <a class="sidebar-link${activeCls}" href="${href}" data-lesson-id="${w.id}" data-lesson-num="${w.num}">
              <span class="lesson-dot">${w.num}</span>
              <span>Bài ${w.num}: ${escapeHtml(w.shortTitle)}</span>
            </a>`;
        })
        .join('');
      return `
        <div class="sidebar-group">
          <div class="sidebar-group-title">${st.tag}</div>
          ${items}
        </div>`;
    }).join('');

    navBodyHtml = `
      <div class="sidebar-group">
        <a class="sidebar-link${activeId === 'writing-home' ? ' active' : ''}" href="${rootPrefix}writing/index.html">
          <span class="lesson-dot">✍️</span>
          <span>Tổng quan Viết TOPIK (12 Bài)</span>
        </a>
        <a class="sidebar-link${activeId === 'topik-exam' ? ' active' : ''}" href="${rootPrefix}exam.html">
          <span class="lesson-dot">🎯</span>
          <span>Phòng Tạo Đề 3 Cuốn (204 câu)</span>
        </a>
        <a class="sidebar-link${activeId === 'so-tay-viet-topik' ? ' active' : ''}" href="${rootPrefix}writing/${WRITING_GLOSSARY_META.outSlug}">
          <span class="lesson-dot">📖</span>
          <span>Sổ tay Công thức &amp; Luật 원고지</span>
        </a>
        <a class="sidebar-link${activeId === 'vocab-reader' ? ' active' : ''}" href="${rootPrefix}vocab/reader.html">
          <span class="lesson-dot">📕</span>
          <span>Đọc sách PDF trên máy</span>
        </a>
      </div>
      ${stagesHtml}
    `;
  } else if (book === 'vocab') {
    progressLabel = 'Tiến độ học';
    progressInit = '0/10 chặng (0%)';
    const stagesHtml = VOCAB_STAGES.map((st) => {
      const items = st.units
        .map((num) => {
          const v = VOCAB_META.find((x) => x.num === num);
          const href = `${rootPrefix}vocab/${v.file.replace(/\.md$/, '.html')}`;
          const activeCls = activeId === v.id ? ' active' : '';
          return `
            <a class="sidebar-link${activeCls}" href="${href}" data-lesson-id="${v.id}" data-lesson-num="${v.num}">
              <span class="lesson-dot">${v.num}</span>
              <span>${escapeHtml(v.shortTitle)}</span>
            </a>`;
        })
        .join('');
      return `
        <div class="sidebar-group">
          <div class="sidebar-group-title">${st.tag}</div>
          ${items}
        </div>`;
    }).join('');

    navBodyHtml = `
      <div class="sidebar-group">
        <a class="sidebar-link${activeId === 'vocab-home' ? ' active' : ''}" href="${rootPrefix}vocab/index.html">
          <span class="lesson-dot">🗓️</span>
          <span>Tổng quan 30 Ngày (10 Chặng)</span>
        </a>
        <a class="sidebar-link${activeId === 'topik-exam' ? ' active' : ''}" href="${rootPrefix}exam.html">
          <span class="lesson-dot">🎯</span>
          <span>Phòng Tạo Đề 3 Cuốn (204 câu)</span>
        </a>
        <a class="sidebar-link${activeId === 'tu-dien-han-han' ? ' active' : ''}" href="${rootPrefix}vocab/${VOCAB_GLOSSARY_META.outSlug}">
          <span class="lesson-dot">📖</span>
          <span>Sổ tay Hán-Hàn &amp; Phó từ</span>
        </a>
        <a class="sidebar-link${activeId === 'vocab-reader' ? ' active' : ''}" href="${rootPrefix}vocab/reader.html">
          <span class="lesson-dot">📕</span>
          <span>Đọc sách PDF trên máy</span>
        </a>
      </div>
      ${stagesHtml}
    `;
  } else {
    progressLabel = 'Tiến độ học';
    progressInit = '0/12 bài (0%)';
    const partsHtml = GRAMMAR_PARTS.map((part) => {
      const items = part.lessons
        .map((num) => {
          const l = GRAMMAR_META.find((x) => x.num === num);
          const href = `${rootPrefix}lessons/${l.file.replace(/\.md$/, '.html')}`;
          const activeCls = activeId === l.id ? ' active' : '';
          return `
            <a class="sidebar-link${activeCls}" href="${href}" data-lesson-id="${l.id}" data-lesson-num="${l.num}">
              <span class="lesson-dot">${l.num}</span>
              <span>Bài ${l.num}: ${escapeHtml(l.shortTitle)}</span>
            </a>`;
        })
        .join('');
      return `
        <div class="sidebar-group">
          <div class="sidebar-group-title">${part.tag} · ${escapeHtml(part.title)}</div>
          ${items}
        </div>`;
    }).join('');

    const docsHtml = DOCS_META.map((d) => {
      const href = `${rootPrefix}docs/${d.outSlug}`;
      const activeCls = activeId === d.id ? ' active' : '';
      const icon = d.isGlossary ? '📖' : '🗺️';
      return `
        <a class="sidebar-link${activeCls}" href="${href}">
          <span class="lesson-dot">${icon}</span>
          <span>${escapeHtml(d.shortTitle)}</span>
        </a>`;
    }).join('');

    navBodyHtml = `
      <div class="sidebar-group">
        <a class="sidebar-link${activeId === 'grammar-home' ? ' active' : ''}" href="${rootPrefix}grammar.html">
          <span class="lesson-dot">🇰🇷</span>
          <span>Tổng quan Ngữ pháp (12 Bài)</span>
        </a>
        <a class="sidebar-link${activeId === 'topik-exam' ? ' active' : ''}" href="${rootPrefix}exam.html">
          <span class="lesson-dot">🎯</span>
          <span>Phòng Tạo Đề 3 Cuốn (204 câu)</span>
        </a>
        <a class="sidebar-link${activeId === 'vocab-reader' ? ' active' : ''}" href="${rootPrefix}vocab/reader.html">
          <span class="lesson-dot">📕</span>
          <span>Đọc sách PDF trên máy</span>
        </a>
      </div>
      ${partsHtml}
      <div class="sidebar-group">
        <div class="sidebar-group-title">TỪ ĐIỂN &amp; BẢNG SO SÁNH</div>
        ${docsHtml}
      </div>
    `;
  }

  return `
    <aside class="sidebar" id="sidebar">
      <div class="sidebar-progress-box">
        <div class="sidebar-progress-row">
          <span>${progressLabel}</span>
          <span data-progress-text>${progressInit}</span>
        </div>
        <div class="progress-track"><div class="progress-fill" data-progress-fill></div></div>
        <button type="button" class="reset-progress-btn" id="resetProgressBtn" title="Chỉ đặt lại tiến độ của riêng môn đang mở">↺ Đặt lại tiến độ môn này</button>
      </div>
      ${navBodyHtml}
      <div class="sidebar-tools-card">
        <div class="sidebar-tools-label">Công cụ đọc &amp; Cài App</div>
        <div class="sidebar-tools-row">
          <button type="button" class="icon-btn" id="fontDecBtn" title="Thu nhỏ cỡ chữ" aria-label="Thu nhỏ cỡ chữ">A−</button>
          <button type="button" class="icon-btn" id="fontIncBtn" title="Phóng to cỡ chữ" aria-label="Phóng to cỡ chữ">A+</button>
          ${showFlowToggle ? '<button type="button" class="icon-btn" id="flowToggleBtn" title="Bật/Tắt hiệu ứng Flow SVG" aria-label="Bật hoặc tắt hiệu ứng Flow trên sơ đồ SVG" aria-pressed="true">✨</button>' : ''}
        </div>
        <button type="button" class="btn btn-primary" data-pwa-install style="display:none;margin-bottom:8px;">📲 Cài thành App điện thoại</button>
        <button type="button" class="btn btn-secondary" data-local-guide>💻 Kéo về học Local</button>
      </div>
    </aside>
    <div class="sidebar-backdrop" id="sidebarBackdrop"></div>
  `;
}

function buildPageShell({
  title,
  rootPrefix,
  activeId,
  book = 'grammar',
  lessonId = '',
  toc = [],
  contentHtml,
  wide = false,
  studyBar = null,
  includeExamJs = false,
}) {
  const isLibrary = book === 'library';
  const hasToc = !isLibrary && toc.length > 0;
  const tocHtml = hasToc
    ? `
      <aside class="toc-aside" aria-label="Mục lục bài học">
        <div class="toc-title">Mục lục bài học</div>
        <ul class="toc-list">
          ${toc
            .map(
              (item) =>
                `<li class="toc-item level-${item.level}"><a href="#${item.id}">${escapeHtml(item.text)}</a></li>`
            )
            .join('\n')}
        </ul>
      </aside>`
    : '';

  const mobileTocHtml = hasToc
    ? `
      <details class="mobile-toc">
        <summary><span>📑 Mục lục nhanh (${toc.length} phần)</span><span style="color:var(--accent);font-size:12px;">Bấm để mở ▾</span></summary>
        <ul class="mobile-toc-list">
          ${toc
            .map(
              (item) =>
                `<li class="level-${item.level}"><a href="#${item.id}">${escapeHtml(item.text)}</a></li>`
            )
            .join('\n')}
        </ul>
      </details>`
    : '';

  const studyBarHtml = studyBar
    ? `
      <nav class="mobile-study-bar" aria-label="Điều hướng nhanh bài học">
        <a class="msb-btn" href="${studyBar.prevHref}">← ${escapeHtml(studyBar.prevLabel)}</a>
        <button type="button" class="msb-btn msb-done" data-complete-toggle>○ Hoàn thành</button>
        <a class="msb-btn" href="${studyBar.nextHref}">${escapeHtml(studyBar.nextLabel)} →</a>
      </nav>`
    : '';

  let topbarLeftHtml = '';
  let topbarRightExtra = '';
  let searchPlaceholder = 'Tìm nhanh...';

  if (isLibrary) {
    topbarLeftHtml = `
      <a class="brand" href="${rootPrefix}index.html">
        <span class="brand-mark">한</span>
        <span>TOPIK II Academy</span>
      </a>
    `;
    searchPlaceholder = 'Tìm trong cả 3 cuốn (느라고, 바람에, 한자어, 원고지, 문어체, 53번...)';
  } else if (book === 'writing') {
    topbarLeftHtml = `
      <button type="button" class="icon-btn menu-btn" id="menuToggle" aria-label="Mở menu môn học">☰</button>
      <a class="back-subjects-pill" href="${rootPrefix}index.html" title="Quay về chọn sách">←<span class="back-label"> Đổi sách</span></a>
      <span class="topbar-divider"></span>
      <a class="brand" href="${rootPrefix}writing/index.html">
        <span class="brand-mark" style="background:#5e507f;">쓰</span>
        <span>TOPIK 쓰기의 모든 것</span>
      </a>
    `;
    topbarRightExtra = `<span class="progress-pill" data-progress-pill>✓ 0/12 bài</span>`;
    searchPlaceholder = 'Tìm công thức Viết 51–54 (원고지, 문어체, 양해, 전망, 반면에...)';
  } else if (book === 'vocab') {
    topbarLeftHtml = `
      <button type="button" class="icon-btn menu-btn" id="menuToggle" aria-label="Mở menu môn học">☰</button>
      <a class="back-subjects-pill" href="${rootPrefix}index.html" title="Quay về chọn sách">←<span class="back-label"> Đổi sách</span></a>
      <span class="topbar-divider"></span>
      <a class="brand" href="${rootPrefix}vocab/index.html">
        <span class="brand-mark" style="background:#b85c4c;">30</span>
        <span>TOPIK in 30 Days</span>
      </a>
    `;
    topbarRightExtra = `<span class="progress-pill" data-progress-pill>✓ 0/10 chặng</span>`;
    searchPlaceholder = 'Tìm trong 30 Ngày Từ vựng (성격, 경제, 환경, 한자어, 속담...)';
  } else {
    topbarLeftHtml = `
      <button type="button" class="icon-btn menu-btn" id="menuToggle" aria-label="Mở menu môn học">☰</button>
      <a class="back-subjects-pill" href="${rootPrefix}index.html" title="Quay về chọn sách">←<span class="back-label"> Đổi sách</span></a>
      <span class="topbar-divider"></span>
      <a class="brand" href="${rootPrefix}grammar.html">
        <span class="brand-mark" style="background:#286e62;">문</span>
        <span>Ngữ pháp Trung cấp</span>
      </a>
    `;
    topbarRightExtra = `<span class="progress-pill" data-progress-pill>✓ 0/12 bài</span>`;
    searchPlaceholder = 'Tìm mẫu ngữ pháp (느라고, 바람에, 다면, 간접화법, 피동...)';
  }

  const mainClass = isLibrary ? 'main-wrap no-sidebar' : `main-wrap${hasToc ? '' : ' no-toc'}`;
  const containerClass = isLibrary ? 'content-container portal-narrow' : `content-container${wide ? ' wide' : ''}`;

  const searchScopeBar = isLibrary
    ? ''
    : `
      <div class="search-scope-bar">
        <button type="button" class="search-scope-btn active" data-search-scope="${book}">Chỉ trong ${book === 'vocab' ? 'TOPIK in 30 Days' : book === 'writing' ? 'Viết TOPIK 51–54' : 'Ngữ pháp Trung cấp'}</button>
        <button type="button" class="search-scope-btn" data-search-scope="all">Cả 3 cuốn sách</button>
      </div>`;

  return `<!DOCTYPE html>
<html lang="vi" data-theme="light">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)} — TOPIK II Academy</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&family=Noto+Sans+KR:wght@400;500;700;800&display=swap" rel="stylesheet" media="print" onload="this.media='all'" />
  <noscript><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&family=Noto+Sans+KR:wght@400;500;700;800&display=swap" rel="stylesheet" /></noscript>
  <link rel="icon" type="image/png" sizes="192x192" href="${rootPrefix}assets/icon-192.png" />
  <link rel="icon" type="image/svg+xml" href="${rootPrefix}assets/app-icon.svg" />
  <link rel="apple-touch-icon" sizes="180x180" href="${rootPrefix}assets/apple-touch-icon.png" />
  <link rel="manifest" href="${rootPrefix}manifest.webmanifest" />
  <meta name="theme-color" content="#f5f2eb" />
  <meta name="mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
  <meta name="apple-mobile-web-app-title" content="TOPIK Study" />
  <script>(function(){try{var t=localStorage.getItem('topik_theme_v2')||'light';document.documentElement.setAttribute('data-theme',t);var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content',t==='dark'?'#1d1f26':'#f5f2eb');}catch(e){}})();</script>
  <link rel="stylesheet" href="${rootPrefix}static/styles.css?v=${ASSET_VER}" />
</head>
<body data-root="${rootPrefix}" data-lesson-id="${lessonId}" data-book="${book}" class="${studyBar ? 'has-study-bar' : ''}">
  <a class="skip-link" href="#main-content">Chuyển tới nội dung chính</a>
  <div class="read-progress" id="readProgress"></div>

  <header class="topbar">
    <div class="topbar-left">
      ${topbarLeftHtml}
    </div>
    <div class="topbar-right">
      <button type="button" class="search-trigger" id="searchTrigger" aria-label="Tìm kiếm">
        <span>🔍 <span class="search-label">${isLibrary ? 'Tìm ngữ pháp, từ vựng...' : 'Tìm trong sách...'}</span></span>
        <span class="kbd">Ctrl K</span>
      </button>
      ${topbarRightExtra}
      ${!isLibrary ? '<button type="button" class="icon-btn" id="focusModeToggle" aria-label="Bật chế độ Đọc tập trung" title="Chế độ Đọc tập trung (ẩn thanh bên)">📖</button>' : ''}
      <button type="button" class="icon-btn" id="themeToggle" aria-label="Đổi giao diện Sáng/Tối">🌙</button>
    </div>
  </header>

  <div class="app-shell">
    ${buildSidebarHtml(rootPrefix, activeId, book)}

    <main id="main-content" class="${mainClass}">
      <div class="${containerClass}">
        ${mobileTocHtml}
        ${contentHtml}
      </div>
    </main>

    ${tocHtml}
  </div>

  ${studyBarHtml}

  <!-- Global Search Modal -->
  <div class="modal-overlay" id="searchModal" role="dialog" aria-modal="true" aria-label="Tìm kiếm">
    <div class="search-modal">
      <div class="search-input-row">
        <span>🔍</span>
        <input type="text" id="globalSearchInput" placeholder="${searchPlaceholder}" autocomplete="off" />
        <span class="kbd">ESC</span>
      </div>
      ${searchScopeBar}
      <div class="search-results" id="globalSearchResults"></div>
    </div>
  </div>

  <!-- SVG Zoom Lightbox -->
  <div class="lightbox-overlay" id="lightboxOverlay" role="dialog" aria-modal="true" aria-label="Phóng to sơ đồ">
    <div class="lightbox-bar">
      <strong id="lightboxTitle">Sơ đồ Vector SVG</strong>
      <div class="lightbox-controls">
        <button type="button" id="lbZoomOut">−</button>
        <button type="button" id="lbZoomReset">100%</button>
        <button type="button" id="lbZoomIn">+</button>
        <button type="button" id="lbClose">✕ Đóng</button>
      </div>
    </div>
    <div class="lightbox-body">
      <img id="lightboxImg" src="" alt="Sơ đồ phóng to" />
    </div>
  </div>

  <button type="button" class="back-to-top" id="backToTopBtn" title="Lên đầu trang" aria-label="Quay lên đầu trang">↑</button>
  <div class="toast-banner" id="toastBanner" role="status" aria-live="polite"></div>

  <!-- Local Clone & Run Guide Modal -->
  <div class="modal-overlay" id="localGuideModal" role="dialog" aria-modal="true" aria-label="Hướng dẫn kéo repo về máy học Local">
    <div class="pwa-modal" style="max-width:560px;">
      <div class="pwa-modal-head">
        <div class="pwa-modal-brand">
          <img src="${rootPrefix}assets/icon-192.png" alt="TOPIK Study Icon" />
          <div>
            <strong style="display:block;color:var(--text-strong);font-size:15.5px;">Kéo về máy tính học Local (100% Offline)</strong>
            <span style="font-size:12.5px;color:var(--text-muted);">Chỉ cần Git + Node.js — không cần cài thêm thư viện nào</span>
          </div>
        </div>
        <button type="button" class="icon-btn" id="localGuideCloseBtn" aria-label="Đóng">✕</button>
      </div>
      <div class="pwa-modal-body">
        <ol class="pwa-steps">
          <li>
            <span class="pwa-step-num">1</span>
            <div style="flex:1;min-width:0;">
              <strong>Kéo (clone) repo về máy:</strong>
              <div class="code-block-wrap" style="margin:8px 0 0;">
                <div class="code-block-header"><span>bash</span><button type="button" class="copy-code-btn">Sao chép</button></div>
                <pre><code>git clone https://github.com/Ghost-rider-HCMUT/TOPIK.git
cd TOPIK</code></pre>
              </div>
            </div>
          </li>
          <li>
            <span class="pwa-step-num">2</span>
            <div style="flex:1;min-width:0;">
              <strong>Build trang web tĩnh vào thư mục <code>dist/</code>:</strong>
              <div class="code-block-wrap" style="margin:8px 0 0;">
                <div class="code-block-header"><span>bash</span><button type="button" class="copy-code-btn">Sao chép</button></div>
                <pre><code>node site-builder/build.mjs</code></pre>
              </div>
            </div>
          </li>
          <li>
            <span class="pwa-step-num">3</span>
            <div style="flex:1;min-width:0;">
              <strong>Mở học ngay không cần mạng:</strong> Nhấp đúp mở file <code>dist/index.html</code> bằng Chrome / Edge / Firefox. Sau này khi có bài mới chỉ cần chạy:
              <div class="code-block-wrap" style="margin:8px 0 0;">
                <div class="code-block-header"><span>bash</span><button type="button" class="copy-code-btn">Sao chép</button></div>
                <pre><code>git pull
node site-builder/build.mjs</code></pre>
              </div>
            </div>
          </li>
        </ol>
      </div>
    </div>
  </div>

  <!-- PWA Install Guide Modal -->
  <div class="modal-overlay" id="pwaInstallModal" role="dialog" aria-modal="true" aria-label="Hướng dẫn cài thành ứng dụng">
    <div class="pwa-modal">
      <div class="pwa-modal-head">
        <div class="pwa-modal-brand">
          <img src="${rootPrefix}assets/icon-192.png" alt="TOPIK Study Icon" />
          <div>
            <strong style="display:block;color:var(--text-strong);font-size:15.5px;">Cài TOPIK Study thành App</strong>
            <span style="font-size:12.5px;color:var(--text-muted);">Mở toàn màn hình từ icon màn hình chính</span>
          </div>
        </div>
        <button type="button" class="icon-btn" id="pwaCloseBtn" aria-label="Đóng">✕</button>
      </div>
      <div class="pwa-modal-body" id="pwaModalBody"></div>
    </div>
  </div>

  ${
    contentHtml.includes('class="mermaid"')
      ? `<script type="module">
    import mermaid from 'https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs';
    mermaid.initialize({
      startOnLoad: true,
      theme: 'dark',
      themeVariables: {
        darkMode: true,
        background: '#0f172a',
        primaryColor: '#172554',
        primaryTextColor: '#f8fafc',
        primaryBorderColor: '#38bdf8',
        secondaryColor: '#064e3b',
        tertiaryColor: '#2e1065',
        lineColor: '#38bdf8',
        fontFamily: 'Inter, Noto Sans KR, Segoe UI, Arial, sans-serif',
      },
      flowchart: { curve: 'basis', htmlLabels: true },
    });
  </script>`
      : ''
  }
  <script defer src="${rootPrefix}static/app.js?v=${ASSET_VER}"></script>
  ${lessonId && book === 'vocab' ? `<script defer src="${rootPrefix}static/vocab-cards.js?v=${ASSET_VER}"></script>` : ''}
  ${lessonId && book === 'grammar' ? `<script defer src="${rootPrefix}static/grammar-cards.js?v=${ASSET_VER}"></script>` : ''}
  ${lessonId && book === 'writing' ? `<script defer src="${rootPrefix}static/writing-studio.js?v=${ASSET_VER}"></script>` : ''}
  ${lessonId ? `<script defer src="${rootPrefix}static/flow-labs.js?v=${ASSET_VER}"></script>` : ''}
  ${lessonId || includeExamJs ? `<script defer src="${rootPrefix}static/topik-exam-extra.js?v=${ASSET_VER}"></script><script defer src="${rootPrefix}static/topik-exam.js?v=${ASSET_VER}"></script>` : ''}
</body>
</html>`;
}

function estimateReadMinutes(mdText) {
  const words = stripTags(mdText).split(/\s+/).filter(Boolean).length;
  return Math.max(8, Math.round(words / 200));
}

function extractSearchEntries(mdText, urlBase, category, pageTitle, toc, book = 'grammar') {
  const entries = [];
  const plainFull = stripTags(mdText);
  entries.push({
    book,
    title: pageTitle,
    category,
    url: urlBase,
    text: plainFull.slice(0, 700),
  });

  const sections = mdText.split(/^##\s+/m);
  for (let sIdx = 1; sIdx < sections.length; sIdx++) {
    const chunk = sections[sIdx];
    const nl = chunk.indexOf('\n');
    const headingRaw = (nl === -1 ? chunk : chunk.slice(0, nl)).trim();
    const bodyRaw = nl === -1 ? '' : chunk.slice(nl + 1);
    const matchingToc = toc.find((t) => t.level === 2 && t.text === stripTags(renderInline(headingRaw, './')));
    const anchor = matchingToc ? `#${matchingToc.id}` : '';
    entries.push({
      book,
      title: `${pageTitle} → ${stripTags(headingRaw)}`,
      category,
      url: urlBase + anchor,
      text: stripTags(bodyRaw).slice(0, 1400),
    });
  }
  return entries;
}

function enhanceSvgWithFlowAnimation(svgText) {
  const pulses = [];
  let idx = 0;

  for (const m of svgText.matchAll(/<line\b([^>]*marker-end="url\([^"]+\)"[^>]*)\/?>/gi)) {
    const attrs = m[1];
    const x1 = Number((attrs.match(/\bx1="([^"]+)"/i) || [])[1]);
    const y1 = Number((attrs.match(/\by1="([^"]+)"/i) || [])[1]);
    const x2 = Number((attrs.match(/\bx2="([^"]+)"/i) || [])[1]);
    const y2 = Number((attrs.match(/\by2="([^"]+)"/i) || [])[1]);
    if (![x1, y1, x2, y2].every(Number.isFinite)) continue;
    const dist = Math.hypot(x2 - x1, y2 - y1);
    if (dist < 18) continue;
    const stroke = ((attrs.match(/\bstroke="([^"]+)"/i) || [])[1] || '#38bdf8').trim();
    const dur = Math.min(3.0, Math.max(1.4, dist / 145)).toFixed(2);
    const begin = ((idx * 0.22) % 1.8).toFixed(2);
    const pathD = `M ${x1} ${y1} L ${x2} ${y2}`;
    pulses.push(
      `  <circle r="3.8" fill="${stroke}" opacity="0.92">` +
        `<animateMotion dur="${dur}s" begin="${begin}s" repeatCount="indefinite" path="${pathD}"/>` +
      `</circle>` +
      `<circle r="2" fill="#ffffff" opacity="0.95">` +
        `<animateMotion dur="${dur}s" begin="${begin}s" repeatCount="indefinite" path="${pathD}"/>` +
      `</circle>`
    );
    idx++;
  }

  for (const m of svgText.matchAll(/<path\b([^>]*marker-end="url\([^"]+\)"[^>]*)\/?>/gi)) {
    const attrs = m[1];
    const dMatch = attrs.match(/\bd="([^"]+)"/i);
    if (!dMatch) continue;
    const pathD = dMatch[1].trim();
    const stroke = ((attrs.match(/\bstroke="([^"]+)"/i) || [])[1] || '#38bdf8').trim();
    const dur = '2.20';
    const begin = ((idx * 0.24) % 1.9).toFixed(2);
    pulses.push(
      `  <circle r="3.8" fill="${stroke}" opacity="0.92">` +
        `<animateMotion dur="${dur}s" begin="${begin}s" repeatCount="indefinite" path="${pathD}"/>` +
      `</circle>` +
      `<circle r="2" fill="#ffffff" opacity="0.95">` +
        `<animateMotion dur="${dur}s" begin="${begin}s" repeatCount="indefinite" path="${pathD}"/>` +
      `</circle>`
    );
    idx++;
  }

  if (pulses.length === 0) return svgText;

  const extraCss = `
      @media (prefers-reduced-motion: reduce) {
        .flow-pulses { display: none; }
      }
  `;

  let enhanced = svgText;
  if (enhanced.includes('</style>')) {
    enhanced = enhanced.replace('</style>', `${extraCss}    </style>`);
  }
  const group = `\n  <g class="flow-pulses" pointer-events="none">\n${pulses.join('\n')}\n  </g>\n</svg>`;
  enhanced = enhanced.replace(/<\/svg>\s*$/i, group);
  return enhanced;
}

function minifyCss(css) {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*([{}:;,>~])\s*/g, '$1')
    .replace(/;}/g, '}')
    .trim();
}

function compactJs(js) {
  // Safe line-based compaction: strips full-line // comments & leading indentation while leaving template literals intact
  let inTemplate = false;
  const out = [];
  for (const rawLine of js.split(/\r?\n/)) {
    const t = rawLine.trim();
    if (!inTemplate) {
      if (!t || t.startsWith('//')) continue;
      out.push(t);
    } else {
      out.push(rawLine);
    }
    // Count unescaped backticks to track multi-line template literals safely
    const ticks = (rawLine.match(/(?<!\\)`/g) || []).length;
    if (ticks % 2 === 1) inTemplate = !inTemplate;
  }
  return out.join('\n');
}

function cleanAndPrepareDist() {
  fs.rmSync(DIST_DIR, { recursive: true, force: true });
  fs.mkdirSync(path.join(DIST_DIR, 'lessons'), { recursive: true });
  fs.mkdirSync(path.join(DIST_DIR, 'docs'), { recursive: true });
  fs.mkdirSync(path.join(DIST_DIR, 'vocab'), { recursive: true });
  fs.mkdirSync(path.join(DIST_DIR, 'writing'), { recursive: true });
  fs.mkdirSync(path.join(DIST_DIR, 'assets'), { recursive: true });
  fs.mkdirSync(path.join(DIST_DIR, 'assets-static'), { recursive: true });
  fs.mkdirSync(path.join(DIST_DIR, 'static'), { recursive: true });

  const rawCss = fs.readFileSync(path.join(__dirname, 'styles.css'), 'utf8');
  fs.writeFileSync(path.join(DIST_DIR, 'static', 'styles.css'), minifyCss(rawCss), 'utf8');
  for (const jsFile of ['app.js', 'flow-labs.js', 'vocab-cards.js', 'grammar-cards.js', 'writing-studio.js', 'topik-exam-extra.js', 'topik-exam.js']) {
    const rawJs = fs.readFileSync(path.join(__dirname, jsFile), 'utf8');
    fs.writeFileSync(path.join(DIST_DIR, 'static', jsFile), compactJs(rawJs), 'utf8');
  }

  let copiedSvgs = 0;
  let animatedCount = 0;
  if (fs.existsSync(ASSETS_SRC)) {
    const svgFiles = fs.readdirSync(ASSETS_SRC);
    for (const f of svgFiles) {
      const srcPath = path.join(ASSETS_SRC, f);
      if (f.endsWith('.svg')) {
        copiedSvgs++;
        const rawSvg = fs.readFileSync(srcPath, 'utf8');
        fs.writeFileSync(path.join(DIST_DIR, 'assets-static', f), rawSvg, 'utf8');
        const animSvg = enhanceSvgWithFlowAnimation(rawSvg);
        if (animSvg !== rawSvg) animatedCount++;
        fs.writeFileSync(path.join(DIST_DIR, 'assets', f), animSvg, 'utf8');
      } else {
        fs.copyFileSync(srcPath, path.join(DIST_DIR, 'assets', f));
      }
    }
  }

  fs.writeFileSync(path.join(DIST_DIR, '.nojekyll'), '', 'utf8');
  return { copiedSvgs, animatedCount };
}

function build() {
  const startMs = Date.now();
  const { copiedSvgs, animatedCount } = cleanAndPrepareDist();
  const searchIndex = [];
  const enrichedGrammar = [];
  const enrichedVocab = [];

  // 1. Build 12 Intermediate Korean Grammar Lessons
  for (let idx = 0; idx < GRAMMAR_META.length; idx++) {
    const meta = GRAMMAR_META[idx];
    const mdPath = path.join(GRAMMAR_DIR, meta.file);
    const mdText = fs.readFileSync(mdPath, 'utf8');
    const h1Match = mdText.match(/^#\s+(.+)$/m);
    const fullTitle = h1Match ? h1Match[1].replace(/`/g, '').trim() : meta.shortTitle;
    const readMin = estimateReadMinutes(mdText);
    const part = GRAMMAR_PARTS.find((p) => p.lessons.includes(meta.num));

    const { html, toc, imgCount } = parseMarkdown(mdText, {
      rootPrefix: '../',
      pageSlug: meta.id,
      collectToc: true,
    });

    const prev = idx > 0 ? GRAMMAR_META[idx - 1] : null;
    const next = idx < GRAMMAR_META.length - 1 ? GRAMMAR_META[idx + 1] : null;

    const lessonHtml = `
      <section class="lesson-hero">
        <div class="lesson-hero-top">
          <div class="breadcrumb">
            <a href="../index.html">Thư viện</a>
            <span>›</span>
            <a href="../grammar.html">Ngữ pháp Trung cấp</a>
            <span>›</span>
            <span>${part.tag}</span>
          </div>
          <button type="button" class="btn btn-success" data-complete-toggle>○ Đánh dấu hoàn thành bài này</button>
        </div>
        <h1>${escapeHtml(fullTitle)}</h1>
        <div class="lesson-meta-row">
          <span class="meta-chip">📘 Bài ${meta.num} / 12</span>
          <span class="meta-chip">🃏 Thẻ Công thức 3D + 🔊</span>
          <a class="meta-chip" href="#topikExamArena" style="border-color:var(--accent);color:var(--accent);">🎯 6 câu đề thi thật TOPIK II ↓</a>
          ${imgCount > 0 ? `<span class="meta-chip">📐 ${imgCount} sơ đồ SVG</span>` : ''}
          <span class="meta-chip">👁️ Bảng Che nghĩa tự kiểm tra</span>
        </div>
      </section>

      <section id="grammarPracticeStudio" aria-label="Thẻ công thức và luyện phản xạ ngữ pháp"></section>

      <section id="interactiveFlowLab" class="flow-lab-host" aria-label="Mô phỏng ngữ pháp tương tác"></section>

      <article class="article-body">
        ${html}
      </article>

      <section id="topikExamArena" class="ex-host" aria-label="Luyện đề thi TOPIK II thực chiến"></section>

      <footer class="lesson-footer-nav">
        <div class="complete-banner">
          <div>
            <strong style="display:block;color:var(--text-strong);font-size:15.5px;">Bạn đã nắm chắc và làm hết bài tập Bài ${meta.num}?</strong>
            <span style="font-size:13.5px;color:var(--text-muted);">Đánh dấu hoàn thành để lưu tiến độ tự động trên trình duyệt.</span>
          </div>
          <button type="button" class="btn btn-success" data-complete-toggle>○ Đánh dấu hoàn thành bài này</button>
        </div>
        <div class="prev-next-grid">
          ${
            prev
              ? `<a class="nav-card prev" href="./${prev.file.replace(/\.md$/, '.html')}">
                  <span class="nav-card-dir">← Bài trước</span>
                  <span class="nav-card-title">Bài ${prev.num}: ${escapeHtml(prev.shortTitle)}</span>
                </a>`
              : `<a class="nav-card prev" href="../grammar.html">
                  <span class="nav-card-dir">← Tổng quan</span>
                  <span class="nav-card-title">Quay lại Lộ trình 12 Bài Ngữ pháp</span>
                </a>`
          }
          ${
            next
              ? `<a class="nav-card next" href="./${next.file.replace(/\.md$/, '.html')}">
                  <span class="nav-card-dir">Bài tiếp theo →</span>
                  <span class="nav-card-title">Bài ${next.num}: ${escapeHtml(next.shortTitle)}</span>
                </a>`
              : `<a class="nav-card next" href="../docs/tu-dien-ngu-phap.html">
                  <span class="nav-card-dir">Tra cứu →</span>
                  <span class="nav-card-title">Từ điển 100+ Mẫu Ngữ pháp Trung cấp</span>
                </a>`
          }
        </div>
      </footer>
    `;

    const outHtmlName = meta.file.replace(/\.md$/, '.html');
    const pageHtml = buildPageShell({
      title: `Bài ${meta.num}: ${meta.shortTitle}`,
      rootPrefix: '../',
      activeId: meta.id,
      book: 'grammar',
      lessonId: meta.id,
      toc,
      contentHtml: lessonHtml,
      studyBar: {
        prevHref: prev ? `./${prev.file.replace(/\.md$/, '.html')}` : '../grammar.html',
        prevLabel: prev ? `Bài ${prev.num}` : 'Tổng quan',
        nextHref: next ? `./${next.file.replace(/\.md$/, '.html')}` : '../docs/tu-dien-ngu-phap.html',
        nextLabel: next ? `Bài ${next.num}` : 'Từ điển',
      },
    });

    fs.writeFileSync(path.join(DIST_DIR, 'lessons', outHtmlName), pageHtml, 'utf8');
    enrichedGrammar.push({ ...meta, outHtmlName, readMin, imgCount, fullTitle });
    searchIndex.push(
      ...extractSearchEntries(mdText, `lessons/${outHtmlName}`, `Ngữ pháp · Bài ${meta.num}`, `Bài ${meta.num}: ${meta.shortTitle}`, toc, 'grammar')
    );
  }

  // 2. Build Grammar Reference Docs & Glossaries
  for (const doc of DOCS_META) {
    const mdPath = path.join(DOCS_DIR, doc.srcFile);
    const mdText = fs.readFileSync(mdPath, 'utf8');
    const h1Match = mdText.match(/^#\s+(.+)$/m);
    const fullTitle = h1Match ? h1Match[1].replace(/`/g, '').trim() : doc.shortTitle;

    const { html, toc } = parseMarkdown(mdText, {
      rootPrefix: '../',
      pageSlug: doc.id,
      collectToc: true,
    });

    const glossaryBar = doc.isGlossary
      ? `
        <div class="glossary-filter-bar">
          <span>🔎</span>
          <input type="text" id="glossaryFilterInput" placeholder="${escapeHtml(doc.filterPlaceholder || 'Lọc nhanh...')}" autocomplete="off" />
          <span class="glossary-count" id="glossaryFilterCount"></span>
        </div>`
      : '';

    const docHtml = `
      <section class="lesson-hero">
        <div class="lesson-hero-top">
          <div class="breadcrumb">
            <a href="../index.html">Thư viện</a>
            <span>›</span>
            <a href="../grammar.html">Ngữ pháp Trung cấp</a>
            <span>›</span>
            <span>${escapeHtml(doc.badge)}</span>
          </div>
          <span class="meta-chip">📚 Sổ tay tra cứu</span>
        </div>
        <h1>${escapeHtml(fullTitle)}</h1>
        <p style="margin:0;color:var(--text-muted);font-size:14.5px;">${escapeHtml(doc.desc)}</p>
      </section>
      ${glossaryBar}
      <article class="article-body">
        ${html}
      </article>
    `;

    const pageHtml = buildPageShell({
      title: doc.shortTitle,
      rootPrefix: '../',
      activeId: doc.id,
      book: 'grammar',
      toc,
      contentHtml: docHtml,
    });

    fs.writeFileSync(path.join(DIST_DIR, 'docs', doc.outSlug), pageHtml, 'utf8');
    searchIndex.push(
      ...extractSearchEntries(mdText, `docs/${doc.outSlug}`, doc.badge, doc.shortTitle, toc, 'grammar')
    );
  }

  // 3. Build 10 Vocab 30-Day Chapters (Day 01 -> Day 30)
  for (let idx = 0; idx < VOCAB_META.length; idx++) {
    const meta = VOCAB_META[idx];
    const mdPath = path.join(VOCAB_DIR, meta.file);
    const mdText = fs.readFileSync(mdPath, 'utf8');
    const h1Match = mdText.match(/^#\s+(.+)$/m);
    const fullTitle = h1Match ? h1Match[1].replace(/`/g, '').trim() : meta.shortTitle;
    const readMin = estimateReadMinutes(mdText);
    const stageObj = VOCAB_STAGES.find((s) => s.units.includes(meta.num));

    const { html, toc } = parseMarkdown(mdText, {
      rootPrefix: '../',
      pageSlug: meta.id,
      collectToc: true,
    });

    const prev = idx > 0 ? VOCAB_META[idx - 1] : null;
    const next = idx < VOCAB_META.length - 1 ? VOCAB_META[idx + 1] : null;

    const unitHtml = `
      <section class="lesson-hero">
        <div class="lesson-hero-top">
          <div class="breadcrumb">
            <a href="../index.html">Thư viện</a>
            <span>›</span>
            <a href="./index.html">TOPIK in 30 Days</a>
            <span>›</span>
            <span>${stageObj.tag}</span>
          </div>
          <button type="button" class="btn btn-success" data-complete-toggle>○ Đánh dấu hoàn thành chặng này</button>
        </div>
        <h1>${escapeHtml(fullTitle)}</h1>
        <div class="lesson-meta-row">
          <span class="meta-chip">🗓️ Chặng ${meta.num} / 10 (${meta.days})</span>
          <span class="meta-chip">🎴 60 Thẻ 3D (20 từ/ngày) + 🔊</span>
          <a class="meta-chip" href="#topikExamArena" style="border-color:var(--accent);color:var(--accent);">🎯 6 câu đề thi thật TOPIK II ↓</a>
          <a class="meta-chip" href="./tu-dien-han-han.html">📖 Sổ tay Hán-Hàn</a>
        </div>
      </section>

      <section id="vocabFlashcardStudio" aria-label="Thẻ học từ vựng tương tác"></section>

      <section id="interactiveFlowLab" class="flow-lab-host" aria-label="Mô phỏng mạng từ vựng và ứng dụng TOPIK"></section>

      <article class="article-body">
        ${html}
      </article>

      <section id="topikExamArena" class="ex-host" aria-label="Luyện đề thi TOPIK II thực chiến"></section>

      <footer class="lesson-footer-nav">
        <div class="complete-banner">
          <div>
            <strong style="display:block;color:var(--text-strong);font-size:15.5px;">Bạn đã thuộc bộ từ vựng &amp; làm xong Quiz ${meta.days}?</strong>
            <span style="font-size:13.5px;color:var(--text-muted);">Đánh dấu hoàn thành để lưu tiến độ riêng của cuốn TOPIK in 30 Days.</span>
          </div>
          <button type="button" class="btn btn-success" data-complete-toggle>○ Đánh dấu hoàn thành chặng này</button>
        </div>
        <div class="prev-next-grid">
          ${
            prev
              ? `<a class="nav-card prev" href="./${prev.file.replace(/\.md$/, '.html')}">
                  <span class="nav-card-dir">← Chặng trước</span>
                  <span class="nav-card-title">${escapeHtml(prev.shortTitle)}</span>
                </a>`
              : `<a class="nav-card prev" href="./index.html">
                  <span class="nav-card-dir">← Tổng quan</span>
                  <span class="nav-card-title">Quay lại Lộ trình TOPIK in 30 Days</span>
                </a>`
          }
          ${
            next
              ? `<a class="nav-card next" href="./${next.file.replace(/\.md$/, '.html')}">
                  <span class="nav-card-dir">Chặng tiếp theo →</span>
                  <span class="nav-card-title">${escapeHtml(next.shortTitle)}</span>
                </a>`
              : `<a class="nav-card next" href="./tu-dien-han-han.html">
                  <span class="nav-card-dir">Tra cứu →</span>
                  <span class="nav-card-title">Sổ tay Hán-Hàn, Phó từ &amp; Biểu đồ Câu 53</span>
                </a>`
          }
        </div>
      </footer>
    `;

    const outHtmlName = meta.file.replace(/\.md$/, '.html');
    const pageHtml = buildPageShell({
      title: `${meta.shortTitle}`,
      rootPrefix: '../',
      activeId: meta.id,
      book: 'vocab',
      lessonId: meta.id,
      toc,
      contentHtml: unitHtml,
      studyBar: {
        prevHref: prev ? `./${prev.file.replace(/\.md$/, '.html')}` : './index.html',
        prevLabel: prev ? `Chặng ${prev.num}` : 'Tổng quan',
        nextHref: next ? `./${next.file.replace(/\.md$/, '.html')}` : './tu-dien-han-han.html',
        nextLabel: next ? `Chặng ${next.num}` : 'Sổ tay',
      },
    });

    fs.writeFileSync(path.join(DIST_DIR, 'vocab', outHtmlName), pageHtml, 'utf8');
    enrichedVocab.push({ ...meta, outHtmlName, readMin, fullTitle });
    searchIndex.push(
      ...extractSearchEntries(mdText, `vocab/${outHtmlName}`, `TOPIK 30 Ngày · ${meta.days}`, meta.shortTitle, toc, 'vocab')
    );
  }

  // 3b. Build Vocab Hanja & Adverbs Glossary (vocab/tu-dien-han-han.html)
  {
    const mdPath = path.join(DOCS_DIR, VOCAB_GLOSSARY_META.srcFile);
    const mdText = fs.readFileSync(mdPath, 'utf8');
    const h1Match = mdText.match(/^#\s+(.+)$/m);
    const fullTitle = h1Match ? h1Match[1].replace(/`/g, '').trim() : VOCAB_GLOSSARY_META.shortTitle;
    const { html, toc } = parseMarkdown(mdText, {
      rootPrefix: '../',
      pageSlug: VOCAB_GLOSSARY_META.id,
      collectToc: true,
    });
    const docHtml = `
      <section class="lesson-hero">
        <div class="lesson-hero-top">
          <div class="breadcrumb">
            <a href="../index.html">Thư viện</a>
            <span>›</span>
            <a href="./index.html">TOPIK in 30 Days</a>
            <span>›</span>
            <span>TRA CỨU NHANH</span>
          </div>
          <span class="meta-chip">📖 Bảng lọc trực tiếp</span>
        </div>
        <h1>${escapeHtml(fullTitle)}</h1>
        <p style="margin:0;color:var(--text-muted);font-size:14.5px;">${escapeHtml(VOCAB_GLOSSARY_META.desc)}</p>
      </section>
      <div class="glossary-filter-bar">
        <span>🔎</span>
        <input type="text" id="glossaryFilterInput" placeholder="${escapeHtml(VOCAB_GLOSSARY_META.filterPlaceholder)}" autocomplete="off" />
        <span class="glossary-count" id="glossaryFilterCount"></span>
      </div>
      <article class="article-body">${html}</article>
    `;
    fs.writeFileSync(
      path.join(DIST_DIR, 'vocab', VOCAB_GLOSSARY_META.outSlug),
      buildPageShell({
        title: VOCAB_GLOSSARY_META.shortTitle,
        rootPrefix: '../',
        activeId: VOCAB_GLOSSARY_META.id,
        book: 'vocab',
        toc,
        contentHtml: docHtml,
      }),
      'utf8'
    );
    searchIndex.push(
      ...extractSearchEntries(mdText, `vocab/${VOCAB_GLOSSARY_META.outSlug}`, 'TRA CỨU HÁN-HÀN', VOCAB_GLOSSARY_META.shortTitle, toc, 'vocab')
    );
  }

  // 3c. Build Local PDF Reader (vocab/reader.html — zero upload, opens user's local PDF files directly!)
  const readerHtml = `
    <section class="lesson-hero">
      <div class="lesson-hero-top">
        <div class="breadcrumb">
          <a href="../index.html">Thư viện</a>
          <span>›</span>
          <a href="./index.html">TOPIK in 30 Days</a>
          <span>›</span>
          <span>Trình đọc Sách PDF Cục bộ</span>
        </div>
        <a class="btn btn-secondary" href="./index.html">← Quay lại Lộ trình 30 Ngày</a>
      </div>
      <h1>📕 Trình đọc Sách PDF Cục bộ (Đọc song song ngay trên trình duyệt)</h1>
      <p style="margin:0;color:var(--text-muted);font-size:14.5px;">
        Hai cuốn PDF gốc (<em>Ngữ Pháp Tiếng Hàn Thông Dụng Trung Cấp</em> &amp; <em>TOPIK in 30 Days</em>) có dung lượng lớn nên không đẩy lên GitHub.
        Bạn có thể bấm nút bên dưới để mở trực tiếp file PDF lưu trên máy tính ngay trong khung đọc này (<strong>100% xử lý cục bộ trên trình duyệt, không tải lên mạng</strong>).
      </p>
    </section>

    <div class="pdf-reader-shell">
      <div class="pdf-reader-toolbar">
        <div id="localPdfStatus" style="font-size:13.5px;font-weight:600;color:var(--text);">
          📂 Chưa chọn file PDF nào từ máy
        </div>
        <label class="btn btn-primary" for="localPdfFileInput" style="padding:8px 14px;font-size:13px;cursor:pointer;">
          📂 Chọn file PDF trên máy (.pdf)
        </label>
        <input type="file" id="localPdfFileInput" accept="application/pdf" style="display:none;" />
      </div>
      <div id="localPdfPlaceholder" class="pdf-local-placeholder">
        <div style="font-size:44px;">📚</div>
        <strong>Chọn 1 trong 2 cuốn sách PDF đã lưu trong máy của bạn</strong>
        <p style="margin:0;max-width:540px;font-size:13.8px;">
          Ví dụ: <code>ngu-phap-tieng-han-thong-dung-trung-cap.pdf</code> hoặc <code>topikin30days-resize.pdf</code>.<br/>
          File được mở thẳng bằng <code>URL.createObjectURL</code> cục bộ — cực nhanh, không tốn băng thông.
        </p>
      </div>
      <div class="pdf-frame-wrap" style="display:none;" id="localPdfFrameWrap"></div>
      <iframe id="localPdfFrame" title="Trình đọc PDF cục bộ" style="display:none;width:100%;height:78vh;min-height:580px;border:none;background:#0b1120;"></iframe>
    </div>
  `;

  fs.writeFileSync(
    path.join(DIST_DIR, 'vocab', 'reader.html'),
    buildPageShell({
      title: 'Đọc Sách PDF Cục bộ (Ngữ pháp & TOPIK 30 Days)',
      rootPrefix: '../',
      activeId: 'vocab-reader',
      book: 'vocab',
      toc: [],
      contentHtml: readerHtml,
      wide: true,
    }),
    'utf8'
  );

  // 3d. Build Vocab 30 Days Hub Dashboard (vocab/index.html)
  const vocabStagesGridHtml = VOCAB_STAGES.map((st) => {
    const cards = st.units
      .map((num) => {
        const v = enrichedVocab.find((x) => x.num === num);
        return `
          <a class="lesson-card" href="./${v.outHtmlName}" data-lesson-id="${v.id}" data-lesson-num="${v.num}">
            <div>
              <div class="lesson-card-top">
                <span class="lesson-num-pill">CHẶNG ${String(v.num).padStart(2, '0')} · ${v.days}</span>
                <span class="lesson-status-pill">Chưa học</span>
              </div>
              <h3>${escapeHtml(v.shortTitle)}</h3>
              <p>${escapeHtml(v.summary)}</p>
            </div>
            <div class="lesson-card-meta">
              <span>🎴 60 Thẻ 3D + 🔊</span>
              <span>📅 Lọc từng Day 1–3</span>
              <span>⚡ Quiz 10 câu</span>
            </div>
          </a>`;
      })
      .join('');

    return `
      <section class="part-section" id="${st.id}">
        <div class="part-header">
          <div>
            <span class="part-tag">${st.tag}</span>
            <h2>${escapeHtml(st.title)}</h2>
            <p class="part-desc">${escapeHtml(st.desc)}</p>
          </div>
        </div>
        <div class="cards-grid">${cards}</div>
      </section>`;
  }).join('');

  const vocabHubHtml = `
    <section class="hero-card">
      <div class="hero-badge">🗓️ CUỐN 2 · TOPIK IN 30 DAYS (TỪ VỰNG TRUNG CẤP 30 NGÀY CHINH PHỤC TOPIK II)</div>
      <h1>Lộ trình 30 Ngày Làm chủ Từ vựng TOPIK II</h1>
      <p class="hero-lead">
        Hệ thống hóa trọn bộ <strong>Day 01 → Day 30</strong> thành <strong>10 chặng học theo chủ đề thi thật</strong>, đi kèm <strong>10 Mô phỏng Mạng Từ vựng &amp; Gốc Hán-Hàn (Interactive Labs)</strong>, cụm từ kết hợp (Collocation), bẫy đồng nghĩa/trái nghĩa và bài luyện trắc nghiệm mở/đóng đáp án.
      </p>
      <div class="hero-stats">
        <div class="stat-box">
          <div class="stat-num">600 Từ lõi</div>
          <div class="stat-label">20 từ/ngày × 30 ngày · full bảng &amp; thẻ 3D</div>
        </div>
        <div class="stat-box">
          <div class="stat-num">10 Labs</div>
          <div class="stat-label">Mô phỏng mạng từ vựng &amp; gốc Hán-Hàn</div>
        </div>
        <div class="stat-box">
          <div class="stat-num">60+ Gốc Hán</div>
          <div class="stat-label">Sổ tay Hán-Hàn + Phó từ lọc tức thì</div>
        </div>
        <div class="stat-box">
          <div class="stat-num">Đọc · Viết</div>
          <div class="stat-label">Gắn trực tiếp Câu 1–50 &amp; Viết 53–54</div>
        </div>
      </div>
      <div class="hero-actions">
        <a class="btn btn-primary" id="continueLearningBtn" href="./${enrichedVocab[0].outHtmlName}">▶ Bắt đầu Chặng 1 (Day 01–03)</a>
        <a class="btn btn-secondary" href="../exam.html">🎯 Phòng Tạo Đề 3 Cuốn (204 câu)</a>
        <a class="btn btn-secondary" href="./tu-dien-han-han.html">📖 Mở Sổ tay Hán-Hàn &amp; Phó từ</a>
        <a class="btn btn-secondary" href="./reader.html">📕 Mở Trình đọc PDF cục bộ</a>
      </div>
    </section>

    ${vocabStagesGridHtml}
  `;

  fs.writeFileSync(
    path.join(DIST_DIR, 'vocab', 'index.html'),
    buildPageShell({
      title: 'TOPIK in 30 Days — Từ vựng 30 Ngày',
      rootPrefix: '../',
      activeId: 'vocab-home',
      book: 'vocab',
      toc: [],
      contentHtml: vocabHubHtml,
      wide: true,
    }),
    'utf8'
  );

  // 4. Build Grammar Hub Dashboard (grammar.html)
  const partsGridHtml = GRAMMAR_PARTS.map((part) => {
    const cards = part.lessons
      .map((num) => {
        const l = enrichedGrammar.find((x) => x.num === num);
        return `
          <a class="lesson-card" href="./lessons/${l.outHtmlName}" data-lesson-id="${l.id}" data-lesson-num="${l.num}">
            <div>
              <div class="lesson-card-top">
                <span class="lesson-num-pill">BÀI ${String(l.num).padStart(2, '0')}</span>
                <span class="lesson-status-pill">Chưa học</span>
              </div>
              <h3>${escapeHtml(l.shortTitle)}</h3>
              <p>${escapeHtml(l.summary)}</p>
            </div>
            <div class="lesson-card-meta">
              <span>⏱ ~${l.readMin} phút</span>
              ${l.imgCount > 0 ? `<span>📐 ${l.imgCount} sơ đồ SVG</span>` : '<span>🎬 Live Grammar Lab</span>'}
              <span>🎯 Quiz + Đáp án</span>
            </div>
          </a>`;
      })
      .join('');

    return `
      <section class="part-section" id="${part.id}">
        <div class="part-header">
          <div>
            <span class="part-tag">${part.tag}</span>
            <h2>${escapeHtml(part.title)}</h2>
            <p class="part-desc">${escapeHtml(part.desc)}</p>
          </div>
        </div>
        <div class="cards-grid">${cards}</div>
      </section>`;
  }).join('');

  const docsCardsHtml = DOCS_META.map(
    (d) => `
      <a class="lesson-card" href="./docs/${d.outSlug}">
        <div>
          <div class="lesson-card-top">
            <span class="lesson-num-pill">${escapeHtml(d.badge)}</span>
            <span class="lesson-status-pill">${d.isGlossary ? 'Có bộ lọc nhanh' : 'Kế hoạch 4 tuần'}</span>
          </div>
          <h3>${escapeHtml(d.shortTitle)}</h3>
          <p>${escapeHtml(d.desc)}</p>
        </div>
      </a>`
  ).join('');

  const grammarHubHtml = `
    <section class="hero-card">
      <div class="hero-badge">🇰🇷 CUỐN 1 · NGỮ PHÁP TIẾNG HÀN THÔNG DỤNG TRUNG CẤP (KOREAN GRAMMAR IN USE)</div>
      <h1>Làm chủ Ngữ pháp Tiếng Hàn Trung cấp (TOPIK II)</h1>
      <p class="hero-lead">
        Trọn bộ <strong>12 chuyên đề ngữ pháp A–Z</strong> biên soạn theo cấu trúc cuốn <em>Ngữ Pháp Tiếng Hàn Thông Dụng Trung Cấp</em>: giải phẫu cách chia đuôi + bất quy tắc, so sánh sắc thái dễ nhầm, <strong>${copiedSvgs} sơ đồ tư duy SVG phóng to toàn màn hình</strong>, <strong>12 Mô phỏng tương tác</strong> và Từ điển tra cứu 100+ cấu trúc lọc tức thì.
      </p>
      <div class="hero-stats">
        <div class="stat-box">
          <div class="stat-num">12 Bài</div>
          <div class="stat-label">Phủ trọn hệ thống Ngữ pháp Trung cấp</div>
        </div>
        <div class="stat-box">
          <div class="stat-num">100+ Mẫu</div>
          <div class="stat-label">Từ điển ngữ pháp lọc tức thì</div>
        </div>
        <div class="stat-box">
          <div class="stat-num">${copiedSvgs} SVG</div>
          <div class="stat-label">Sơ đồ phân nhánh sắc thái &amp; chia đuôi</div>
        </div>
        <div class="stat-box">
          <div class="stat-num">25 Cặp</div>
          <div class="stat-label">Bảng phân biệt bẫy dễ nhầm TOPIK II</div>
        </div>
      </div>
      <div class="hero-actions">
        <a class="btn btn-primary" id="continueLearningBtn" href="./lessons/${enrichedGrammar[0].outHtmlName}">▶ Bắt đầu học Bài 1</a>
        <a class="btn btn-secondary" href="./exam.html">🎯 Phòng Tạo Đề 3 Cuốn (204 câu)</a>
        <a class="btn btn-secondary" href="./docs/tu-dien-ngu-phap.html">📖 Từ điển 100+ Ngữ pháp</a>
        <a class="btn btn-secondary" href="./docs/cap-ngu-phap-de-nham.html">⚖️ 25 Cặp Dễ nhầm</a>
        <button type="button" class="btn btn-secondary" data-local-guide>💻 Kéo về học Local</button>
      </div>
    </section>

    ${partsGridHtml}

    <section class="part-section" id="tu-dien-va-so-sanh">
      <div class="part-header">
        <div>
          <span class="part-tag">PHỤ LỤC &amp; TRA CỨU TỨC THÌ</span>
          <h2>Từ điển Ngữ pháp, Bảng So sánh Dễ nhầm &amp; Lộ trình</h2>
          <p class="part-desc">Mở song song khi làm đề Đọc/Viết TOPIK II để tra cứu nhanh bất kỳ cấu trúc, hạn chế thì/chủ ngữ hay cặp ngữ pháp gần nghĩa nào.</p>
        </div>
      </div>
      <div class="cards-grid">${docsCardsHtml}</div>
    </section>
  `;

  fs.writeFileSync(
    path.join(DIST_DIR, 'grammar.html'),
    buildPageShell({
      title: 'Ngữ pháp Tiếng Hàn Thông dụng Trung cấp (TOPIK II)',
      rootPrefix: './',
      activeId: 'grammar-home',
      book: 'grammar',
      toc: [],
      contentHtml: grammarHubHtml,
      wide: true,
    }),
    'utf8'
  );

  // 4b. Build Book 03 — 《TOPIK 쓰기의 모든 것》 (12 Writing Lessons + Handbook + Hub)
  const enrichedWriting = [];
  for (let idx = 0; idx < WRITING_META.length; idx++) {
    const meta = WRITING_META[idx];
    const mdPath = path.join(WRITING_DIR, meta.file);
    const mdText = fs.readFileSync(mdPath, 'utf8');
    const h1Match = mdText.match(/^#\s+(.+)$/m);
    const fullTitle = h1Match ? h1Match[1].replace(/`/g, '').trim() : meta.shortTitle;
    const readMin = estimateReadMinutes(mdText);
    const stageObj = WRITING_STAGES.find((s) => s.lessons.includes(meta.num));

    const { html, toc } = parseMarkdown(mdText, {
      rootPrefix: '../',
      pageSlug: meta.id,
      collectToc: true,
    });

    const prev = idx > 0 ? WRITING_META[idx - 1] : null;
    const next = idx < WRITING_META.length - 1 ? WRITING_META[idx + 1] : null;

    const wrLessonHtml = `
      <section class="lesson-hero">
        <div class="lesson-hero-top">
          <div class="breadcrumb">
            <a href="../index.html">Thư viện</a>
            <span>›</span>
            <a href="./index.html">TOPIK 쓰기의 모든 것</a>
            <span>›</span>
            <span>${stageObj.tag}</span>
          </div>
          <button type="button" class="btn btn-success" data-complete-toggle>○ Đánh dấu hoàn thành bài này</button>
        </div>
        <h1>${escapeHtml(fullTitle)}</h1>
        <div class="lesson-meta-row">
          <span class="meta-chip">✍️ Bài ${meta.num} / 12 (${meta.qTag})</span>
          <span class="meta-chip">📝 Lưới 원고지 + Bắt lỗi 구어체</span>
          <span class="meta-chip">🃏 6 Thẻ Công thức 3D + 🔊</span>
          <a class="meta-chip" href="#topikExamArena" style="border-color:var(--accent);color:var(--accent);">🎯 6 câu chẩn đoán TOPIK II ↓</a>
        </div>
      </section>

      <section id="writingPracticeStudio" aria-label="Phòng thực hành viết 원고지 và thẻ công thức 3D"></section>

      <section id="interactiveFlowLab" class="flow-lab-host" aria-label="Sơ đồ tư duy cấu trúc bài viết"></section>

      <article class="article-body">
        ${html}
      </article>

      <section id="topikExamArena" class="ex-host" aria-label="Luyện chẩn đoán viết TOPIK II"></section>

      <footer class="lesson-footer-nav">
        <div class="complete-banner">
          <div>
            <strong style="display:block;color:var(--text-strong);font-size:15.5px;">Bạn đã nắm chắc công thức &amp; tập viết Bài ${meta.num} trên lưới 원고지?</strong>
            <span style="font-size:13.5px;color:var(--text-muted);">Đánh dấu hoàn thành để lưu tiến độ riêng của cuốn TOPIK 쓰기의 모든 것.</span>
          </div>
          <button type="button" class="btn btn-success" data-complete-toggle>○ Đánh dấu hoàn thành bài này</button>
        </div>
        <div class="prev-next-grid">
          ${
            prev
              ? `<a class="nav-card prev" href="./${prev.file.replace(/\.md$/, '.html')}">
                  <span class="nav-card-dir">← Bài trước</span>
                  <span class="nav-card-title">Bài ${prev.num}: ${escapeHtml(prev.shortTitle)}</span>
                </a>`
              : `<a class="nav-card prev" href="./index.html">
                  <span class="nav-card-dir">← Tổng quan</span>
                  <span class="nav-card-title">Quay lại Lộ trình 12 Bài Viết TOPIK II</span>
                </a>`
          }
          ${
            next
              ? `<a class="nav-card next" href="./${next.file.replace(/\.md$/, '.html')}">
                  <span class="nav-card-dir">Bài tiếp theo →</span>
                  <span class="nav-card-title">Bài ${next.num}: ${escapeHtml(next.shortTitle)}</span>
                </a>`
              : `<a class="nav-card next" href="../exam.html">
                  <span class="nav-card-dir">Thực chiến →</span>
                  <span class="nav-card-title">Phòng Tạo Đề Thi Tùy Biến 3 Cuốn (204 câu)</span>
                </a>`
          }
        </div>
      </footer>
    `;

    const outHtmlName = meta.file.replace(/\.md$/, '.html');
    fs.writeFileSync(
      path.join(DIST_DIR, 'writing', outHtmlName),
      buildPageShell({
        title: `Bài ${meta.num}: ${meta.shortTitle}`,
        rootPrefix: '../',
        activeId: meta.id,
        book: 'writing',
        lessonId: meta.id,
        toc,
        contentHtml: wrLessonHtml,
        studyBar: {
          prevHref: prev ? `./${prev.file.replace(/\.md$/, '.html')}` : './index.html',
          prevLabel: prev ? `Bài ${prev.num}` : 'Tổng quan',
          nextHref: next ? `./${next.file.replace(/\.md$/, '.html')}` : '../exam.html',
          nextLabel: next ? `Bài ${next.num}` : 'Thi thử',
        },
      }),
      'utf8'
    );
    enrichedWriting.push({ ...meta, outHtmlName, readMin, fullTitle });
    searchIndex.push(
      ...extractSearchEntries(mdText, `writing/${outHtmlName}`, `Viết TOPIK II · Bài ${meta.num}`, `Bài ${meta.num}: ${meta.shortTitle}`, toc, 'writing')
    );
  }

  // Writing Quick-Reference Handbook (writing/so-tay-viet-topik.html)
  {
    const mdPath = path.join(DOCS_DIR, WRITING_GLOSSARY_META.srcFile);
    const mdText = fs.readFileSync(mdPath, 'utf8');
    const h1Match = mdText.match(/^#\s+(.+)$/m);
    const fullTitle = h1Match ? h1Match[1].replace(/`/g, '').trim() : WRITING_GLOSSARY_META.shortTitle;
    const { html, toc } = parseMarkdown(mdText, {
      rootPrefix: '../',
      pageSlug: WRITING_GLOSSARY_META.id,
      collectToc: true,
    });
    const docHtml = `
      <section class="lesson-hero">
        <div class="lesson-hero-top">
          <div class="breadcrumb">
            <a href="../index.html">Thư viện</a>
            <span>›</span>
            <a href="./index.html">TOPIK 쓰기의 모든 것</a>
            <span>›</span>
            <span>TRA CỨU VIẾT</span>
          </div>
          <span class="meta-chip">📖 Bảng lọc trực tiếp</span>
        </div>
        <h1>${escapeHtml(fullTitle)}</h1>
        <p style="margin:0;color:var(--text-muted);font-size:14.5px;">${escapeHtml(WRITING_GLOSSARY_META.desc)}</p>
      </section>
      <div class="glossary-filter-bar">
        <span>🔎</span>
        <input type="text" id="glossaryFilterInput" placeholder="${escapeHtml(WRITING_GLOSSARY_META.filterPlaceholder)}" autocomplete="off" />
        <span class="glossary-count" id="glossaryFilterCount"></span>
      </div>
      <article class="article-body">${html}</article>
    `;
    fs.writeFileSync(
      path.join(DIST_DIR, 'writing', WRITING_GLOSSARY_META.outSlug),
      buildPageShell({
        title: WRITING_GLOSSARY_META.shortTitle,
        rootPrefix: '../',
        activeId: WRITING_GLOSSARY_META.id,
        book: 'writing',
        toc,
        contentHtml: docHtml,
      }),
      'utf8'
    );
    searchIndex.push(
      ...extractSearchEntries(mdText, `writing/${WRITING_GLOSSARY_META.outSlug}`, 'TRA CỨU VIẾT 51–54', WRITING_GLOSSARY_META.shortTitle, toc, 'writing')
    );
  }

  // Writing Hub Dashboard (writing/index.html)
  const writingStagesGridHtml = WRITING_STAGES.map((st) => {
    const cards = st.lessons
      .map((num) => {
        const w = enrichedWriting.find((x) => x.num === num);
        return `
          <a class="lesson-card" href="./${w.outHtmlName}" data-lesson-id="${w.id}" data-lesson-num="${w.num}">
            <div>
              <div class="lesson-card-top">
                <span class="lesson-num-pill">BÀI ${String(w.num).padStart(2, '0')} · ${w.qTag}</span>
                <span class="lesson-status-pill">Chưa học</span>
              </div>
              <h3>${escapeHtml(w.shortTitle)}</h3>
              <p>${escapeHtml(w.summary)}</p>
            </div>
            <div class="lesson-card-meta">
              <span>📝 Lưới 원고지 + Linter</span>
              <span>🃏 6 Thẻ 3D</span>
              <span>🎯 6 câu đề thật</span>
            </div>
          </a>`;
      })
      .join('');
    return `
      <section class="part-section" id="${st.id}">
        <div class="part-header">
          <div>
            <span class="part-tag">${st.tag}</span>
            <h2>${escapeHtml(st.title)}</h2>
            <p class="part-desc">${escapeHtml(st.desc)}</p>
          </div>
        </div>
        <div class="cards-grid">${cards}</div>
      </section>`;
  }).join('');

  const writingHubHtml = `
    <section class="hero-card">
      <div class="hero-badge">✍️ CUỐN 3 · TOPIK 쓰기의 모든 것 (ALL ABOUT KOREAN TOPIK WRITING · 301 TRANG)</div>
      <h1>Chinh phục Toàn tập Viết TOPIK II (Câu 51 → 54)</h1>
      <p class="hero-lead">
        Chuyển hóa trọn vẹn <strong>301 trang giáo trình gốc</strong> thành <strong>4 Chặng · 12 Chuyên đề A–Z</strong> với đủ công thức từng bước để tự học không cần search thêm: tích hợp <strong>Lưới giấy ô vuông 원고지 tương tác</strong>, <strong>Bộ bắt lỗi văn nói 구어체 realtime</strong>, <strong>72 Thẻ Công thức 3D</strong>, <strong>72 câu chẩn đoán</strong> và <strong>5 Đề Thi Thử Full 50 phút</strong>.
      </p>
      <div class="hero-stats">
        <div class="stat-box">
          <div class="stat-num">12 Bài A–Z</div>
          <div class="stat-label">Trọn bộ Câu 51 · 52 · 53 · 54 + 5 Đề Full</div>
        </div>
        <div class="stat-box">
          <div class="stat-num">Lưới 원고지</div>
          <div class="stat-label">Đếm chữ realtime &amp; bắt lỗi văn nói</div>
        </div>
        <div class="stat-box">
          <div class="stat-num">72 Thẻ 3D</div>
          <div class="stat-label">Công thức Câu 51–54 kèm phát âm 🔊</div>
        </div>
        <div class="stat-box">
          <div class="stat-num">72 Câu Đề</div>
          <div class="stat-label">Chẩn đoán lỗi &amp; 16 đề tập viết Kỳ 35–96</div>
        </div>
      </div>
      <div class="hero-actions">
        <a class="btn btn-primary" id="continueLearningBtn" href="./${enrichedWriting[0].outHtmlName}">▶ Bắt đầu Bài 1 (Câu 51)</a>
        <a class="btn btn-secondary" href="../exam.html">🎯 Phòng Tạo Đề 3 Cuốn (204 câu)</a>
        <a class="btn btn-secondary" href="./so-tay-viet-topik.html">📖 Sổ tay 100+ Công thức &amp; 원고지</a>
        <a class="btn btn-secondary" href="../vocab/reader.html">📕 Mở Trình đọc PDF cục bộ</a>
      </div>
    </section>

    ${writingStagesGridHtml}
  `;

  fs.writeFileSync(
    path.join(DIST_DIR, 'writing', 'index.html'),
    buildPageShell({
      title: 'TOPIK 쓰기의 모든 것 — Toàn tập Viết TOPIK II (Câu 51–54)',
      rootPrefix: '../',
      activeId: 'writing-home',
      book: 'writing',
      toc: [],
      contentHtml: writingHubHtml,
      wide: true,
    }),
    'utf8'
  );

  // 5. Unified 3-Book Library Portal Home (index.html)
  const libraryHtml = `
    <header class="portal-header">
      <div class="portal-eyebrow">🇰🇷 3 CUỐN SÁCH CỐT LÕI · TOPIK II (CẤP 3–6)</div>
      <h1>Chọn sách học để bắt đầu</h1>
      <p>Hệ sinh thái tự học A–Z trọn bộ <strong>Ngữ pháp · Từ vựng 30 Ngày · Viết 51–54</strong>, kèm <strong>204 câu đề thi thật Kỳ 35–96</strong> có thể tự lọc trộn theo ý muốn.</p>
    </header>

    <section class="books-showcase-grid" aria-label="Danh sách 3 cuốn sách học TOPIK II">
      <article class="book-card grammar-theme">
        <div>
          <div class="book-card-header">
            <span class="book-icon-badge">📘</span>
            <span class="lesson-num-pill" style="background:var(--emerald-dim);color:var(--emerald);">CUỐN 01 · NGỮ PHÁP</span>
          </div>
          <h2>Ngữ Pháp Tiếng Hàn Thông Dụng Trung Cấp</h2>
          <p class="book-card-desc">
            12 chuyên đề A–Z theo chuẩn <em>Korean Grammar in Use</em>: 7 bất quy tắc, phỏng đoán, tương phản, nguyên nhân, điều kiện, trích dẫn, bị động/sai khiến &amp; văn viết.
          </p>
          <div class="book-highlights">
            <span class="meta-chip">📘 12 Bài · 12 SVG</span>
            <span class="meta-chip" data-mastery-grammar data-total="70">🃏 Thuộc 0/70 thẻ</span>
            <span class="meta-chip">🎯 72 câu đề thật</span>
            <span class="meta-chip">📖 100+ Ngữ pháp</span>
          </div>
          <div class="book-progress-wrap">
            <div class="sidebar-progress-row" style="margin-bottom:6px;">
              <span>Tiến độ Ngữ pháp</span>
              <span data-book-progress-text="grammar">0/12 bài (0%)</span>
            </div>
            <div class="progress-track"><div class="progress-fill" data-book-progress-fill="grammar"></div></div>
          </div>
        </div>
        <div class="book-card-actions">
          <a class="btn btn-primary" style="flex:1;justify-content:center;" href="./grammar.html">Vào học Ngữ pháp →</a>
        </div>
      </article>

      <article class="book-card vocab-theme">
        <div>
          <div class="book-card-header">
            <span class="book-icon-badge">🗓️</span>
            <span class="lesson-num-pill">CUỐN 02 · TỪ VỰNG</span>
          </div>
          <h2>TOPIK in 30 Days (Trung cấp)</h2>
          <p class="book-card-desc">
            Lộ trình tăng tốc 30 ngày (10 chặng chủ đề thi thật): Con người, Đời sống, Giáo dục, Kinh tế, Y tế, Môi trường, Văn hóa, AI/SNS, Xã hội + Gốc Hán-Hàn &amp; Thành ngữ.
          </p>
          <div class="book-highlights">
            <span class="meta-chip">🗓️ 30 Ngày · 600 Từ</span>
            <span class="meta-chip" data-mastery-vocab data-total="600">🎴 Thuộc 0/600 thẻ</span>
            <span class="meta-chip">🎯 60 câu đề thật</span>
            <span class="meta-chip">🔊 Phát âm bản ngữ</span>
          </div>
          <div class="book-progress-wrap">
            <div class="sidebar-progress-row" style="margin-bottom:6px;">
              <span>Tiến độ 30 Ngày</span>
              <span data-book-progress-text="vocab">0/10 chặng (0%)</span>
            </div>
            <div class="progress-track"><div class="progress-fill" data-book-progress-fill="vocab"></div></div>
          </div>
        </div>
        <div class="book-card-actions">
          <a class="btn btn-primary" style="flex:1;justify-content:center;" href="./vocab/index.html">Vào học 30 Ngày →</a>
        </div>
      </article>

      <article class="book-card writing-theme">
        <div>
          <div class="book-card-header">
            <span class="book-icon-badge">✍️</span>
            <span class="lesson-num-pill" style="background:var(--pastel-lavender-bg);color:var(--violet);">CUỐN 03 · VIẾT 51–54</span>
          </div>
          <h2>TOPIK 쓰기의 모든 것 (Toàn tập Viết)</h2>
          <p class="book-card-desc">
            Full 301 trang sách gốc chia 4 chặng · 12 bài A–Z: 10 dạng Câu 51, 7 mô hình Câu 52, 8 khuôn Câu 53 (300자), 25 câu 문어체 &amp; 5 khuôn Câu 54 (700자) + 5 Đề Full.
          </p>
          <div class="book-highlights">
            <span class="meta-chip">📝 Lưới 원고지 Live</span>
            <span class="meta-chip" data-mastery-writing data-total="72">🃏 Thuộc 0/72 mẫu</span>
            <span class="meta-chip">🎯 72 câu + 16 đề viết</span>
            <span class="meta-chip">🚫 Bắt lỗi văn nói</span>
          </div>
          <div class="book-progress-wrap">
            <div class="sidebar-progress-row" style="margin-bottom:6px;">
              <span>Tiến độ Viết 51–54</span>
              <span data-book-progress-text="writing">0/12 bài (0%)</span>
            </div>
            <div class="progress-track"><div class="progress-fill" data-book-progress-fill="writing"></div></div>
          </div>
        </div>
        <div class="book-card-actions">
          <a class="btn btn-primary" style="flex:1;justify-content:center;" href="./writing/index.html">Vào học Viết 51–54 →</a>
        </div>
      </article>
    </section>

    <div class="portal-footer-bar">
      <span>🎯 Trộn đề tùy biến từ <strong>204 câu chuẩn Kỳ 35–96</strong> ở cả 3 cuốn, đọc 3 file PDF cục bộ hoặc kéo repo về máy học offline.</span>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <a class="btn btn-primary" style="padding:7px 14px;font-size:13px;" href="./exam.html">🎯 Tạo Đề Thi Tùy Biến (204 câu)</a>
        <button type="button" class="btn btn-primary" style="display:none;padding:7px 14px;font-size:13px;" data-pwa-install>📲 Cài thành App</button>
        <a class="btn btn-secondary" style="padding:7px 13px;font-size:13px;" href="./vocab/reader.html">📕 Đọc PDF trên máy</a>
        <button type="button" class="btn btn-secondary" style="padding:7px 13px;font-size:13px;" data-local-guide>💻 Kéo về học Local</button>
      </div>
    </div>
  `;

  fs.writeFileSync(
    path.join(DIST_DIR, 'index.html'),
    buildPageShell({
      title: 'Chọn Sách học — Ngữ pháp, Từ vựng 30 Ngày & Viết TOPIK II',
      rootPrefix: './',
      activeId: 'home',
      book: 'library',
      toc: [],
      contentHtml: libraryHtml,
      wide: true,
    }),
    'utf8'
  );

  // 5b. Build Custom Multi-Book TOPIK II Exam Builder Arena + Mastery Playbook (exam.html)
  const examArenaHtml = `
    <section class="hero-card">
      <div class="hero-badge">🎯 TRÌNH TẠO ĐỀ THI TÙY BIẾN ĐA-SÁCH · 204 CÂU CHUẨN KỲ THI 35 → 96</div>
      <h1>Phòng Luyện Đề TOPIK II Tùy Biến (Ngữ pháp · Từ vựng · Viết 51–54)</h1>
      <p class="hero-lead">
        Tự chọn bất kỳ tổ hợp kiến thức nào từ <strong>cả 3 cuốn sách</strong> (lọc theo <strong>Cuốn sách</strong>, <strong>Bài học cụ thể vừa học</strong>, <strong>Dạng câu Đọc 1–4 / 16–18 / Viết 51–54</strong>, <strong>Cấp độ</strong> và <strong>Sổ Câu Sai</strong>). Chấm điểm chi tiết đa chiều, mổ xẻ 3 bẫy sai và gắn link nhảy thẳng về đúng bài cần ôn lại!
      </p>
      <div class="hero-stats">
        <div class="stat-box">
          <div class="stat-num" id="arenaTotalBank">204 Câu</div>
          <div class="stat-label">72 Ngữ pháp · 60 Từ vựng · 72 Viết 51–54</div>
        </div>
        <div class="stat-box">
          <div class="stat-num">34 Bài</div>
          <div class="stat-label">Tự tick ghép bất kỳ chuyên đề nào</div>
        </div>
        <div class="stat-box">
          <div class="stat-num" id="arenaWrongCount">0 câu</div>
          <div class="stat-label">Sổ Câu Sai đang chờ ôn dứt điểm</div>
        </div>
        <div class="stat-box">
          <div class="stat-num" id="arenaDoneLessons">0/34 bài</div>
          <div class="stat-label">Tiến độ luyện đề từng chuyên đề</div>
        </div>
      </div>
    </section>

    <section id="topikFullExamArena" class="ex-arena-shell" aria-label="Trình tạo đề thi tùy biến TOPIK II">
      <div id="arenaCustomControls" class="ex-arena-controls"></div>
      <div id="arenaWidgetMount"></div>
    </section>

    <section class="mastery-playbook" aria-label="Chiến lược học 3 cuốn đạt điểm cao nhất">
      <div class="mp-header">
        <div class="fl-kicker">🧠 PHƯƠNG PHÁP KHOA HỌC · TỐI ƯU HÓA ĐIỂM SỐ TOPIK II (CẤP 3 → 6)</div>
        <h2>Làm sao kết hợp cả 3 cuốn để học đạt kết quả cao nhất?</h2>
        <p>Người đạt <strong>TOPIK II Cấp 5–6</strong> luôn áp dụng vòng lặp 4 bước chuẩn sư phạm kết nối <strong>Ngữ pháp + Từ vựng + Viết</strong> ngay trên nền tảng này:</p>
      </div>
      <div class="mp-grid">
        <article class="mp-card">
          <div class="mp-step">BƯỚC 1 · NẮM 3 RÀNG BUỘC</div>
          <h3>Học Sắc thái + Ràng buộc thay vì dịch nghĩa</h3>
          <p>Cùng dịch là <em>"vì"</em>, nhưng <code>-느라고</code> đòi <strong>Động từ + S1=S2 + cấm quá khứ</strong>, còn <code>-는 바람에</code> là biến cố bất ngờ. Xem <strong>Sơ đồ tư duy tĩnh &amp; Thẻ 3D</strong> trước khi làm bài tập.</p>
        </article>
        <article class="mp-card">
          <div class="mp-step">BƯỚC 2 · ACTIVE RECALL (1–3–7–14)</div>
          <h3>Gợi nhớ chủ động bằng Thẻ 3D &amp; Bảng Che nghĩa</h3>
          <p>Bật nút <strong>🙈 Che cột Tiếng Hàn / Đáp án</strong> ngay trên bảng công thức, bảng 600 từ vựng và bảng 25 câu chuyển <code>구어체 → 문어체</code> để biến trí nhớ ngắn hạn thành phản xạ thật.</p>
        </article>
        <article class="mp-card">
          <div class="mp-step">BƯỚC 3 · TRỘN ĐỀ ĐA-SÁCH &amp; DIỆT SỔ CÂU SAI</div>
          <h3>Tự lọc đúng bài vừa học + Mổ xẻ 3 đáp án nhiễu</h3>
          <p>Sau mỗi tuần học, vào bộ lọc <strong>Chọn bài cụ thể</strong> ở trên để ghép đề hỗn hợp từ cả 3 cuốn. Đọc kỹ <em>Mổ xẻ bẫy đáp án sai</em> và vào <strong>🔁 Chỉ Sổ Câu Sai</strong> cuối tuần cho tới khi về 0 câu.</p>
        </article>
        <article class="mp-card">
          <div class="mp-step">BƯỚC 4 · OUTPUT TRÊN LƯỚI 원고지</div>
          <h3>Biến Ngữ pháp &amp; Từ vựng thành Bài Viết 300/700 Chữ</h3>
          <p>Áp dụng ngay ngữ pháp Cuốn 1 (<code>-는 반면에</code>, <code>-(으)로 인해</code>) và từ Hán-Hàn Cuốn 2 vào <strong>Lưới giấy ô vuông 원고지</strong> của Cuốn 3 — bộ Linter sẽ tự bắt sạch lỗi văn nói giúp bạn!</p>
        </article>
      </div>
    </section>
  `;

  fs.writeFileSync(
    path.join(DIST_DIR, 'exam.html'),
    buildPageShell({
      title: 'Phòng Tạo Đề Thi Tùy Biến TOPIK II — 204 Câu Chuẩn Kỳ Thi 35–96',
      rootPrefix: './',
      activeId: 'topik-exam',
      book: 'grammar',
      toc: [],
      contentHtml: examArenaHtml,
      wide: true,
      includeExamJs: true,
    }),
    'utf8'
  );

  // 6. Search Index (JSON + JS for 100% file:// offline compatibility)
  const searchJson = JSON.stringify(searchIndex);
  fs.writeFileSync(path.join(DIST_DIR, 'search-index.json'), searchJson, 'utf8');
  fs.writeFileSync(
    path.join(DIST_DIR, 'static', 'search-index.js'),
    `window.TOPIK_SEARCH_INDEX = ${searchJson};\n`,
    'utf8'
  );

  // 7. Emit PWA Icons, Manifest & Service Worker
  const appIconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0284c7"/>
      <stop offset="100%" stop-color="#10b981"/>
    </linearGradient>
  </defs>
  <rect width="128" height="128" rx="28" fill="#0e1628"/>
  <circle cx="64" cy="64" r="40" fill="none" stroke="url(#g)" stroke-width="6"/>
  <text x="64" y="77" text-anchor="middle" fill="#f1f5f9" font-size="42" font-weight="800" font-family="Noto Sans KR, Segoe UI, sans-serif">한</text>
</svg>`;
  fs.writeFileSync(path.join(DIST_DIR, 'assets', 'app-icon.svg'), appIconSvg, 'utf8');
  fs.writeFileSync(path.join(DIST_DIR, 'assets', 'apple-touch-icon.png'), generateAppIconPng(180, { maskable: true }));
  fs.writeFileSync(path.join(DIST_DIR, 'assets', 'icon-192.png'), generateAppIconPng(192, { maskable: false }));
  fs.writeFileSync(path.join(DIST_DIR, 'assets', 'icon-512.png'), generateAppIconPng(512, { maskable: false }));
  fs.writeFileSync(path.join(DIST_DIR, 'assets', 'icon-maskable-512.png'), generateAppIconPng(512, { maskable: true }));

  const manifest = {
    id: './',
    name: 'TOPIK II Academy — Ngữ pháp Trung cấp & 30 Ngày Từ vựng',
    short_name: 'TOPIK Study',
    description: 'Web học tập 2 cuốn: Ngữ Pháp Tiếng Hàn Thông Dụng Trung Cấp (12 chuyên đề) & TOPIK in 30 Days (10 chặng Day 01–30).',
    start_url: './index.html',
    scope: './',
    display: 'standalone',
    display_override: ['standalone', 'minimal-ui'],
    orientation: 'any',
    background_color: '#faf8f4',
    theme_color: '#faf8f4',
    categories: ['education', 'books'],
    icons: [
      { src: './assets/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: './assets/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: './assets/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
  fs.writeFileSync(path.join(DIST_DIR, 'manifest.webmanifest'), JSON.stringify(manifest, null, 2), 'utf8');

  const cacheVersion = `topik-academy-${Date.now()}`;
  const swJs = `const CACHE_NAME = '${cacheVersion}';
const PRECACHE_URLS = [
  './',
  './index.html',
  './grammar.html',
  './vocab/index.html',
  './writing/index.html',
  './exam.html',
  './static/styles.css?v=${ASSET_VER}',
  './static/app.js?v=${ASSET_VER}',
  './assets/icon-192.png',
  './assets/icon-512.png'
];
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS).catch(() => {})).then(() => self.skipWaiting())
  );
});
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.endsWith('.pdf')) return;
  // Cache-first for versioned immutable static assets (?v=...)
  if (url.pathname.includes('/static/') && url.searchParams.has('v')) {
    event.respondWith(
      caches.match(event.request).then((cached) => {
        if (cached) return cached;
        return fetch(event.request).then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return res;
        });
      })
    );
    return;
  }
  // Stale-While-Revalidate for instant HTML/SVG/JSON navigation with background refresh
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const networkFetch = fetch(event.request)
        .then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || networkFetch;
    })
  );
});
`;
  fs.writeFileSync(path.join(DIST_DIR, 'sw.js'), swJs, 'utf8');

  // 8. Post-build integrity check
  const htmlFiles = [
    path.join(DIST_DIR, 'index.html'),
    path.join(DIST_DIR, 'grammar.html'),
    path.join(DIST_DIR, 'exam.html'),
    ...fs.readdirSync(path.join(DIST_DIR, 'lessons')).map((f) => path.join(DIST_DIR, 'lessons', f)),
    ...fs.readdirSync(path.join(DIST_DIR, 'docs')).map((f) => path.join(DIST_DIR, 'docs', f)),
    ...fs.readdirSync(path.join(DIST_DIR, 'vocab')).filter((f) => f.endsWith('.html')).map((f) => path.join(DIST_DIR, 'vocab', f)),
    ...fs.readdirSync(path.join(DIST_DIR, 'writing')).filter((f) => f.endsWith('.html')).map((f) => path.join(DIST_DIR, 'writing', f)),
  ];

  const brokenImgs = [];
  const brokenLinks = [];
  for (const hf of htmlFiles) {
    const content = fs.readFileSync(hf, 'utf8');
    for (const m of content.matchAll(/<img[^>]+src="([^"]+)"/gi)) {
      const src = m[1];
      if (!src || /^https?:\/\//i.test(src) || src.startsWith('data:')) continue;
      const resolved = path.resolve(path.dirname(hf), src);
      if (!fs.existsSync(resolved)) {
        brokenImgs.push({ file: path.relative(DIST_DIR, hf), src });
      }
    }
    for (const m of content.matchAll(/<a[^>]+href="([^"]+)"/gi)) {
      const href = m[1];
      if (!href || href.startsWith('#') || /^https?:\/\//i.test(href) || href.startsWith('mailto:')) continue;
      const cleanHref = href.split('#')[0];
      if (!cleanHref) continue;
      const resolved = path.resolve(path.dirname(hf), cleanHref);
      if (!fs.existsSync(resolved)) {
        brokenLinks.push({ file: path.relative(DIST_DIR, hf), href });
      }
    }
  }

  const elapsed = Date.now() - startMs;
  console.log(`✅ Built TOPIK II Academy (3 Books: Grammar + Vocab 30 Days + Writing 51–54) into dist/ in ${elapsed}ms`);
  console.log(`   Pages: ${htmlFiles.length} HTML files (Library + Exam Builder + 3 Hubs + 34 Lessons + 5 Docs/Reader)`);
  console.log(`   Assets: ${copiedSvgs} SVG files (${animatedCount} animated flow)`);
  console.log(`   Search Index: ${searchIndex.length} searchable sections across both books`);

  if (brokenImgs.length > 0) {
    console.error('❌ Broken image references found:', brokenImgs);
    process.exit(1);
  }
  if (brokenLinks.length > 0) {
    console.error('❌ Broken internal links found:', brokenLinks);
    process.exit(1);
  }
  console.log('✅ Integrity check passed: 0 broken images, 0 broken internal links.');
}

build();

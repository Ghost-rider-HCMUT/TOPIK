# TOPIK II Academy — Ngữ pháp Tiếng Hàn Trung cấp & TOPIK in 30 Days

Web học tĩnh (Zero-dependency Node.js SSG + PWA + Offline ZIP) biên soạn theo cấu trúc 2 cuốn sách cốt lõi luyện thi **TOPIK II (Cấp 3–6)**:

1. **Cuốn 1 — Ngữ Pháp Tiếng Hàn Thông Dụng Trung Cấp (*Korean Grammar in Use: Intermediate*):**
   - **12 Bài học chuyên sâu A–Z** chia 4 phần (7 Bất quy tắc, Phỏng đoán, Tương phản, Nguyên nhân, Điều kiện, Mục đích, Thời gian, So sánh, Trích dẫn gián tiếp, Bị động/Sai khiến, Hồi tưởng & Văn viết TOPIK II).
   - **6 Sơ đồ Vector SVG** có hiệu ứng flow động + phóng to toàn màn hình.
   - **Từ điển 100+ Mẫu Ngữ pháp** & **25 Cặp Ngữ pháp Dễ nhầm** có thanh lọc tức thì.
2. **Cuốn 2 — TOPIK in 30 Days (Trung cấp):**
   - **10 Chặng chủ đề (Day 01 → Day 30)** đầy đủ bảng từ vựng, collocation, đồng/trái nghĩa và bài tập Active Recall.
   - **Sổ tay 40+ Gốc Hán-Hàn (한자어) & Phó từ** lọc trực tiếp.
   - **Trình đọc PDF cục bộ** (chọn file PDF trực tiếp trên máy để đọc song song ngay trên trình duyệt mà không cần đẩy file PDF lớn lên GitHub).

## Tính năng nổi bật

- **22 Interactive Labs** (12 Grammar Labs + 10 Vocab Labs) mô phỏng trực quan từng bước.
- **Tìm kiếm toàn thư viện (`Ctrl + K`)** có lọc theo từng cuốn sách.
- **Lưu tiến độ học tập & Checklist** tách biệt cho từng cuốn bằng `localStorage`.
- **Dark / Light Theme**, chỉnh cỡ chữ `A− / A+`, cài thành **App (PWA)** trên điện thoại & tải gói **Offline `.zip`**.
- **Tự động build & deploy lên GitHub Pages** qua `.github/workflows/deploy-pages.yml` mỗi khi push lên `main`.

## Build cục bộ

```bash
node site-builder/build.mjs
```

Mở trực tiếp `dist/index.html` trên trình duyệt (hoạt động 100% không cần server).

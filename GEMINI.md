# GEMINI.md — Quy Tắc Fast-Path Dự Án Ngữ văn 6 (Lớp 6A03 · Chuẩn Vàng v4.2)

Dự án xây dựng học liệu tương tác môn **Ngữ văn 6 (Kết nối tri thức với cuộc sống)** cho **Lớp 6A03 (Khải · 11 tuổi · Ngôi Sao Hoàng Mai)**. Mọi agent làm việc trên workspace này **BẮT BUỘC** tuân thủ 6 quy tắc tối ưu tốc độ, sư phạm & bản quyền sau:

---

## Quy tắc 1: CẤM Quét Thư Mục Mù & CẤM Đọc File PDF Gốc
- **CẤM** chạy `Get-ChildItem -Recurse` (hoặc tương đương) vào thư mục ảnh `pages/`.
- **CẤM** mở hoặc đọc trực tiếp file PDF gốc SGK & Tài liệu nội bộ NSHM (sau khi đã tách ảnh sang `pages/`).

## Quy tắc 2: Định Tuyến Đầu Vào (SGK) Trong 1 Bước Qua `INDEX.md`
- Mọi tra cứu nội dung SGK & Tài liệu nội bộ phải đi từ [INDEX.md](INDEX.md) → mở thẳng file `.md` tương ứng của bài học trong `00-mo-dau/`, `tap-1/`, `tap-2/`, hoặc `noi-bo/`.
- Chỉ mở ảnh trang gốc (`pages/tap-1/page-XXX.jpg`, `pages/tap-2/page-XXX.jpg`, `pages/noi-bo/page-XXX.jpg`) khi **thật sự cần** quan sát chi tiết hình vẽ/sơ đồ để mô phỏng lại bằng SVG.

## Quy tắc 3: Định Tuyến Đầu Ra Qua Sổ Cái Trong `INDEX.md`
- Trước khi sửa hoặc mở rộng sản phẩm HTML/JS, luôn tra bảng **DANH MỤC SẢN PHẨM ĐẦU RA & CODE MAP** ngay đầu [INDEX.md](INDEX.md) để đi thẳng tới file và đúng vùng dòng cần sửa.

## Quy tắc 4: CẤM Đọc Tuần Tự File HTML Lớn (>500 Dòng)
- Với các file `.html` dài hơn 500 dòng, **CẤM** đọc từ đầu đến cuối.
- Bắt buộc tra **Code Map** trong `INDEX.md` hoặc dùng `Select-String` tìm số dòng chính xác rồi gọi `read_file(StartLine, EndLine)`.

## Quy tắc 5: Chuẩn Hoá Sản Phẩm Với Global Skill `sgk-to-web` v4.2, Atlas v4.2, `ChapterEngine` v4.2 & 9 Luật Thép
- Bắt buộc áp dụng Global Skill `sgk-to-web` v4.2 + `gemini-frontend-design` (Hiến chương **9 Luật Thép Nghiệm Thu**):
  - **Luật #0 (Atlas v4.2 + 3 Nhánh Sống):** Sidebar 1 khối liền mạch `100vh` (Light `#EAEFF4` / `#E2E8F0` · Dark `#0A0F16` / `#070B11`) có tay kéo giãn `#atlasResizeHandle` (`256–390px`, mặc định `280px`, nhớ `localStorage`, ẩn trên Mobile), nút `⚡ Chọn nhanh 40 Mục` (`openLessonPicker`), dây dẫn dọc mảnh `1px` thuần khiết (`0` gạch ngang `├─`), Active Path Beacon đỏ trầm (`#C83E2B` / `#F87171`), `0` thanh sticky tab ngang trùng lặp; 10 trang Bài học (`bai-01..10-*.html`, `< 290` dòng/trang) dùng chung `assets/chapter-engine.js` v4.2 với 4 chặng bất biến (`#ly-thuyet` Ôn 5p 5 mảnh · `#lab` Split-Workbench SVG · `#tu-luan`/`#nang-cao` 3 chế độ lọc + 40 chiêu NSHM · `#quiz` 5⭐), dữ liệu tách sạch tại `assets/data/b01..b10-data.js` & `assets/data/adv/b01..b10-adv.js`.
  - **Luật #1–#8:** Nguyên lý gốc đi đầu + Transfer Check; Typography thân bài chính `16px` (`text-base`), `0` chữ `< 13.5px` ở cả HTML tĩnh lẫn JS động; `≤ 45` chữ/thẻ & Visual-First; 3 Lớp Gây Hứng Thú Tuổi 11 (*Cấp bậc 4 hạng · Phản xạ 60s Combo Streak · Che ô & Tự luận 2 chế độ Danh sách/Flashcard*) giữ nguyên 100% chi tiết barem; `SubjectProgress` v3.2+ bền vững; `0` lỗi thô (`*(...)*`, backtick trong `<main>`, `font-mono`, Base64, `transition-all`); giọng đồng hành lớp 6.
- Bắt buộc nhúng `<link rel="stylesheet" href="assets/theme-warm-lab.css" />`, `<script src="assets/common.js"></script>`, `<script src="assets/atlas-data.js"></script>`, `<script src="assets/atlas-nav.js"></script>` (và `<script src="assets/chapter-engine.js"></script>` cho trang Bài) cùng `<meta name="subject-theme-key" content="ngu_van_6_theme" />` cho mọi trang HTML mới.
- **CẤM** viết lặp lại logic Dark Mode, TTS (`#ttsBar`), `copyShareLink`, `SubjectProgress`, `ChapterEngine` hay Sidebar Cây Tri Thức trong từng file HTML.
- Chỉ coi là "Hoàn thành" sau khi chạy kiểm định tự động `audit_pedagogy.ps1` đạt 100% (`EXIT=0`) và kiểm thử trực quan trình duyệt Desktop (`1280×800`) & Mobile (`390×844`) ở cả Light & Dark Mode.
- Sau khi tạo hoặc cập nhật sản phẩm mới, **LUÔN** cập nhật đồng bộ bảng sản phẩm + Code Map trong `INDEX.md`, cấu hình Cây & `lessonsIndex` trong `assets/atlas-data.js` và gắn liên kết trên `index.html`.

## Quy tắc 6: Quy Trình GitHub Pages, Bản Quyền Tác Phẩm & GitHub Issues (Bắt Buộc)
- **Kho GitHub (Public):** `tqakhome5/05-van-hoc-6a03` (https://github.com/tqakhome5/05-van-hoc-6a03)
- **Link Web GitHub Pages:** `https://tqakhome5.github.io/05-van-hoc-6a03/`
- **BẢO VỆ BẢN QUYỀN TÁC PHẨM & QUYỀN RIÊNG TƯ:** Tuyệt đối không đưa nguyên văn trích đoạn có bản quyền lên kho Public (chỉ xuất bản phân tích sư phạm, sơ đồ & bài luyện tập tự biên soạn). Không bao giờ đẩy file `.pdf`, `pages/`, kho `.md` trích xuất SGK & tài liệu nội bộ (`00-mo-dau/`, `tap-*/`, `noi-bo/`, `chuong-*/`, `chu-de-*/`, `unit-*/`, `phu-luc/`), kho đề cương nội bộ (`*-on-tap-de-cuong/`), `.agents/` hay `.agent-state/` lên kho Public.
- Khi nhận nhiệm vụ mới, thực hiện trọn gói 4 bước:
  1. **Tạo Issue:** `gh issue create --repo tqakhome5/05-van-hoc-6a03 --title "<Tiêu đề>" --body "<Mô tả>"`
  2. **Thực hiện công việc**, đồng thời cập nhật `index.html`, `assets/atlas-data.js` và `INDEX.md`.
  3. **Kiểm tra bản quyền (`git status --short`), Commit & đẩy lên GitHub:** `git add .` → `git commit -m "<Mô tả> (closes #<số>)"` → `git push`.
  4. **Bình luận link web đầu ra** (`https://tqakhome5.github.io/05-van-hoc-6a03/<file>.html`) vào Issue bằng `gh issue comment` và gửi link đó cho người dùng.

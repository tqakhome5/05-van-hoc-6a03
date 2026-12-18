# Sổ Cái 2 Chiều — Ngữ văn 6 (Lớp 6A03)

> **Link Web GitHub Pages:** `https://tqakhome5.github.io/05-van-hoc-6a03/`  
> **Kho GitHub (Public):** https://github.com/tqakhome5/05-van-hoc-6a03

---

## DANH MỤC SẢN PHẨM ĐẦU RA (DELIVERABLES REGISTRY — Atlas v3.3.2)

| STT | Chủ đề / Phân môn | Tên sản phẩm / Bài học | File nguồn | Trạng thái | Ghi chú |
| :---: | :---: | :--- | :--- | :---: | :--- |
| 1 | Hạ tầng | Cổng Học Tập Ngữ văn 6 (Atlas v3.3.2) | [index.html](index.html) | ✅ Sẵn sàng | Sidebar liền mạch 100vh kéo giãn, Mindmap Stage Desktop/Mobile, Học tiếp `SubjectProgress`, 3 khu vực SGK & 40 phiếu NSHM |
| 2 | Tổng ôn | Trung tâm Tổng quan & Ôn thi 10 điểm Ngữ văn 6 | [van-tong-quan-on-thi.html](van-tong-quan-on-thi.html) | ✅ Sẵn sàng | Điều hướng 1 trục Atlas v3.3.2 · 7 chặng: Cấp bậc 4 hạng + Phản xạ 60s (24 câu), Mindmap Stage + 4 Nguyên lý Transfer Check, Xưởng soi 5 Tu từ Split-Workbench + 10 thẻ TV, Xưởng ghép Dàn ý 6 kiểu bài, 6 Bẫy & Ma trận (Che ô) + 16 Flashcard, 8 Tự luận (Danh sách ↔ Thẻ lật), 20 câu Thi thử |
| 3 | Hạ tầng | Hệ giao diện Warm Interactive Lab v3.3.2 | [assets/theme-warm-lab.css](assets/theme-warm-lab.css) | ✅ Sẵn sàng | Sidebar liền mạch `#EAEFF4`/`#0A0F16`, Active Path Beacon `#C83E2B`/`#F87171`, bảng màu ấm văn chương WCAG AA, bảo vệ `h1/h2/h3.text-white`, Mindmap Stage & Split-Workbench |
| 4 | Hạ tầng | Dữ liệu Cây Tri Thức & Chỉ mục SGK Ngữ văn 6 | [assets/atlas-data.js](assets/atlas-data.js) | ✅ Sẵn sàng | `currentSlug: 'ngu-van-6'`, `storagePrefix: 'van6'`, cụm Ôn thi (`core`) + 3 mạch cốt lõi (`subjects`), `lessonsIndex` đủ 10 bài SGK 2 tập & 40 phiếu NSHM |
| 5 | Hạ tầng | Động cơ Cây Tri Thức Atlas v3.3.2 dùng chung | [assets/atlas-nav.js](assets/atlas-nav.js) | ✅ Sẵn sàng | Resizable Sidebar `256–390px` (nhớ `localStorage`), Breadcrumb 4 tầng, Bottom Pager, Mobile Node Bar, Smart Search `Ctrl+K` |
| 6 | Hạ tầng | Thư viện dùng chung (Dark Mode + TTS + `SubjectProgress`) | [assets/common.js](assets/common.js) | ✅ Sẵn sàng | Key `ngu_van_6_theme`, TTS `< 170` ký tự, `#ttsBar`, `SubjectProgress` v3.1+ (dấu `✓`, điểm thi, nguyên lý, Học tiếp) |
| 7 | Hạ tầng | Quy tắc Fast-Path & GitHub Issues | [GEMINI.md](GEMINI.md) | ✅ Sẵn sàng | 6 quy tắc tối ưu tốc độ, chuẩn Atlas v3.3.2, 9 Luật Thép & bảo vệ bản quyền |

### CODE MAP (Định vị mã nguồn cho các file HTML tổng hợp > 500 dòng)

| File HTML | Khu vực / Section | Khoảng dòng (`StartLine–EndLine`) | Ghi chú nhanh |
| :--- | :--- | :---: | :--- |
| [index.html](index.html) | Head, `theme-warm-lab.css`, Atlas scripts & Header 1 dòng | `1–87` | Nạp `common.js`, `atlas-data.js`, `atlas-nav.js` |
| [index.html](index.html) | Mở đầu, Thẻ `▶️ Học tiếp` & Mindmap Stage Desktop/Mobile | `88–300` | `.khtn-resume-card` + `.khtn-mindmap-stage` SVG ngang/dọc |
| [index.html](index.html) | 3 Mạch cốt lõi & Bộ lọc 3 khu vực (`Segmented Control`) | `301–369` | Đọc hiểu · Tiếng Việt · Viết & Nói–Nghe |
| [index.html](index.html) | Khu vực 1: SGK Tập 1 (Bài 1–5 & Ôn tập HK1) | `370–475` | 6 mục gắn thẳng hash Atlas tới Trung tâm Ôn thi |
| [index.html](index.html) | Khu vực 2: SGK Tập 2 (Bài 6–10 & Ôn tập HK2 + Hán Việt) | `476–581` | 6 mục gắn thẳng hash Atlas tới Trung tâm Ôn thi |
| [index.html](index.html) | Khu vực 3: 40 phiếu NSHM & Script Tiến độ + Accordion | `582–826` | `renderLiveProgress`, `NSHM_GROUPS` (10 chuyên đề × 4 phiếu) |
| [van-tong-quan-on-thi.html](van-tong-quan-on-thi.html) | Head, Header, Hộp Nguyên lý gốc & Thanh Cấp bậc 4 hạng | `1–144` | `.van-principle-box`, `.khtn-rank-card` (0–100%) |
| [van-tong-quan-on-thi.html](van-tong-quan-on-thi.html) | Chặng 1 (`#tong-quan`): Đấu Phản xạ 60s Combo Streak 🔥 | `145–251` | `.khtn-blitz-box`, HUD sống, bảng câu sai, 6 lối đi nhanh |
| [van-tong-quan-on-thi.html](van-tong-quan-on-thi.html) | Chặng 2 (`#so-do`): Mindmap Stage Split-Workbench & 4 Nguyên lý | `252–366` | `.khtn-lab-split` + `.khtn-mindmap-stage` + `#principlesGrid` |
| [van-tong-quan-on-thi.html](van-tong-quan-on-thi.html) | Chặng 3 (`#tieng-viet`): Xưởng soi 5 Tu từ + 10 Thẻ TV + 4 Cặp dễ nhầm | `367–427` | Split-Workbench soi 3 bước + bộ lọc Tiếng Việt |
| [van-tong-quan-on-thi.html](van-tong-quan-on-thi.html) | Chặng 4 (`#dan-y`): Xưởng ghép Dàn ý 6 kiểu bài (Split-Workbench) | `428–505` | Khung Mở–Thân–Kết + 🔊 TTS + Copy + Tiêu chí |
| [van-tong-quan-on-thi.html](van-tong-quan-on-thi.html) | Chặng 5 (`#bay-fc`): 6 Bẫy & Ma trận thể loại (Che ô) + 16 Flashcard | `506–589` | `.khtn-mask-bar`, `.khtn-mask-cell`, `#flashcardsGrid` |
| [van-tong-quan-on-thi.html](van-tong-quan-on-thi.html) | Chặng 6 (`#tu-luan`): 8 Câu Tự luận (Danh sách ↔ Lật thẻ) | `590–630` | Song song Danh sách barem & `.khtn-essay-fc-card` |
| [van-tong-quan-on-thi.html](van-tong-quan-on-thi.html) | Chặng 7 (`#thi-thu`): Đề thi thử 20 câu (Thang 10) & Footer | `631–705` | Chấm tự động, `SubjectProgress.saveExamScore`, Làm lại câu sai |
| [van-tong-quan-on-thi.html](van-tong-quan-on-thi.html) | JS Data & Logic: Cấp bậc + Phản xạ 60s (24 câu) + Mindmap + Nguyên lý | `706–1250` | `updateRankDashboard`, `BLITZ_QUESTIONS`, `MINDMAP_DATA`, `CORE_PRINCIPLES` |
| [van-tong-quan-on-thi.html](van-tong-quan-on-thi.html) | JS Data & Logic: Xưởng Tu từ + 10 Thẻ TV + Xưởng Dàn ý | `1251–1765` | `RHETORIC_LAB`, `TV_CARDS`, `QUICK_COMPARE`, `ESSAY_OUTLINES` |
| [van-tong-quan-on-thi.html](van-tong-quan-on-thi.html) | JS Data & Logic: 6 Bẫy Che ô + 16 FC + 8 Tự luận 2 chế độ | `1766–2219` | `TRAPS`, `GENRE_MATRIX`, `FLASHCARDS`, `ESSAY_QUESTIONS` |
| [van-tong-quan-on-thi.html](van-tong-quan-on-thi.html) | JS Data & Logic: 20 câu Thi thử & Định tuyến `window.onAtlasRoute` | `2220–2665` | `QUIZ_QUESTIONS`, `applyAtlasRoute`, tương thích ngược `?tab=` |

---

## Thông tin đầu vào — Bộ Tư Liệu Ngữ văn 6 (3 cuốn)

| STT | Cuốn sách / Tài liệu | File PDF gốc | Thư mục ảnh trang gốc | Tổng trang PDF | Công thức quy đổi số trang | Xuất bản / Biên soạn |
| :---: | :--- | :--- | :--- | :---: | :---: | :--- |
| 1 | **SGK Ngữ văn 6 — Tập một** *(Kết nối tri thức với cuộc sống)* | `02-Ngữ-Văn-6-tap-1.pdf` | `pages/tap-1/page-001.jpg` → `page-138.jpg` | 138 | **`Trang PDF = Trang SGK + 1`** | NXB Giáo dục Việt Nam — Tái bản lần thứ 5 (2026), Tổng Chủ biên: Bùi Mạnh Hùng, Chủ biên: Nguyễn Thị Ngân Hoa, ISBN `978-604-0-25154-1` |
| 2 | **SGK Ngữ văn 6 — Tập hai** *(Kết nối tri thức với cuộc sống)* | `02-Ngữ-Văn-6-tap-2.pdf` | `pages/tap-2/page-001.jpg` → `page-122.jpg` | 122 | **`Trang PDF = Trang SGK + 1`** | NXB Giáo dục Việt Nam — Tái bản lần thứ 5 (2026), Tổng Chủ biên: Bùi Mạnh Hùng, Chủ biên: Nguyễn Thị Ngân Hoa, ISBN `978-604-0-25155-8` |
| 3 | **Tài liệu học tập nội bộ — Ngữ văn 6 (NSHM)** | `02-Ngữ Văn-NSHM-6-Nội Bộ.pdf` | `pages/noi-bo/page-001.jpg` → `page-057.jpg` | 57 | **`Trang PDF = Trang TL + 1`** | Nhóm GV Ngữ văn THCS — Trường Ngôi Sao Hoàng Mai, Thẩm định: Cô Nguyễn Thị Tâm, Mã `NB-NV-K06-2026-E02` (05/2026) |

> **Ghi chú đối chiếu offset (đã kiểm chứng đầu – giữa – cuối cả 3 cuốn):**
> - **SGK Tập 1:** PDF 1 = Bìa 1, PDF 2 = Trang tên sách (tr. 1), PDF 3 = tr. 2, ..., PDF 89 = Bài 4 tr. 88, ..., PDF 136 = Phụ lục 2 tr. 135, PDF 137 = Trang bản quyền, PDF 138 = Bìa 4.
> - **SGK Tập 2:** PDF 1 = Bìa 1, PDF 2 = Trang tên sách (tr. 1), PDF 3 = Mục lục tr. 2, PDF 5 = Bài 6 tr. 4, ..., PDF 77 = Bài 9 tr. 76, ..., PDF 120 = Phụ lục 3 tr. 119, PDF 121 = Trang bản quyền, PDF 122 = Bìa 4.
> - **Tài liệu nội bộ NSHM:** PDF 1 = Bìa 1, PDF 2 = Lời nói đầu tr. 01, PDF 3–4 = Mục lục tr. 02–03, PDF 5 = Bài 1 / Phiếu 01 tr. 04, ..., PDF 30 = Bài 6 / Phiếu 21 tr. 29, ..., PDF 56 = Phiếu 40 tr. 55, PDF 57 = Bìa sau / Thông tin xuất bản nội bộ.

---

## Hướng dẫn tra cứu nhanh

1. **Tìm theo Cuốn / Bài / Phiếu:** Nhấp vào link file `.md` tương ứng trong 3 bảng Mục lục bên dưới.
2. **Đối chiếu trang gốc:** Mỗi trang trong file `.md` bắt đầu bằng mốc `<!-- page: PDF XXX | SGK YY | img: ../pages/<cuon>/page-XXX.jpg -->`.
3. **Thông tin xuất bản & Hướng dẫn dùng sách:** Xem [00-thong-tin-sach.md](00-mo-dau/00-thong-tin-sach.md).

---

## PHẦN 1: MỤC LỤC SGK NGỮ VĂN 6 — TẬP MỘT (`pages/tap-1/`, `Trang PDF = Trang SGK + 1`)

| Bài / Mục | Nội dung chi tiết (theo Mục lục SGK) | Trang SGK | Trang PDF | File Markdown | Trạng thái |
| :--- | :--- | :---: | :---: | :--- | :---: |
| **Mở đầu** | Bìa 1, Trang tên sách, Hướng dẫn sử dụng sách (tr. 2–5), Mục lục (tr. 6–7), Lời nói đầu (tr. 8–9) | 1–9 | 1–10 | [00-thong-tin-sach.md](00-mo-dau/00-thong-tin-sach.md) | ✅ Đã lập |
| **Bài 1. Tôi và các bạn** | Giới thiệu bài học & Yêu cầu cần đạt (tr. 10) • Đọc – Tri thức ngữ văn (tr. 11) • *Bài học đường đời đầu tiên* (trích *Dế Mèn phiêu lưu kí*, Tô Hoài, tr. 12) • Thực hành tiếng Việt (tr. 20) • *Nếu cậu muốn có một người bạn...* (trích *Hoàng tử bé*, Ăng-toan đơ Xanh-tơ Ê-xu-pe-ri, tr. 21) • Thực hành tiếng Việt (tr. 26) • *Bắt nạt* (Nguyễn Thế Hoàng Linh, tr. 27) • **Viết:** Viết bài văn kể lại một trải nghiệm của em (tr. 28) • **Nói và nghe:** Kể lại một trải nghiệm của em (tr. 32) • Củng cố, mở rộng (tr. 33) • **Thực hành đọc:** *Những người bạn* (trích *Tôi là Bê-tô*, Nguyễn Nhật Ánh, tr. 34) | 10–37 | 11–38 | [bai-01-toi-va-cac-ban.md](tap-1/bai-01-toi-va-cac-ban.md) | ✅ Hoàn thành |
| **Bài 2. Gõ cửa trái tim** | Giới thiệu bài học & Yêu cầu cần đạt (tr. 38) • Đọc – Tri thức ngữ văn (tr. 39) • *Chuyện cổ tích về loài người* (Xuân Quỳnh, tr. 40) • Thực hành tiếng Việt (tr. 43) • *Mây và sóng* (Ra-bin-đơ-ra-nát Ta-go, tr. 44) • Thực hành tiếng Việt (tr. 47) • *Bức tranh của em gái tôi* (Tạ Duy Anh, tr. 48) • **Viết:** Viết đoạn văn ghi lại cảm xúc về một bài thơ có yếu tố tự sự và miêu tả (tr. 52) • **Nói và nghe:** Trình bày ý kiến về một vấn đề trong đời sống gia đình (tr. 55) • Củng cố, mở rộng (tr. 56) • **Thực hành đọc:** *Những cánh buồm* (Hoàng Trung Thông, tr. 57) | 38–58 | 39–59 | [bai-02-go-cua-trai-tim.md](tap-1/bai-02-go-cua-trai-tim.md) | ✅ Hoàn thành |
| **Bài 3. Yêu thương và chia sẻ** | Giới thiệu bài học & Yêu cầu cần đạt (tr. 59) • Đọc – Tri thức ngữ văn (tr. 60) • *Cô bé bán diêm* (Han Cri-xti-an An-đéc-xen, tr. 61) • Thực hành tiếng Việt (tr. 66) • *Gió lạnh đầu mùa* (Thạch Lam, tr. 67) • Thực hành tiếng Việt (tr. 74) • *Con chào mào* (Mai Văn Phấn, tr. 75) • **Viết:** Viết bài văn kể lại một trải nghiệm của em (tr. 77) • **Nói và nghe:** Kể về một trải nghiệm của em (tr. 82) • Củng cố, mở rộng (tr. 83) • **Thực hành đọc:** *Lắc-ki thực sự may mắn* (trích *Chuyện con mèo dạy hải âu bay*, Lu-i Xe-pun-ve-đa, tr. 83–84) • **Đọc mở rộng** (tr. 87) | 59–87 | 60–88 | [bai-03-yeu-thuong-va-chia-se.md](tap-1/bai-03-yeu-thuong-va-chia-se.md) | ✅ Hoàn thành |
| **Bài 4. Quê hương yêu dấu** | Giới thiệu bài học & Yêu cầu cần đạt (tr. 88) • Đọc – Tri thức ngữ văn (tr. 89) • *Chùm ca dao về quê hương đất nước* (tr. 90) • Thực hành tiếng Việt (tr. 92) • *Chuyện cổ nước mình* (Lâm Thị Mỹ Dạ, tr. 93) • *Cây tre Việt Nam* (Thép Mới, tr. 95) • Thực hành tiếng Việt (tr. 99) • **Viết:** Tập làm một bài thơ lục bát (tr. 100); Viết đoạn văn thể hiện cảm xúc về một bài thơ lục bát (tr. 101) • **Nói và nghe:** Trình bày suy nghĩ về tình cảm của con người với quê hương (tr. 104) • Củng cố, mở rộng (tr. 106) • **Thực hành đọc:** *Hành trình của bầy ong* (Nguyễn Đức Mậu, tr. 106) | 88–107 | 89–108 | [bai-04-que-huong-yeu-dau.md](tap-1/bai-04-que-huong-yeu-dau.md) | ✅ Hoàn thành |
| **Bài 5. Những nẻo đường xứ sở** | Giới thiệu bài học & Yêu cầu cần đạt (tr. 108) • Đọc – Tri thức ngữ văn (tr. 109) • *Cô Tô* (trích, Nguyễn Tuân, tr. 110) • Thực hành tiếng Việt (tr. 113) • *Hang Én* (Hà My, tr. 114) • Thực hành tiếng Việt (tr. 118) • *Cửu Long Giang ta ơi* (trích, Nguyên Hồng, tr. 119) • **Viết:** Viết bài văn tả cảnh sinh hoạt (tr. 122) • **Nói và nghe:** Chia sẻ một trải nghiệm về nơi em sống hoặc từng đến (tr. 126) • Củng cố, mở rộng (tr. 127) • **Thực hành đọc:** *Nghìn năm tháp Khương Mỹ* (Lam Linh, tr. 128) • **Đọc mở rộng** (tr. 130) | 108–130 | 109–131 | [bai-05-nhung-neo-duong-xu-so.md](tap-1/bai-05-nhung-neo-duong-xu-so.md) | ✅ Hoàn thành |
| **Ôn tập học kì I** | Hệ thống hoá kiến thức & luyện tập tổng hợp Học kì I | 131 | 132 | [on-tap-hoc-ki-1.md](tap-1/on-tap-hoc-ki-1.md) | ✅ Hoàn thành |
| **Phụ lục Tập 1** | Phụ lục 1: Bảng tra cứu thuật ngữ (tr. 132–133) • Phụ lục 2: Giải thích một số thuật ngữ (tr. 134–135) • Trang bản quyền & Bìa 4 (PDF 137–138) | 132–135 | 133–138 | [phu-luc-tap-1.md](tap-1/phu-luc-tap-1.md) | ✅ Hoàn thành |

---

## PHẦN 2: MỤC LỤC SGK NGỮ VĂN 6 — TẬP HAI (`pages/tap-2/`, `Trang PDF = Trang SGK + 1`)

| Bài / Mục | Nội dung chi tiết (theo Mục lục SGK) | Trang SGK | Trang PDF | File Markdown | Trạng thái |
| :--- | :--- | :---: | :---: | :--- | :---: |
| **Mở đầu Tập 2** | Bìa 1, Trang tên sách (tr. 1), Mục lục (tr. 2–3) | 1–3 | 1–4 | [00-thong-tin-sach.md](00-mo-dau/00-thong-tin-sach.md) | ✅ Đã lập |
| **Bài 6. Chuyện kể về những người anh hùng** | Giới thiệu bài học & Yêu cầu cần đạt (tr. 4) • Đọc – Tri thức ngữ văn (tr. 5) • *Thánh Gióng* (tr. 6) • Thực hành tiếng Việt (tr. 9) • *Sơn Tinh, Thuỷ Tinh* (tr. 10) • Thực hành tiếng Việt (tr. 13) • *Ai ơi mồng 9 tháng 4* (Anh Thư, tr. 14) • **Viết:** Viết bài văn thuyết minh thuật lại một sự kiện (tr. 16) • **Nói và nghe:** Kể lại một truyền thuyết (tr. 20) • Củng cố, mở rộng (tr. 21) • **Thực hành đọc:** *Bánh chưng, bánh giầy* (tr. 22) | 4–23 | 5–24 | [bai-06-chuyen-ke-ve-nhung-nguoi-anh-hung.md](tap-2/bai-06-chuyen-ke-ve-nhung-nguoi-anh-hung.md) | ✅ Hoàn thành |
| **Bài 7. Thế giới cổ tích** | Giới thiệu bài học & Yêu cầu cần đạt (tr. 24) • Đọc – Tri thức ngữ văn (tr. 25) • *Thạch Sanh* (tr. 26) • Thực hành tiếng Việt (tr. 30) • *Cây khế* (tr. 32) • Thực hành tiếng Việt (tr. 35) • *Vua chích choè* (tr. 36) • **Viết:** Viết bài văn đóng vai nhân vật kể lại một truyện cổ tích (tr. 41) • **Nói và nghe:** Kể lại một truyện cổ tích bằng lời một nhân vật (tr. 46) • Củng cố, mở rộng (tr. 47) • **Thực hành đọc:** *Sọ Dừa* (tr. 48) • **Đọc mở rộng** (tr. 51) | 24–51 | 25–52 | [bai-07-the-gioi-co-tich.md](tap-2/bai-07-the-gioi-co-tich.md) | ✅ Hoàn thành |
| **Bài 8. Khác biệt và gần gũi** | Giới thiệu bài học & Yêu cầu cần đạt (tr. 52) • Đọc – Tri thức ngữ văn (tr. 53) • *Xem người ta kìa!* (Lạc Thanh, tr. 54) • Thực hành tiếng Việt (tr. 56) • *Hai loại khác biệt* (Giong-mi Mun, tr. 58) • Thực hành tiếng Việt (tr. 61) • *Bài tập làm văn* (trích *Nhóc Ni-cô-la: những chuyện chưa kể*, Rơ-nê Gô-xi-nhi và Giăng-giắc Xăng-pê, tr. 63) • **Viết:** Viết bài văn trình bày ý kiến về một hiện tượng (vấn đề) mà em quan tâm (tr. 66) • **Nói và nghe:** Trình bày ý kiến về một hiện tượng (vấn đề) đời sống (tr. 70) • Củng cố, mở rộng (tr. 71) • **Thực hành đọc:** *Tiếng cười không muốn nghe* (Minh Đăng, tr. 72–73) | 52–75 | 53–76 | [bai-08-khac-biet-va-gan-gui.md](tap-2/bai-08-khac-biet-va-gan-gui.md) | ✅ Hoàn thành |
| **Bài 9. Trái Đất – ngôi nhà chung** | Giới thiệu bài học & Yêu cầu cần đạt (tr. 76) • Đọc – Tri thức ngữ văn (tr. 77) • *Trái Đất – cái nôi của sự sống* (Hồ Thanh Trang, tr. 78) • Thực hành tiếng Việt (tr. 81) • *Các loài chung sống với nhau như thế nào?* (Ngọc Phú, tr. 82) • Thực hành tiếng Việt (tr. 86) • *Trái Đất* (Ra-xun Gam-da-tốp, tr. 87) • **Viết:** Viết biên bản một cuộc họp, cuộc thảo luận (tr. 88); Tóm tắt bằng sơ đồ nội dung của một văn bản đơn giản (tr. 91) • **Nói và nghe:** Thảo luận về giải pháp khắc phục nạn ô nhiễm môi trường (tr. 92) • Củng cố, mở rộng (tr. 94) • **Thực hành đọc:** *Sinh vật trên Trái Đất được hình thành như thế nào?* (Nguyễn Quang Riệu, tr. 95–96) • **Đọc mở rộng** (tr. 97) | 76–97 | 77–98 | [bai-09-trai-dat-ngoi-nha-chung.md](tap-2/bai-09-trai-dat-ngoi-nha-chung.md) | ✅ Hoàn thành |
| **Bài 10. Cuốn sách tôi yêu** | Giới thiệu bài học & Yêu cầu cần đạt (tr. 98) • **Đọc – Thách thức đầu tiên: Mỗi ngày một cuốn sách** (tr. 99): Sách hay cùng đọc (tr. 99), Cuốn sách yêu thích (tr. 100), Gặp gỡ tác giả (tr. 100), Phiêu lưu cùng trang sách (tr. 102) • **Viết – Thách thức thứ hai: Sáng tạo cùng tác giả** (tr. 103): Sáng tạo sản phẩm nghệ thuật (tr. 103), Viết bài văn trình bày ý kiến về một hiện tượng đời sống được gợi ra từ cuốn sách đã đọc (tr. 104) • **Nói và nghe – Về đích: Ngày hội với sách** (tr. 106): Giới thiệu sản phẩm minh hoạ sách (tr. 106), Trình bày ý kiến về một vấn đề trong đời sống được gợi ra từ cuốn sách đã đọc (tr. 106) | 98–107 | 99–108 | [bai-10-cuon-sach-toi-yeu.md](tap-2/bai-10-cuon-sach-toi-yeu.md) | ✅ Hoàn thành |
| **Ôn tập học kì II** | Hệ thống hoá kiến thức & luyện tập tổng hợp Học kì II | 108 | 109 | [on-tap-hoc-ki-2.md](tap-2/on-tap-hoc-ki-2.md) | ✅ Hoàn thành |
| **Phụ lục Tập 2** | Phụ lục 1: Bảng tra cứu thuật ngữ (tr. 109–110) • Phụ lục 2: Giải thích một số thuật ngữ (tr. 111–112) • Phụ lục 3: Bảng tra cứu yếu tố Hán Việt (tr. 113–119) • Trang bản quyền & Bìa 4 (PDF 121–122) | 109–119 | 110–122 | [phu-luc-tap-2.md](tap-2/phu-luc-tap-2.md) | ✅ Hoàn thành |

---

## PHẦN 3: MỤC LỤC TÀI LIỆU NỘI BỘ NSHM — NGỮ VĂN 6 (`pages/noi-bo/`, `Trang PDF = Trang TL + 1`)

| Bài / Phần | Danh sách Phiếu ôn luyện (40 phiếu theo Mục lục NSHM) | Trang TL | Trang PDF | File Markdown | Trạng thái |
| :--- | :--- | :---: | :---: | :--- | :---: |
| **Mở đầu NSHM** | Bìa 1 (PDF 1), Lời nói đầu (tr. 01), Mục lục (tr. 02–03), Thông tin tài liệu nội bộ (Bìa sau, PDF 57) | 01–03 | 1–4, 57 | [00-thong-tin-sach.md](00-mo-dau/00-thong-tin-sach.md) | ✅ Đã lập |
| **Bài 1. Tôi và các bạn** | • **Phiếu số 01:** Ôn luyện thể loại truyện đồng thoại (tr. 4)  <br>• **Phiếu số 02:** Ôn luyện thể loại truyện đồng thoại (tr. 5)  <br>• **Phiếu số 03:** Thực hành tiếng Việt (tr. 6)  <br>• **Phiếu số 04:** Viết bài văn kể lại một trải nghiệm của em (tr. 7) | 4–7 | 5–8 | [bai-01-toi-va-cac-ban.md](noi-bo/bai-01-toi-va-cac-ban.md) | ✅ Hoàn thành |
| **Bài 2. Gõ cửa trái tim** | • **Phiếu số 05:** Ôn luyện thể loại thơ (tr. 8)  <br>• **Phiếu số 06:** Ôn luyện thể loại thơ (tr. 9)  <br>• **Phiếu số 07:** Thực hành tiếng Việt (tr. 10)  <br>• **Phiếu số 08:** Viết một đoạn văn ghi lại cảm xúc về một bài thơ có yếu tố tự sự và miêu tả (tr. 11–12) | 8–12 | 9–13 | [bai-02-go-cua-trai-tim.md](noi-bo/bai-02-go-cua-trai-tim.md) | ✅ Hoàn thành |
| **Bài 3. Yêu thương và chia sẻ** | • **Phiếu số 09:** Ôn luyện thể loại truyện (tr. 13)  <br>• **Phiếu số 10:** Ôn luyện thể loại truyện (tr. 14–15)  <br>• **Phiếu số 11:** Thực hành tiếng Việt (tr. 16)  <br>• **Phiếu số 12:** Viết bài văn kể lại một trải nghiệm của em (tr. 17–18) | 13–18 | 14–19 | [bai-03-yeu-thuong-va-chia-se.md](noi-bo/bai-03-yeu-thuong-va-chia-se.md) | ✅ Hoàn thành |
| **Bài 4. Quê hương yêu dấu** | • **Phiếu số 13:** Ôn luyện thể thơ lục bát (tr. 19)  <br>• **Phiếu số 14:** Ôn luyện thể thơ lục bát (tr. 20)  <br>• **Phiếu số 15:** Thực hành tiếng Việt (tr. 21)  <br>• **Phiếu số 16:** Tập làm thơ lục bát, viết đoạn văn thể hiện cảm xúc về một bài thơ lục bát (tr. 22–23) | 19–23 | 20–24 | [bai-04-que-huong-yeu-dau.md](noi-bo/bai-04-que-huong-yeu-dau.md) | ✅ Hoàn thành |
| **Bài 5. Những nẻo đường xứ sở** | • **Phiếu số 17:** Ôn luyện thể loại kí (tr. 24)  <br>• **Phiếu số 18:** Ôn luyện thể loại kí (tr. 25)  <br>• **Phiếu số 19:** Thực hành tiếng Việt (tr. 26)  <br>• **Phiếu số 20:** Viết bài văn tả cảnh sinh hoạt (tr. 27–28) | 24–28 | 25–29 | [bai-05-nhung-neo-duong-xu-so.md](noi-bo/bai-05-nhung-neo-duong-xu-so.md) | ✅ Hoàn thành |
| **Bài 6. Chuyện kể về những người anh hùng** | • **Phiếu số 21:** Ôn luyện thể loại truyền thuyết (tr. 29–30)  <br>• **Phiếu số 22:** Ôn luyện thể loại truyền thuyết (tr. 31)  <br>• **Phiếu số 23:** Thực hành tiếng Việt (tr. 32–33)  <br>• **Phiếu số 24:** Viết bài văn thuyết minh thuật lại một sự kiện (một sinh hoạt văn hóa) (tr. 34–35) | 29–35 | 30–36 | [bai-06-chuyen-ke-ve-nhung-nguoi-anh-hung.md](noi-bo/bai-06-chuyen-ke-ve-nhung-nguoi-anh-hung.md) | ✅ Hoàn thành |
| **Bài 7. Thế giới cổ tích** | • **Phiếu số 25:** Ôn luyện thể loại truyện cổ tích (tr. 36–37)  <br>• **Phiếu số 26:** Ôn luyện thể loại truyện cổ tích (tr. 38–39)  <br>• **Phiếu số 27:** Thực hành tiếng Việt (tr. 40)  <br>• **Phiếu số 28:** Viết bài văn đóng vai nhân vật kể lại một truyện cổ tích (tr. 41–42) | 36–42 | 37–43 | [bai-07-the-gioi-co-tich.md](noi-bo/bai-07-the-gioi-co-tich.md) | ✅ Hoàn thành |
| **Bài 8. Khác biệt và gần gũi** | • **Phiếu số 29:** Ôn luyện văn bản nghị luận (tr. 43)  <br>• **Phiếu số 30:** Ôn luyện văn bản nghị luận (tr. 44)  <br>• **Phiếu số 31:** Thực hành tiếng Việt — Trạng ngữ, lựa chọn từ ngữ và cấu trúc câu (tr. 45)  <br>• **Phiếu số 32:** Viết bài văn trình bày ý kiến về một hiện tượng (vấn đề) mà em quan tâm (tr. 46) | 43–46 | 44–47 | [bai-08-khac-biet-va-gan-gui.md](noi-bo/bai-08-khac-biet-va-gan-gui.md) | ✅ Hoàn thành |
| **Bài 9. Trái Đất – Ngôi nhà chung** | • **Phiếu số 33:** Ôn luyện văn bản thông tin (tr. 47)  <br>• **Phiếu số 34:** Ôn luyện văn bản thông tin (tr. 48)  <br>• **Phiếu số 35:** Thực hành tiếng Việt (tr. 49–50)  <br>• **Phiếu số 36:** Viết biên bản một cuộc họp, cuộc thảo luận, tóm tắt bằng sơ đồ nội dung của một văn bản đơn giản (tr. 51) | 47–51 | 48–52 | [bai-09-trai-dat-ngoi-nha-chung.md](noi-bo/bai-09-trai-dat-ngoi-nha-chung.md) | ✅ Hoàn thành |
| **Bài 10. Cuốn sách tôi yêu (Ôn tập tổng hợp)** | • **Phiếu số 37:** Ôn tập tổng hợp (tr. 52)  <br>• **Phiếu số 38:** Ôn tập tổng hợp (tr. 53)  <br>• **Phiếu số 39:** Ôn tập tổng hợp (tr. 54–55)  <br>• **Phiếu số 40:** Ôn tập tổng hợp (tr. 55) | 52–55 | 53–56 | [on-tap-tong-hop.md](noi-bo/on-tap-tong-hop.md) | ✅ Hoàn thành |

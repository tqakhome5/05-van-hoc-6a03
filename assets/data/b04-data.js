/**
 * assets/data/b04-data.js — Dữ Liệu Ôn Nhanh 5 Phút Từng Mục (Bài 4: Quê hương yêu dấu · Ngữ văn 6 KNTT Tập 1)
 * Chuẩn sgk-to-web v4.2: 100% kiến thức & quy ước SGK tr. 88–107 · 4 Sơ đồ SVG Light/Dark AA · 10 Ví dụ mẫu · 8 Bẫy · 12 Mini-Check
 */
(function () {
  'use strict';
  window.VAN6_CHAPTER_LESSONS = window.VAN6_CHAPTER_LESSONS || {};

  window.VAN6_CHAPTER_LESSONS.b04 = [
    /* ===================== MỤC 1 ===================== */
    {
      num: 'Mục 1',
      name: 'Tri thức Lục bát & Chùm ca dao về quê hương đất nước',
      pages: 'tr. 88–91',
      core: '<strong>Thơ lục bát (6–8)</strong> nối cặp dòng 6 và 8 tiếng bằng vần lưng <strong>6 → 6 → 8</strong>, nhịp chẵn và đối thanh <strong>Huyền ↔ Ngang</strong> ở tiếng 6–8; <strong>lục bát biến thể</strong> linh hoạt số tiếng, vần, thanh, nhịp để gợi cảm xúc.',
      example: 'Ca dao Thăng Long chuẩn luật 6–8 (đà – gà · Xương – sương), còn ca dao xứ Huế biến thể 8–8–6 để nhịp đò trôi êm.',
      hook: 'Cứ xem thơ lục bát như <strong>một điệu hò sóng đôi</strong>: dòng 6 thả neo ở tiếng thứ 6, dòng 8 bắt vần ngay tiếng thứ 6 rồi ngân dài ra tiếng thứ 8 để nối sang cặp tiếp theo — muốn nhấn cảm xúc, tác giả dùng <strong>lục bát biến thể</strong>.',
      whenUsed: 'Xác định thể thơ lục bát chuẩn hay biến thể · Chỉ ra cách gieo vần, ngắt nhịp, phối thanh B–T–B · Phân tích địa danh, biện pháp tu từ và tình cảm trong chùm ca dao quê hương.',
      visualSvg:
        '<svg viewBox="0 0 320 155" class="w-full max-w-[320px] h-auto" role="img" aria-label="Sơ đồ luật vần 6-6-8 và đối thanh Bằng Trắc của thơ lục bát">' +
          '<text x="160" y="18" text-anchor="middle" font-size="13" font-weight="800" fill="var(--page-accent)">LUẬT THƠ LỤC BÁT (6 – 8)</text>' +
          '<text x="18" y="47" font-size="12" font-weight="800" fill="var(--muted)">6:</text>' +
          '<rect x="38" y="31" width="32" height="24" rx="6" fill="var(--surface-soft)" stroke="var(--border)"/><text x="54" y="47" text-anchor="middle" font-size="12" font-weight="700" fill="var(--muted)">1</text>' +
          '<rect x="74" y="31" width="32" height="24" rx="6" fill="var(--sub-doc-hieu-soft)" stroke="var(--sub-doc-hieu)"/><text x="90" y="47" text-anchor="middle" font-size="12" font-weight="800" fill="var(--sub-doc-hieu)">2·B</text>' +
          '<rect x="110" y="31" width="32" height="24" rx="6" fill="var(--surface-soft)" stroke="var(--border)"/><text x="126" y="47" text-anchor="middle" font-size="12" font-weight="700" fill="var(--muted)">3</text>' +
          '<rect x="146" y="31" width="32" height="24" rx="6" fill="var(--sub-viet-noi-soft)" stroke="var(--sub-viet-noi)"/><text x="162" y="47" text-anchor="middle" font-size="12" font-weight="800" fill="var(--sub-viet-noi)">4·T</text>' +
          '<rect x="182" y="31" width="32" height="24" rx="6" fill="var(--surface-soft)" stroke="var(--border)"/><text x="198" y="47" text-anchor="middle" font-size="12" font-weight="700" fill="var(--muted)">5</text>' +
          '<rect x="218" y="31" width="34" height="24" rx="6" fill="var(--page-accent-soft)" stroke="var(--active-beacon)" stroke-width="2"/><text x="235" y="47" text-anchor="middle" font-size="12" font-weight="800" fill="var(--active-beacon)">6·B</text>' +
          '<text x="18" y="96" font-size="12" font-weight="800" fill="var(--muted)">8:</text>' +
          '<rect x="38" y="80" width="32" height="24" rx="6" fill="var(--surface-soft)" stroke="var(--border)"/><text x="54" y="96" text-anchor="middle" font-size="12" font-weight="700" fill="var(--muted)">1</text>' +
          '<rect x="74" y="80" width="32" height="24" rx="6" fill="var(--sub-doc-hieu-soft)" stroke="var(--sub-doc-hieu)"/><text x="90" y="96" text-anchor="middle" font-size="12" font-weight="800" fill="var(--sub-doc-hieu)">2·B</text>' +
          '<rect x="110" y="80" width="32" height="24" rx="6" fill="var(--surface-soft)" stroke="var(--border)"/><text x="126" y="96" text-anchor="middle" font-size="12" font-weight="700" fill="var(--muted)">3</text>' +
          '<rect x="146" y="80" width="32" height="24" rx="6" fill="var(--sub-viet-noi-soft)" stroke="var(--sub-viet-noi)"/><text x="162" y="96" text-anchor="middle" font-size="12" font-weight="800" fill="var(--sub-viet-noi)">4·T</text>' +
          '<rect x="182" y="80" width="32" height="24" rx="6" fill="var(--surface-soft)" stroke="var(--border)"/><text x="198" y="96" text-anchor="middle" font-size="12" font-weight="700" fill="var(--muted)">5</text>' +
          '<rect x="218" y="80" width="34" height="24" rx="6" fill="var(--page-accent-soft)" stroke="var(--active-beacon)" stroke-width="2"/><text x="235" y="96" text-anchor="middle" font-size="12" font-weight="800" fill="var(--active-beacon)">6·B</text>' +
          '<rect x="256" y="80" width="24" height="24" rx="6" fill="var(--surface-soft)" stroke="var(--border)"/><text x="268" y="96" text-anchor="middle" font-size="12" font-weight="700" fill="var(--muted)">7</text>' +
          '<rect x="284" y="80" width="30" height="24" rx="6" fill="var(--sub-tieng-viet-soft)" stroke="var(--sub-tieng-viet)" stroke-width="2"/><text x="299" y="96" text-anchor="middle" font-size="12" font-weight="800" fill="var(--sub-tieng-viet)">8·B</text>' +
          '<path d="M 235 55 L 235 78" stroke="var(--active-beacon)" stroke-width="2.2" fill="none" stroke-dasharray="3 2"/>' +
          '<path d="M 235 106 Q 267 122 299 106" stroke="var(--sub-tieng-viet)" stroke-width="2" fill="none"/>' +
          '<text x="160" y="138" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Vần 6↔6 · Đối thanh 6–8: Huyền ↔ Ngang · Nhịp chẵn</text>' +
        '</svg>',
      points: [
        { label: 'Bốn quy luật của thơ lục bát chuẩn', body: 'Xếp thành từng cặp <strong>1 dòng 6 tiếng + 1 dòng 8 tiếng</strong>. Vần lưng: tiếng 6 dòng lục vần với tiếng 6 dòng bát; tiếng 8 dòng bát vần với tiếng 6 dòng lục kế tiếp. Thanh: tiếng 2–6–8 là <strong>Bằng</strong> (ngang/huyền), tiếng 4 là <strong>Trắc</strong>; riêng tiếng 6 và 8 dòng bát phải đối nhau (<strong>huyền ↔ ngang</strong>). Nhịp thường chẵn (2/2/2, 2/4, 4/4).' },
        { label: 'Lục bát biến thể & Ca dao', body: '<strong>Lục bát biến thể</strong> phá vỡ một hoặc nhiều quy tắc trên (đổi số tiếng, vị trí gieo vần, thanh điệu hoặc nhịp ngắt) để tạo nhạc điệu riêng. <strong>Ca dao</strong> là thơ trữ tình dân gian, ngôn ngữ giản dị, bày tỏ trực tiếp tâm hồn người bình dân.' },
        { label: 'Chùm ca dao quê hương (Bài 1 & Bài 2)', body: '<strong>Bài 1 (Thăng Long – Hà Nội):</strong> Lục bát chuẩn, vẽ bức tranh sáng sớm mơ màng với chuông Trấn Võ, canh gà Thọ Xương, nhịp chày Yên Thái và ẩn dụ <em>mặt gương Tây Hồ</em> trong phẳng, lung linh. <strong>Bài 2 (Xứ Lạng):</strong> Câu hỏi tu từ mở không gian khoáng đạt và lời gọi thiết tha <em>Ai ơi, đứng lại mà trông</em> đầy tự hào.' },
        { label: 'Bài ca dao 3 (Xứ Huế) — Mẫu lục bát biến thể', body: 'Hai dòng đầu cùng <strong>8 tiếng</strong> (<em>Đò từ Đông Ba… / Đò về Vĩ Dạ…</em>), lặp từ <em>đò</em> và liệt kê loạt địa danh bên sông Hương, gieo vần linh hoạt để gợi con đò trôi êm đềm dưới trăng chênh, gửi gắm câu hò <em>nặng tình nước non</em>.' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Xác định vần, thanh điệu và nhịp của cặp lục bát',
          problem: 'Phân tích vần, thanh ở vị trí 2–4–6–8 và nhịp của cặp thơ: “Đồng quê nắng trải bao la / Tiếng hò êm ái ngân nga xóm làng.”',
          hint: 'Đếm đủ 6 tiếng và 8 tiếng, đánh dấu tiếng thứ 2–4–6–8 rồi kiểm tra cặp vần 6–6 và cặp thanh 6–8.',
          steps: [
            '<strong>Bước 1 (Số tiếng & Nhịp):</strong> Dòng 1 có 6 tiếng (nhịp 2/2/2), dòng 2 có 8 tiếng (nhịp 2/2/2/2 hoặc 4/4) ⇒ thể thơ lục bát chuẩn.',
            '<strong>Bước 2 (Gieo vần):</strong> Tiếng 6 dòng lục (<em>la</em>) hiệp vần <strong>-a</strong> với tiếng 6 dòng bát (<em>nga</em>).',
            '<strong>Bước 3 (Phối thanh):</strong> Dòng lục 2=<em>quê</em>(B), 4=<em>trải</em>(T), 6=<em>la</em>(B). Dòng bát 2=<em>hò</em>(B), 4=<em>ái</em>(T), 6=<em>nga</em>(B-ngang) đối thanh với 8=<em>làng</em>(B-huyền) ⇒ chuẩn luật 100%.'
          ]
        },
        {
          type: 'Dạng 2 · Nhận xét nét độc đáo của từ ngữ & biện pháp tu từ trong ca dao',
          problem: 'Nêu tác dụng của hình ảnh “mặt gương Tây Hồ” và lời nhắn “Ai ơi, đứng lại mà trông” trong Chùm ca dao quê hương.',
          hint: 'Tách rõ 2 ý: gọi tên biện pháp/từ ngữ đặc sắc → nêu tác dụng gợi hình (cảnh) và gợi cảm (tình yêu quê hương).',
          steps: [
            '<strong>Ý 1 (“Mặt gương Tây Hồ”):</strong> Dùng biện pháp <strong>ẩn dụ</strong> (ví mặt Hồ Tây như tấm gương lớn). Tác dụng: gợi mặt hồ phẳng lặng, trong veo, phản chiếu mây trời buổi sớm, làm nổi bật vẻ đẹp thơ mộng của kinh thành Thăng Long.',
            '<strong>Ý 2 (“Ai ơi, đứng lại mà trông”):</strong> Lời nhắn gửi ngọt ngào bằng đại từ <em>ai</em> kết hợp từ gọi <em>ơi</em>. Tác dụng: tạo giọng điệu thân mật như lời mời du khách dừng bước chiêm ngưỡng, bộc lộ niềm tự hào sâu sắc về non nước xứ Lạng.'
          ]
        }
      ],
      pitfalls: [
        { title: 'Bẫy 1: Quên kiểm tra đối thanh Huyền ↔ Ngang ở tiếng 6–8 dòng bát', wrong: 'Thấy tiếng 6 và tiếng 8 dòng bát đều là thanh Bằng (ví dụ cùng thanh ngang: “mây – xanh”) là kết luận đúng luật.', right: 'Đều là thanh Bằng chưa đủ! Nếu tiếng 6 là thanh ngang thì tiếng 8 bắt buộc là thanh huyền (và ngược lại) thì câu thơ mới ngân vang, không bị ngang phè.' },
        { title: 'Bẫy 2: Thấy dòng 8 tiếng ở đầu bài liền loại khỏi thể lục bát', wrong: 'Cho rằng bài ca dao xứ Huế là thơ tám chữ hoặc thơ tự do vì hai dòng đầu đều có 8 tiếng.', right: 'Bài ca dao xứ Huế vẫn là <strong>lục bát biến thể</strong> (dòng 1 tăng lên 8 tiếng, vần và nhịp linh hoạt, hai dòng sau trở lại 6–8) để tả nhịp đò lướt qua nhiều địa danh.' }
      ],
      quickCheck: [
        { q: 'Trong dòng bát (8 tiếng) của thơ lục bát chuẩn, nếu tiếng thứ 6 mang thanh huyền thì tiếng thứ 8 bắt buộc mang thanh gì?', opts: ['Thanh sắc', 'Thanh huyền', 'Thanh ngang (không dấu)', 'Thanh hỏi'], ans: 2, exp: 'Tiếng 6 và tiếng 8 dòng bát đều là thanh Bằng nhưng phải đối nhau: 6 huyền ↔ 8 ngang (hoặc 6 ngang ↔ 8 huyền).' },
        { q: 'Dấu hiệu nào giúp nhận ra bài ca dao “Đò từ Đông Ba, đò qua Đập Đá…” thuộc thể lục bát biến thể?', opts: ['Không hề có vần ở cả 4 dòng', 'Hai dòng đầu đều 8 tiếng, biến đổi vị trí gieo vần và nhịp ngắt', 'Tất cả các dòng đều có 7 tiếng', 'Viết bằng văn xuôi không phân dòng'], ans: 1, exp: 'Lục bát biến thể thay đổi số tiếng (8–8 ở 2 dòng đầu), đổi vị trí hiệp vần và ngắt nhịp để tạo nhạc điệu êm trôi.' },
        { q: 'Cụm từ “mặt gương Tây Hồ” sử dụng biện pháp tu từ nào là chủ yếu?', opts: ['Nhân hóa', 'Nói quá', 'Ẩn dụ', 'Điệp ngữ'], ans: 2, exp: 'Lấy hình ảnh “mặt gương” gọi thay cho mặt hồ phẳng lặng, trong sáng dựa trên nét tương đồng ⇒ phép ẩn dụ.' }
      ]
    },

    /* ===================== MỤC 2 ===================== */
    {
      num: 'Mục 2',
      name: 'Chuyện cổ nước mình, Cây tre Việt Nam & Hành trình của bầy ong',
      pages: 'tr. 93–98, 106–107',
      core: 'Cả ba văn bản đều ca ngợi <strong>cốt cách, văn hóa và vẻ đẹp quê hương Việt Nam</strong> qua những biểu tượng gần gũi: kho tàng <strong>chuyện cổ</strong>, lũy <strong>tre xanh</strong> và đôi cánh <strong>bầy ong</strong> cần mẫn.',
      example: 'Chuyện cổ giúp “nhận mặt ông cha”; cây tre mang đủ đức tính người hiền; bầy ong nối rừng–biển chắt mật ngọt cho đời.',
      hook: 'Quê hương không chỉ là núi sông trên bản đồ — quê hương còn sống trong <strong>lời chuyện cổ ông cha</strong> (Lâm Thị Mỹ Dạ), dáng đứng <strong>cây tre bất khuất</strong> (Thép Mới) và <strong>hành trình thầm lặng của bầy ong</strong> (Nguyễn Đức Mậu).',
      whenUsed: 'Đọc hiểu thơ lục bát hiện đại & văn bản tùy bút/lời bình · Giải mã ý nghĩa biểu tượng (quả thị, cây tre, bầy ong) · Nêu tình cảm tác giả và bài học giữ gìn truyền thống.',
      visualSvg:
        '<svg viewBox="0 0 320 155" class="w-full max-w-[320px] h-auto" role="img" aria-label="Sơ đồ 3 biểu tượng quê hương trong Bài 4">' +
          '<text x="160" y="18" text-anchor="middle" font-size="13" font-weight="800" fill="var(--page-accent)">3 BIỂU TƯỢNG QUÊ HƯƠNG VIỆT NAM</text>' +
          '<rect x="10" y="32" width="94" height="78" rx="10" fill="var(--page-accent-soft)" stroke="var(--page-accent)" stroke-width="1.8"/>' +
          '<text x="57" y="54" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--page-accent)">Chuyện cổ</text>' +
          '<text x="57" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">Nhân hậu,</text>' +
          '<text x="57" y="90" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">rạng lương tâm</text>' +
          '<rect x="113" y="32" width="94" height="78" rx="10" fill="var(--sub-tieng-viet-soft)" stroke="var(--sub-tieng-viet)" stroke-width="1.8"/>' +
          '<text x="160" y="54" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--sub-tieng-viet)">Cây tre</text>' +
          '<text x="160" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">Ngay thẳng,</text>' +
          '<text x="160" y="90" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">thủy chung</text>' +
          '<rect x="216" y="32" width="94" height="78" rx="10" fill="var(--sub-viet-noi-soft)" stroke="var(--sub-viet-noi)" stroke-width="1.8"/>' +
          '<text x="263" y="54" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--sub-viet-noi)">Bầy ong</text>' +
          '<text x="263" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">Cần mẫn,</text>' +
          '<text x="263" y="90" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">giữ mùa hoa</text>' +
          '<line x1="57" y1="110" x2="160" y2="128" stroke="var(--border-strong)" stroke-width="1.8"/>' +
          '<line x1="160" y1="110" x2="160" y2="128" stroke="var(--border-strong)" stroke-width="1.8"/>' +
          '<line x1="263" y1="110" x2="160" y2="128" stroke="var(--border-strong)" stroke-width="1.8"/>' +
          '<rect x="52" y="126" width="216" height="23" rx="8" fill="var(--surface-soft)" stroke="var(--active-beacon)"/>' +
          '<text x="160" y="142" text-anchor="middle" font-size="12" font-weight="800" fill="var(--active-beacon)">Tình yêu &amp; Niềm tự hào cội nguồn</text>' +
        '</svg>',
      points: [
        { label: 'Chuyện cổ nước mình (Lâm Thị Mỹ Dạ — Thơ lục bát)', body: 'Bày tỏ tình yêu tha thiết với chuyện cổ vì vẻ đẹp <strong>nhân hậu, sâu xa</strong> (ở hiền gặp hiền, thương người rồi mới thương ta). Thơ gợi nhớ các tích <em>Tấm Cám</em> (thị thơm giấu người thơm), <em>Đẽo cày giữa đường</em>, <em>Sự tích trầu cau</em> — giúp thế hệ sau <strong>“nhận mặt ông cha”</strong> và luôn mới mẻ, rạng ngời lương tâm.' },
        { label: 'Cây tre Việt Nam (Thép Mới — Lời bình phim giàu chất thơ)', body: 'Khắc họa tre là <strong>người bạn thân</strong> gắn bó trên 4 phương diện: (1) Vẻ đẹp mộc mạc, ngay thẳng; (2) Đồng hành trong lao động và đời sống từ nôi tre đến giường tre; (3) Vũ khí bất khuất trong chiến đấu (gậy tầm vông, chông tre); (4) Khúc nhạc đồng quê (sáo diều, múa sạp) và sức sống tiếp nối <strong>“tre già măng mọc”</strong>.' },
        { label: 'Nghệ thuật đặc sắc của Cây tre Việt Nam', body: 'Sử dụng dày đặc <strong>nhân hóa</strong> (<em>tre ăn ở với người, tre xung phong, tre hi sinh</em>), <strong>điệp ngữ</strong>, câu cảm thán và nhịp văn giàu nhạc điệu — nâng hình ảnh tre thành <strong>biểu tượng cao quý của dân tộc Việt Nam</strong> (nhũn nhặn, ngay thẳng, thủy chung, can đảm).' },
        { label: 'Hành trình của bầy ong (Nguyễn Đức Mậu — Thực hành đọc)', body: 'Viết theo thể <strong>lục bát</strong>, kể chuyến bay không mỏi của bầy ong nối <em>rừng sâu – bờ biển – quần đảo xa</em>. Ý nghĩa sâu xa: ca ngợi sự <strong>lao động cần mẫn, thầm lặng</strong> chắt chiu vẻ đẹp và mật ngọt quê hương để giữ hộ cho đời những mùa hoa.' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Giải mã ý nghĩa dòng thơ trong Chuyện cổ nước mình',
          problem: 'Vì sao nhà thơ Lâm Thị Mỹ Dạ khẳng định truyện cổ giúp ta “nhận mặt ông cha” và “vẫn luôn mới mẻ rạng ngời lương tâm”?',
          hint: 'Liên hệ giữa thời gian xa xưa với giá trị đạo đức bền vững mà ông cha gửi gắm qua truyện cổ.',
          steps: [
            '<strong>Ý 1 (“Nhận mặt ông cha”):</strong> Thời gian ngăn cách nhiều thế hệ, nhưng truyện cổ lưu giữ trọn vẹn tâm hồn công bằng, thông minh, độ lượng, giàu tình nghĩa của tổ tiên.',
            '<strong>Ý 2 (“Mới mẻ rạng ngời lương tâm”):</strong> Dù cuộc sống đổi thay, bài học sống nhân hậu, chăm chỉ, giữ chính kiến và thủy chung vẫn luôn đúng đắn, soi sáng lương tâm con người hôm nay và mai sau.'
          ]
        },
        {
          type: 'Dạng 2 · Chứng minh cây tre là biểu tượng dân tộc Việt Nam',
          problem: 'Dựa vào văn bản Cây tre Việt Nam, nêu 3 lí do chứng minh tre mang “những đức tính của người hiền”.',
          hint: 'Đi lần lượt từ dáng đứng tự nhiên → lao động đời thường → chiến đấu bảo vệ Tổ quốc.',
          steps: [
            '<strong>Lí do 1 (Sức sống & khí chất):</strong> Vào đâu tre cũng xanh tốt, măng mọc thẳng, màu xanh nhũn nhặn — giống đức tính cần cù, khiêm nhường và ngay thẳng của người Việt.',
            '<strong>Lí do 2 (Thủy chung trong đời sống):</strong> Tre gắn bó suốt đời người lao động từ chiếc nôi tuổi thơ, cối xay lúa đến mái nhà, điệu múa sạp ngày vui.',
            '<strong>Lí do 3 (Bất khuất trong chiến đấu):</strong> Không ngại sắt thép quân thù, gậy tầm vông và chông tre cùng nhân dân giữ làng giữ nước.'
          ]
        }
      ],
      pitfalls: [
        { title: 'Bẫy 1: Nhầm Cây tre Việt Nam là văn bản nghị luận khô khan', wrong: 'Nhận xét văn bản chỉ liệt kê công dụng thực tế của cây tre như bài thuyết minh khoa học.', right: 'Đây là <strong>lời bình phim giàu chất trữ tình</strong>: dùng nhân hóa, điệp ngữ và nhịp văn có nhạc tính để ca ngợi tre như biểu tượng tinh thần dân tộc.' },
        { title: 'Bẫy 2: Hiểu “hành trình của bầy ong” chỉ là tả côn trùng tìm mật', wrong: 'Chỉ viết bài thơ tả loài ong bay đi hút mật ở rừng và biển.', right: 'Cần mở rộng sang <strong>tầng nghĩa biểu tượng</strong>: tôn vinh vẻ đẹp đa dạng của đất nước và công sức lao động thầm lặng, biết chắt lọc tinh hoa dâng cho đời.' }
      ],
      quickCheck: [
        { q: 'Hai dòng “Thị thơm thì giấu người thơm / Chăm làm thì được áo cơm cửa nhà” gợi nhắc câu chuyện cổ tích nào?', opts: ['Thạch Sanh', 'Tấm Cám', 'Sọ Dừa', 'Cây khế'], ans: 1, exp: 'Hình ảnh quả thị thơm giấu cô Tấm hiền lành, chăm chỉ là chi tiết nổi tiếng trong truyện cổ tích Tấm Cám.' },
        { q: 'Biện pháp tu từ nổi bật nhất xuyên suốt “Tre ăn ở với người… Tre xung phong vào xe tăng, đại bác” là gì?', opts: ['Nói giảm nói tránh', 'Chơi chữ', 'Nhân hóa', 'So sánh ngang bằng'], ans: 2, exp: 'Gán cho cây tre hành động, phẩm chất của con người (ăn ở, xung phong, hi sinh, anh hùng) là phép nhân hóa.' },
        { q: 'Theo mạch cảm hứng của bài “Hành trình của bầy ong”, việc bầy ong “giữ hộ cho người những mùa hoa đã tàn phai” mang ý nghĩa gì?', opts: ['Ong tích trữ mật để ăn vào mùa đông', 'Ngợi ca thành quả lao động thầm lặng kết tinh hương sắc quê hương thành giá trị bền lâu', 'Nhắc nhở mọi người phải trồng nhiều hoa hơn', 'Tả cảnh mùa hoa nở ngắn ngủi ngoài hải đảo'], ans: 1, exp: 'Giọt mật thơm là kết tinh của cả mùa hoa lẫn công sức bền bỉ — biểu tượng cho lao động tạo nên giá trị tốt đẹp cho cuộc đời.' }
      ]
    },

    /* ===================== MỤC 3 ===================== */
    {
      num: 'Mục 3',
      name: 'Thực hành Tiếng Việt — Từ đồng âm, Từ đa nghĩa, Hoán dụ & Thành ngữ',
      pages: 'tr. 92, 99',
      core: '<strong>Từ đồng âm</strong> trùng âm nhưng nghĩa tách rời hoàn toàn; <strong>từ đa nghĩa</strong> có chung sợi dây nghĩa gốc → nghĩa chuyển; <strong>hoán dụ</strong> gọi tên sự vật qua quan hệ <strong>tương cận (gần gũi thực tế)</strong>.',
      example: 'Đường đi / đường mía là đồng âm; cổ cò / cổ bình là đa nghĩa; “áo chàm” chỉ người Việt Bắc là hoán dụ.',
      hook: 'Cứ nắm 2 phép thử bỏ túi: <strong>① Thử sợi dây nghĩa gốc</strong> (nối được = đa nghĩa, đứt lìa = đồng âm); <strong>② Thử quan hệ cặp đôi</strong> (giống nhau = ẩn dụ, đi liền thực tế = hoán dụ).',
      whenUsed: 'Phân biệt từ đồng âm với từ đa nghĩa theo ngữ cảnh · Chỉ ra và phân tích tác dụng của hoán dụ · Giải nghĩa thành ngữ (đẽo cày giữa đường, tre già măng mọc).',
      visualSvg:
        '<svg viewBox="0 0 320 155" class="w-full max-w-[320px] h-auto" role="img" aria-label="Sơ đồ phân biệt Từ đồng âm, Từ đa nghĩa và Hoán dụ">' +
          '<text x="160" y="18" text-anchor="middle" font-size="13" font-weight="800" fill="var(--page-accent)">2 PHÉP THỬ TIẾNG VIỆT BÀI 4</text>' +
          '<rect x="12" y="30" width="142" height="54" rx="9" fill="var(--page-accent-soft)" stroke="var(--active-beacon)"/>' +
          '<text x="83" y="48" text-anchor="middle" font-size="12" font-weight="800" fill="var(--active-beacon)">TỪ ĐỒNG ÂM</text>' +
          '<text x="83" y="65" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">Nghĩa ĐỨT LÌA nhau</text>' +
          '<text x="83" y="79" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--muted)">đường đi ≠ đường mía</text>' +
          '<rect x="166" y="30" width="142" height="54" rx="9" fill="var(--sub-tieng-viet-soft)" stroke="var(--sub-tieng-viet)"/>' +
          '<text x="237" y="48" text-anchor="middle" font-size="12" font-weight="800" fill="var(--sub-tieng-viet)">TỪ ĐA NGHĨA</text>' +
          '<text x="237" y="65" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">Chung SỢI DÂY nghĩa gốc</text>' +
          '<text x="237" y="79" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--muted)">cổ cò ↔ cổ bình</text>' +
          '<rect x="12" y="94" width="296" height="52" rx="10" fill="var(--sub-doc-hieu-soft)" stroke="var(--sub-doc-hieu)" stroke-width="1.8"/>' +
          '<text x="160" y="113" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--sub-doc-hieu)">HOÁN DỤ = QUAN HỆ TƯƠNG CẬN (GẦN GŨI THỰC TẾ)</text>' +
          '<text x="160" y="133" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">Bộ phận–Toàn thể · Dấu hiệu–Sự vật · Vật chứa–Vật bị chứa</text>' +
        '</svg>',
      points: [
        { label: 'Từ đồng âm (Âm giống · Nghĩa không liên hệ)', body: 'Là những từ phát âm giống hệt nhau nhưng nghĩa <strong>khác hẳn, không có bất kì mối liên hệ nào</strong>. Ví dụ: <em>chín</em> (nghề chín = thành thạo) và <em>chín</em> (số 9); <em>bóng</em> (hình ảnh hắt ra) và <em>bóng</em> (quả bóng đá) và <em>bóng</em> (nhẵn mịn phản sáng).' },
        { label: 'Từ đa nghĩa (1 từ · Nhiều nghĩa liên quan)', body: 'Là <strong>một từ</strong> có nghĩa gốc và các nghĩa chuyển <strong>có mối liên hệ với nhau</strong> (về hình dáng, vị trí hoặc chức năng). Ví dụ: <em>trái</em> xoài (quả cây) → <em>trái</em> bóng (vật hình cầu) → <em>trái</em> núi (khối tròn lớn); <em>cổ</em> cò → <em>cổ</em> bình (cùng chỉ phần thắt nhỏ nối đầu và thân).' },
        { label: 'Biện pháp tu từ Hoán dụ (Quan hệ tương cận)', body: 'Dùng tên sự vật này gọi sự vật khác có quan hệ <strong>gần gũi trong thực tế</strong> để tăng sức gợi hình, gợi cảm. Các kiểu quen thuộc: <strong>dấu hiệu – sự vật</strong> (<em>áo chàm</em> → người Việt Bắc; <em>nhắm mắt xuôi tay</em> → cái chết), <strong>bộ phận – toàn thể</strong> (<em>mái nhà tranh</em> → gia đình/làng xóm), <strong>cụ thể – trừu tượng</strong> (<em>áo cơm cửa nhà</em> → cuộc sống ấm no).' },
        { label: 'Thành ngữ rút từ văn bản Bài 4', body: '<strong>Đẽo cày giữa đường:</strong> chê người không có chủ kiến, ai góp ý gì cũng làm theo nên hỏng việc. <strong>Tre già măng mọc:</strong> thế hệ trước qua đi thì thế hệ trẻ tiếp nối, phát triển mạnh mẽ không ngừng.' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Phân loại nhanh Đồng âm vs Đa nghĩa trong cùng 1 nhóm từ',
          problem: 'Xét từ “chân” trong 3 cụm: (1) chân em bé, (2) chân bàn gỗ, (3) chân mây cuối trời — và xét từ “cổ” trong: (a) cổ áo, (b) cổ hươu, (c) chùa cổ. Nhóm nào đa nghĩa, từ nào đồng âm?',
          hint: 'Hỏi thử: các nghĩa có cùng chỉ vị trí/hình dáng giống nhau không, hay một nghĩa hoàn toàn tách biệt (như chỉ thời gian xưa)?',
          steps: [
            '<strong>Nhóm “chân” (1, 2, 3):</strong> Đều có sợi dây liên hệ về <strong>phần dưới cùng nâng đỡ hoặc tiếp giáp</strong> (chân người → chân bàn → chân mây) ⇒ <strong>từ đa nghĩa</strong>.',
            '<strong>Nhóm “cổ” (a, b, c):</strong> (a) <em>cổ áo</em> và (b) <em>cổ hươu</em> liên quan đến phần nối đầu–thân ⇒ <strong>từ đa nghĩa</strong>; riêng (c) <em>chùa cổ</em> nghĩa là lâu đời, xưa cũ (không liên hệ gì với bộ phận cơ thể) ⇒ <strong>từ đồng âm</strong> với (a) và (b).'
          ]
        },
        {
          type: 'Dạng 2 · Chỉ ra và nêu tác dụng của Hoán dụ (chuẩn khung 2 bước)',
          problem: 'Phân tích phép hoán dụ trong câu: “Cả sân trường reo hò khi tiếng trống khai giảng vang lên” và “Tre giữ mái nhà tranh, giữ đồng lúa chín”.',
          hint: 'Bước 1: Chỉ rõ từ ngữ hoán dụ + đối tượng được gọi tên + kiểu quan hệ. Bước 2: Nêu tác dụng gợi hình, gợi cảm.',
          steps: [
            '<strong>Câu 1 (“Cả sân trường”):</strong> Lấy <strong>vật chứa</strong> (sân trường) chỉ <strong>vật được chứa</strong> (tất cả thầy cô, học sinh đang tập trung). Tác dụng: diễn tả ngắn gọn, sinh động không khí náo nức lan tỏa khắp không gian.',
            '<strong>Câu 2 (“Mái nhà tranh”, “đồng lúa chín”):</strong> Lấy <strong>bộ phận / hình ảnh cụ thể</strong> chỉ <strong>cuộc sống bình yên, thành quả lao động của người dân quê hương</strong>. Tác dụng: gợi cảnh làng quê thân thương và làm nổi bật công lao bảo vệ Tổ quốc của cây tre.'
          ]
        }
      ],
      pitfalls: [
        { title: 'Bẫy 1: Nhầm Hoán dụ với Ẩn dụ', wrong: 'Gọi “áo chàm” hay “mái nhà tranh” là ẩn dụ vì không thấy từ “như”.', right: 'Cả hai đều không có từ “như”, nhưng <strong>Ẩn dụ</strong> dựa trên sự <strong>giống nhau</strong> (mặt hồ giống mặt gương), còn <strong>Hoán dụ</strong> dựa trên sự <strong>đi liền thực tế</strong> (người Việt Bắc mặc áo chàm thật).' },
        { title: 'Bẫy 2: Thấy khác từ loại liền kết luận ngay là Từ đồng âm', wrong: 'Cho rằng “đường phố” và “đường mía” là đa nghĩa, hoặc thấy “ăn cơm / ăn ảnh” khác sắc thái liền gọi là đồng âm.', right: 'Phải bám vào <strong>mối liên hệ nghĩa</strong>: “đường phố” (lối đi) và “đường mía” (chất ngọt) hoàn toàn đứt nghĩa ⇒ đồng âm; còn “nặng tạ” (trọng lượng lớn) → “nặng tình” (tình cảm sâu dày) có liên hệ mức độ ⇒ đa nghĩa.' }
      ],
      quickCheck: [
        { q: 'Cặp từ in đậm nào dưới đây là TỪ ĐỒNG ÂM?', opts: ['Mũi thuyền rẽ sóng – Mũi em bị lạnh', 'Quả bóng tròn – Mặt gương sáng bóng', 'Nước mắt mặn – Nước sông dâng cao', 'Chân núi mờ sương – Chân ghế bị lung lay'], ans: 1, exp: '“Quả bóng” (đồ vật hình cầu) và “sáng bóng” (tính chất nhẵn, phản sáng) không liên hệ nghĩa với nhau ⇒ từ đồng âm.' },
        { q: 'Trong câu “Bàn tay ta làm nên tất cả / Có sức người sỏi đá cũng thành cơm”, hình ảnh “bàn tay” là biện pháp tu từ gì?', opts: ['So sánh', 'Hoán dụ (bộ phận chỉ toàn thể con người lao động)', 'Nhân hóa', 'Điệp ngữ'], ans: 1, exp: '“Bàn tay” là bộ phận gắn trực tiếp với người lao động, dùng để chỉ con người cần cù ⇒ hoán dụ (bộ phận – toàn thể).' },
        { q: 'Thành ngữ “Tre già măng mọc” khuyên nhủ hoặc khẳng định điều gì?', opts: ['Cây tre càng già càng dễ bị chặt bỏ', 'Thế hệ trước đi qua sẽ có thế hệ trẻ kế tiếp, nối dài sức sống', 'Chỉ có măng non mới làm được đồ dùng', 'Người lớn tuổi không nên hướng dẫn thế hệ trẻ'], ans: 1, exp: '“Tre già măng mọc” khẳng định quy luật tiếp nối bền bỉ giữa các thế hệ trong gia đình và dân tộc.' }
      ]
    },

    /* ===================== MỤC 4 ===================== */
    {
      num: 'Mục 4',
      name: 'Tập làm thơ lục bát, Viết đoạn cảm xúc thơ lục bát & Nói về quê hương',
      pages: 'tr. 100–105',
      core: 'Tập làm thơ lục bát cần <strong>chốt cặp vần và thanh 6–6–8 trước</strong>; viết đoạn cảm xúc phải <strong>lùi đầu dòng 1 đoạn duy nhất</strong>, dùng ngôi thứ nhất hòa quyện <strong>nội dung + nghệ thuật</strong>; bài nói cần bằng chứng rõ và tương tác tự nhiên.',
      example: 'Đoạn văn cảm xúc mở bằng tên bài thơ + tác giả + ấn tượng chung, thân đoạn trích từ ngữ/tu từ, kết đoạn khẳng định thông điệp.',
      hook: 'Muốn viết hay cả thơ lẫn đoạn văn ở Bài 4, hãy nhớ quy tắc <strong>“Khung trước — Cảm xúc sau”</strong>: thơ khóa chặt vần 6–6–8 rồi thổi hình ảnh; đoạn văn khóa đủ Mở–Thân–Kết trong 1 đoạn rồi phân tích đúng 2–3 chi tiết đắt giá.',
      whenUsed: 'Sáng tác 2–4 dòng thơ lục bát đúng luật · Viết đoạn văn 150 chữ (hoặc 6–8 câu) ghi lại cảm xúc về một bài thơ lục bát · Lập dàn ý và trình bày bài nói về tình cảm quê hương.',
      visualSvg:
        '<svg viewBox="0 0 320 155" class="w-full max-w-[320px] h-auto" role="img" aria-label="Sơ đồ 3 phần đoạn văn cảm xúc bài thơ lục bát">' +
          '<text x="160" y="18" text-anchor="middle" font-size="13" font-weight="800" fill="var(--page-accent)">KHUNG ĐOẠN VĂN CẢM XÚC THƠ LỤC BÁT</text>' +
          '<rect x="16" y="28" width="288" height="32" rx="8" fill="var(--page-accent-soft)" stroke="var(--page-accent)" stroke-width="1.6"/>' +
          '<text x="28" y="48" font-size="12" font-weight="800" fill="var(--page-accent)">1. MỞ ĐOẠN:</text>' +
          '<text x="115" y="48" font-size="11.5" font-weight="700" fill="var(--ink)">Tên bài, tác giả + Cảm xúc chung</text>' +
          '<rect x="16" y="68" width="288" height="44" rx="8" fill="var(--sub-tieng-viet-soft)" stroke="var(--sub-tieng-viet)" stroke-width="1.6"/>' +
          '<text x="28" y="87" font-size="12" font-weight="800" fill="var(--sub-tieng-viet)">2. THÂN ĐOẠN:</text>' +
          '<text x="128" y="87" font-size="11.5" font-weight="700" fill="var(--ink)">Cảm xúc về nội dung &amp; chủ đề</text>' +
          '<text x="128" y="103" font-size="11.5" font-weight="700" fill="var(--ink)">+ Phân tích vần, nhịp, hình ảnh, tu từ</text>' +
          '<rect x="16" y="120" width="288" height="28" rx="8" fill="var(--sub-viet-noi-soft)" stroke="var(--sub-viet-noi)" stroke-width="1.6"/>' +
          '<text x="28" y="138" font-size="12" font-weight="800" fill="var(--sub-viet-noi)">3. KẾT ĐOẠN:</text>' +
          '<text x="120" y="138" font-size="11.5" font-weight="700" fill="var(--ink)">Khái quát ấn tượng &amp; Bài học bản thân</text>' +
        '</svg>',
      points: [
        { label: 'Quy trình 3 bước tập làm bài thơ lục bát', body: '<strong>Bước 1:</strong> Chọn đề tài gần gũi (quê hương, gia đình, mùa hè…) và đặt nhan đề gợi hình. <strong>Bước 2:</strong> Viết cặp 6–8 đầu tiên, khóa chặt vần tiếng 6–6, đối thanh huyền–ngang ở 6–8, thêm so sánh/nhân hóa/từ láy. <strong>Bước 3:</strong> Đọc thành tiếng kiểm tra nhịp, vần, chính tả và sửa từ chưa hay.' },
        { label: 'Yêu cầu bắt buộc của đoạn văn cảm xúc thơ lục bát', body: 'Chỉ viết <strong>1 đoạn văn duy nhất</strong> (lùi đầu dòng ở chữ đầu, kết thúc bằng dấu chấm, không xuống dòng tách đoạn), dùng <strong>ngôi thứ nhất (“em / tôi”)</strong>, kết hợp hài hòa <strong>cảm xúc về nội dung</strong> với <strong>nhận xét hình thức nghệ thuật</strong> (thể thơ lục bát, vần nhịp, từ ngữ, hình ảnh, biện pháp tu từ).' },
        { label: 'Dàn ý 3 phần chuẩn SGK (tr. 103)', body: '<strong>Mở đoạn (1–2 câu):</strong> Giới thiệu bài thơ, tác giả (hoặc ca dao khuyết danh) và ấn tượng bao trùm. <strong>Thân đoạn (4–6 câu):</strong> Phân tích vẻ đẹp nội dung, trích ngắn từ ngữ/hình ảnh nổi bật, chỉ rõ hiệu quả của thể thơ lục bát và biện pháp tu từ. <strong>Kết đoạn (1–2 câu):</strong> Khẳng định sức sống bài thơ và tình cảm với quê hương.' },
        { label: 'Nói và nghe: Tình cảm con người với quê hương', body: 'Chuẩn bị câu khái quát chủ đề + 2–3 bằng chứng cụ thể từ tác phẩm đã học (lũy tre, truyện cổ, món ăn dân dã) hoặc trải nghiệm cá nhân. Khi nói giữ giọng ấm áp, nhìn người nghe, kết hợp ảnh/nhạc vừa phải để không làm loãng nội dung.' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Hoàn thành gieo vần và sáng tác tiếp cặp lục bát đúng luật',
          problem: 'Điền tiếng đúng luật vào chỗ trống trong 2 dòng sau: “Gió chiều thổi mát rặng tre / Tiếng chim ríu rít trưa … ngân …”.',
          hint: 'Chữ trống 1 là tiếng thứ 6 dòng bát phải vần “-e” (thanh Bằng) với “tre”; chữ trống 2 là tiếng thứ 8 phải là thanh Bằng trái dấu với chữ trống 1!',
          steps: [
            '<strong>Bước 1 (Chốt tiếng 6 dòng bát):</strong> Tiếng 6 dòng lục là <em>tre</em> (vần -e, thanh ngang) ⇒ chọn <em>hè</em> (vần -e, thanh huyền) cho đúng khung cảnh “tiếng chim trưa hè”.',
            '<strong>Bước 2 (Chốt tiếng 8 dòng bát):</strong> Vì tiếng 6 là <em>hè</em> (thanh huyền) nên tiếng 8 bắt buộc là thanh ngang ⇒ chọn <em>vang</em> (cụm <em>ngân vang</em>).',
            '<strong>Kết quả hoàn chỉnh:</strong> “Gió chiều thổi mát rặng <strong>tre</strong> / Tiếng chim ríu rít trưa <strong>hè</strong> ngân <strong>vang</strong>.” (Đủ 6–8, vần <em>tre–hè</em>, đối thanh <em>hè</em> huyền ↔ <em>vang</em> ngang!).'
          ]
        },
        {
          type: 'Dạng 2 · Lập dàn ý nhanh đoạn văn cảm xúc về 1 bài ca dao quê hương',
          problem: 'Lập dàn ý 3 phần cho đoạn văn nêu cảm xúc về bài ca dao “Đường lên xứ Lạng bao xa…”.',
          hint: 'Nhớ gắn mỗi ý cảm xúc với một chi tiết/từ ngữ trích ngắn trong bài ca dao.',
          steps: [
            '<strong>Mở đoạn:</strong> Giới thiệu bài ca dao về xứ Lạng (khuyết danh) mang đến niềm tự hào, xao xuyến trước non nước biên cương.',
            '<strong>Thân đoạn:</strong> (1) Câu hỏi mở đầu gợi đường lên xứ Lạng giàu thử thách nhưng gần gũi; (2) Lời mời “Ai ơi, đứng lại mà trông” cùng điệp từ “kìa” giới thiệu núi thành Lạng, sông Tam Cờ hùng vĩ; (3) Thể thơ lục bát chuẩn, nhịp chẵn êm ái như lời hát mời gọi du khách.',
            '<strong>Kết đoạn:</strong> Khẳng định bài ca dao bồi đắp tình yêu danh thắng quê hương và nhắc em biết trân trọng vẻ đẹp đất nước.'
          ]
        }
      ],
      pitfalls: [
        { title: 'Bẫy 1: Xuống dòng nhiều lần khi đề yêu cầu viết ĐOẠN VĂN', wrong: 'Tách Mở đoạn, Thân đoạn, Kết đoạn thành 3 đoạn riêng biệt như bài văn ngắn.', right: 'Đoạn văn chỉ có <strong>1 lần lùi đầu dòng duy nhất</strong>, viết liền mạch từ đầu đến dấu chấm cuối — vi phạm hình thức đoạn sẽ bị trừ ngay 0,5 điểm!' },
        { title: 'Bẫy 2: Chỉ kể lại nội dung bài thơ mà quên phân tích nghệ thuật', wrong: 'Diễn xuôi lại từng câu thơ mà không nhắc tới thể thơ lục bát, vần nhịp, từ láy hay biện pháp tu từ.', right: 'Luôn gắn <strong>“Nội dung + Nghệ thuật”</strong>: mỗi lần khen cảnh đẹp hay tình cảm, hãy trích 1 cụm từ đắt giá và chỉ tên biện pháp tu từ/nhịp thơ làm nên sức gợi đó.' }
      ],
      quickCheck: [
        { q: 'Hình thức trình bày nào ĐÚNG chuẩn một đoạn văn thể hiện cảm xúc về bài thơ lục bát?', opts: ['Chia thành 3 đoạn tách biệt cho dễ nhìn', 'Viết liền 1 đoạn duy nhất, lùi đầu dòng ở chữ đầu và kết bằng dấu chấm', 'Gạch đầu dòng từng ý cảm nhận', 'Chép lại nguyên văn cả bài thơ vào giữa đoạn rồi không phân tích'], ans: 1, exp: 'Đoạn văn bắt buộc viết liền mạch thành 1 khối duy nhất, mở đầu bằng chữ viết hoa lùi vào đầu dòng và kết thúc bằng dấu ngắt đoạn.' },
        { q: 'Để tiếp vần chuẩn sau câu lục “Ánh trăng tỏa sáng sân đình”, dòng bát nào dưới đây đúng cả vần lẫn đối thanh 6–8?', opts: ['Tiếng đàn êm dịu lung linh bên thềm', 'Tiếng đàn êm dịu an bình xóm thôn', 'Tiếng sáo vang vọng đẹp xinh sớm chiều', 'Lũy tre xanh mướt lung linh trăng vàng'], ans: 1, exp: '“đình” (vần -inh) hiệp vần với “bình” (tiếng 6, thanh huyền) và đối thanh với “thôn” (tiếng 8, thanh ngang). Các phương án khác sai đối thanh hoặc sai vị trí thanh/vần!' },
        { q: 'Khi trình bày bài nói về tình cảm quê hương, cách dùng tranh ảnh hoặc bài hát minh họa nào là hợp lí nhất?', opts: ['Hát trọn cả 3 bài hát rồi mới nói 2 câu kết', 'Chỉ đọc nguyên chữ trên giấy, không nhìn người nghe', 'Chèn 1–2 hình ảnh hoặc 1 đoạn ngâm thơ ngắn đúng chỗ để tăng sức hấp dẫn', 'Không cần chuẩn bị ý chính, nghĩ gì nói nấy'], ans: 2, exp: 'Phương tiện hỗ trợ chỉ nên dùng vừa đủ, đúng điểm nhấn để làm nổi bật nội dung bài nói mà không làm loãng mạch trình bày.' }
      ]
    }
  ];
})();

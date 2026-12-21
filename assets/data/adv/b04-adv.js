/**
 * assets/data/adv/b04-adv.js — Chuyên Đề Nâng Cao 9–10đ Bài 4: Quê hương yêu dấu (Ngữ văn 6 KNTT)
 * Chưng cất 4 chiêu cốt lõi từ Phiếu 13–16 NSHM (100% ví dụ tự biên soạn mới, không chép ngữ liệu gốc).
 */
(function () {
  'use strict';
  window.CHAPTER_ADV_DATA = window.CHAPTER_ADV_DATA || {};

  window.CHAPTER_ADV_DATA.b04 = [
    /* ===================== CHIÊU 1 ===================== */
    {
      id: 'b04-a1',
      badge: 'Chiêu 1 · Đọc hiểu 9đ (Phiếu 13–14 NSHM)',
      title: 'Kiểm định nhanh Lục bát chuẩn & Lục bát biến thể theo 3 vòng quét',
      signal: 'Đề đọc hiểu cho 2–4 dòng ca dao hoặc thơ lục bát (kể cả biến thể) yêu cầu xác định <strong>số tiếng, cách gieo vần, ngắt nhịp, phối thanh</strong> và nêu hiệu quả nhạc điệu.',
      method:
        '<strong>Vòng 1 (Đếm tiếng & Nhịp):</strong> So chuẩn 6–8 và nhịp chẵn (2/2/2, 4/4). Nếu có dòng đổi số tiếng (ví dụ 8–8 hoặc 7–8) hay nhịp lẻ (3/3) ⇒ chốt ngay <strong>lục bát biến thể</strong>.<br/>' +
        '<strong>Vòng 2 (Vẽ cung vần 6 → 6 → 8):</strong> Khoanh tiếng 6 dòng lục → nối sang tiếng 6 dòng bát → nối tiếng 8 dòng bát xuống tiếng 6 dòng lục sau; ghi rõ vần chính hay vần thông.<br/>' +
        '<strong>Vòng 3 (Quét thanh B–T–B & đối Huyền/Ngang):</strong> Tiếng 2 (B), 4 (T), 6 (B), 8 (B); kiểm tra tiếng 6–8 dòng bát bắt buộc trái dấu <strong>huyền ↔ ngang</strong>.',
      trap: 'Nhiều bạn chỉ ghi chung chung “gieo vần lưng, ngắt nhịp chẵn” mà <strong>không trích cụ thể cặp tiếng bắt vần và dấu gạch chéo nhịp (/)</strong> — sẽ mất nửa số điểm barem!',
      example: {
        problem: 'Chỉ ra cách gieo vần, ngắt nhịp và kiểm tra thanh điệu tiếng 6–8 của đoạn thơ sau: “Sông quê nước chảy hiền hòa / Cánh buồm no gió lướt qua bến chiều / Bờ đê vang tiếng sáo diều / Mây hồng in bóng sớm chiều quê em.”',
        hint: 'Ghi rõ từng cặp tiếng hiệp vần ở vị trí mấy, đánh dấu nhịp chẵn (/) rồi kiểm tra dấu thanh của tiếng 6 và tiếng 8 ở hai dòng bát.',
        steps: [
          '<strong>Bước 1 (Gieo vần 6–6–8):</strong> Tiếng 6 dòng 1 (<em>hòa</em>) vần với tiếng 6 dòng 2 (<em>qua</em>); tiếng 8 dòng 2 (<em>chiều</em>) vần với tiếng 6 dòng 3 (<em>diều</em>); tiếng 6 dòng 3 (<em>diều</em>) vần với tiếng 6 dòng 4 (<em>chiều</em>).',
          '<strong>Bước 2 (Ngắt nhịp):</strong> Ngắt nhịp chẵn uyển chuyển — dòng 1, 3: nhịp 2/2/2 hoặc 2/4 (<em>Sông quê / nước chảy hiền hòa</em>); dòng 2, 4: nhịp 4/4 (<em>Cánh buồm no gió / lướt qua bến chiều</em>).',
          '<strong>Bước 3 (Kiểm định thanh 6–8):</strong> Dòng 2 có tiếng 6 = <em>qua</em> (B-ngang) ↔ tiếng 8 = <em>chiều</em> (B-huyền); dòng 4 có tiếng 6 = <em>chiều</em> (B-huyền) ↔ tiếng 8 = <em>em</em> (B-ngang) ⇒ <strong>lục bát chuẩn 100%</strong>, tạo âm hưởng du dương, êm ái.'
        ]
      },
      practice: {
        q: 'Cặp thơ “Trời xanh trải rộng cánh đồng / Cò bay thẳng cánh giữa dòng mây trôi” có điểm nào chuẩn luật lục bát?',
        opts: [
          'Gieo vần chân ở tiếng 6 (đồng) – tiếng 8 (trôi)',
          'Vần lưng 6–6 (đồng – dòng) và đối thanh tiếng 6 (dòng: huyền) ↔ tiếng 8 (trôi: ngang)',
          'Cả hai dòng đều là lục bát biến thể 7 tiếng',
          'Tiếng thứ 4 của cả hai dòng đều mang thanh Bằng'
        ],
        ans: 1,
        exp: 'Tiếng 6 dòng lục “đồng” vần với tiếng 6 dòng bát “dòng” (-ông/-ong vần thông gần, cùng thanh huyền); tiếng 6 “dòng” (huyền) đối thanh với tiếng 8 “trôi” (ngang), còn tiếng 4 “rộng” và “cánh” đều là thanh Trắc!'
      }
    },

    /* ===================== CHIÊU 2 ===================== */
    {
      id: 'b04-a2',
      badge: 'Chiêu 2 · Cảm thụ 9–10đ (Phiếu 13–14 NSHM)',
      title: 'Phân tích hình ảnh biểu tượng quê hương & chất nhạc dân gian trong ca dao–thơ lục bát',
      signal: 'Đề hỏi tác dụng của <strong>từ láy, điệp ngữ</strong>, giải mã <strong>giá trị biểu tượng</strong> của một hình ảnh quê hương (cánh cò, lũy tre, dòng sông, hoa đồng nội…) và liên hệ <strong>2–3 hành động cụ thể</strong>.',
      method:
        '<strong>Lớp 1 (Chỉ đúng tín hiệu nghệ thuật):</strong> Trích chính xác từ láy / điệp ngữ / hình ảnh đặt trong ngoặc kép.<br/>' +
        '<strong>Lớp 2 (Giải mã 2 tầng tác dụng):</strong> ① <em>Nghệ thuật/nhạc điệu</em> (tạo nhịp ngân nga, làm câu thơ sinh động, giàu sức gợi); ② <em>Nội dung & biểu tượng</em> (vẻ đẹp cảnh sắc + phẩm chất tốt đẹp của con người Việt Nam + tình yêu, niềm tự hào của tác giả).<br/>' +
        '<strong>Lớp 3 (Liên hệ hành động lớp 6):</strong> Nêu 2–3 việc làm <strong>cụ thể, đo được</strong> (giữ gìn môi trường xanh–sạch, tìm hiểu di tích/ca dao quê mình, giới thiệu nét đẹp quê hương với bạn bè).',
      trap: 'Hay trả lời câu hành động quá chung chung (“em sẽ cố gắng yêu quê hương hơn”) hoặc nêu tác dụng từ láy/điệp ngữ mà <strong>bỏ quên tầng nghĩa biểu tượng & tình cảm tác giả</strong>!',
      example: {
        problem: 'Cho hai dòng thơ: “Rì rào lũy trúc bờ ao / Xanh xanh dáng đứng dạt dào tình quê.” Hãy phân tích tác dụng của các từ láy và nêu thông điệp gợi ra từ hình ảnh “lũy trúc”.',
        hint: 'Lọc ra đủ 3 từ láy (tả âm thanh, màu sắc, cảm xúc), chỉ rõ vẻ đẹp cảnh + phẩm chất biểu tượng của cây trúc.',
        steps: [
          '<strong>Bước 1 (Gọi tên từ láy):</strong> Ba từ láy giàu sức gợi: <em>rì rào</em> (tượng thanh), <em>xanh xanh</em> (tả sắc màu êm dịu), <em>dạt dào</em> (tả độ tràn đầy của cảm xúc).',
          '<strong>Bước 2 (Phân tích tác dụng kép):</strong> Về nghệ thuật, các từ láy tạo âm hưởng du dương, giàu nhạc tính cho câu lục bát; về nội dung, khắc họa không gian làng quê yên bình, mát lành và tấm lòng gắn bó sâu nặng của tác giả với quê hương.',
          '<strong>Bước 3 (Giải mã biểu tượng):</strong> Hình ảnh <em>lũy trúc xanh đứng thẳng</em> không chỉ tả cây cối mà còn tượng trưng cho cốt cách ngay thẳng, bền bỉ, thủy chung của người dân Việt — nhắn nhủ mỗi học sinh biết trân trọng và giữ gìn vẻ đẹp bình dị nơi mình sinh ra.'
        ]
      },
      practice: {
        q: 'Khi đề yêu cầu “nêu 2–3 hành động cụ thể của học sinh để giữ gìn vẻ đẹp quê hương”, phương án nào đạt trọn điểm barem nhất?',
        opts: [
          'Em sẽ luôn ghi nhớ bài thơ và cảm thấy rất tự hào về quê hương mình.',
          'Không xả rác bừa bãi ở nơi công cộng, tham gia trồng cây xanh ở trường–xóm và tìm hiểu, lan tỏa các làn điệu dân ca, di tích địa phương.',
          'Quê hương em có rất nhiều cảnh đẹp và món ăn ngon nổi tiếng.',
          'Học sinh nào cũng cần yêu quê hương đất nước nhiều hơn nữa.'
        ],
        ans: 1,
        exp: 'Barem 9–10đ yêu cầu hành động cụ thể, thiết thực đúng lứa tuổi học sinh lớp 6 (bảo vệ môi trường, trồng cây, giữ gìn văn hóa địa phương), không nói khẩu hiệu chung chung.'
      }
    },

    /* ===================== CHIÊU 3 ===================== */
    {
      id: 'b04-a3',
      badge: 'Chiêu 3 · Tiếng Việt 9–10đ (Phiếu 15 NSHM)',
      title: 'Mẹo phân biệt tuyệt đối Đồng âm vs Đa nghĩa · Hoán dụ vs Ẩn dụ & Thành ngữ',
      signal: 'Đề cho một loạt cụm từ chứa cùng một vỏ âm thanh (như <em>lá, hạt, đánh, chín, bạc, đàn…</em>) bắt xếp nhóm nghĩa, phân biệt đồng âm–đa nghĩa; hoặc yêu cầu nhận diện hoán dụ–ẩn dụ và đặt câu/viết đoạn có <strong>thành ngữ</strong>.',
      method:
        '<strong>Quy tắc 1 (Cây gia đình nghĩa — Đồng âm vs Đa nghĩa):</strong> Viết ra <strong>nghĩa gốc</strong> trước. Cụm nào còn nối được với nghĩa gốc (qua hình dáng, vị trí, hoạt động tương tự) ⇒ xếp chung nhánh <strong>đa nghĩa</strong>; cụm nào cắt đứt hoàn toàn ⇒ tách riêng thành <strong>từ đồng âm</strong>.<br/>' +
        '<strong>Quy tắc 2 (Phép thử “Giống vs Gần” — Ẩn dụ vs Hoán dụ):</strong> Thử thêm chữ “giống như” — hợp lí thì là <strong>Ẩn dụ</strong> (tương đồng); còn hai sự vật đi liền nhau trong đời sống thực (áo–người, mái nhà–gia đình, lớp–học sinh) thì là <strong>Hoán dụ</strong> (tương cận).<br/>' +
        '<strong>Quy tắc 3 (Đưa thành ngữ vào đoạn văn):</strong> Giải đúng nghĩa bóng của thành ngữ, đặt tự nhiên vào vị trí vị ngữ/bổ ngữ, <strong>gạch chân và chú thích ngắn</strong> ngay cuối đoạn nếu đề yêu cầu.',
      trap: 'Rất dễ gộp nhầm một từ đồng âm vào nhóm đa nghĩa khi chỉ nhìn thoáng vỏ chữ, hoặc dùng thành ngữ <strong>sai sắc thái tình cảm</strong> (đưa thành ngữ chê trách vào câu đang ca ngợi quê hương)!',
      example: {
        problem: 'Phân loại tiếng “đá” trong 3 cụm: (1) hòn đá ven suối, (2) cốc nước đá mát lạnh, (3) đá bóng ngoài sân — chỉ rõ nhóm đa nghĩa và từ đồng âm. Sau đó đặt 1 câu ca ngợi tinh thần quê hương có dùng thành ngữ “đồng sức đồng lòng”.',
        hint: 'Tìm nghĩa gốc của “đá” (chất rắn cứng trong tự nhiên), rồi kiểm tra xem “nước đá” và “đá bóng” có còn nối được với nghĩa gốc đó không!',
        steps: [
          '<strong>Bước 1 (Nhóm từ đa nghĩa):</strong> (1) <em>hòn đá</em> (chất khoáng rắn cứng — nghĩa gốc) và (2) <em>nước đá</em> (nước đông lạnh cứng rắn như đá — nghĩa chuyển) có sợi dây liên hệ về tính chất cứng rắn ⇒ <strong>từ đa nghĩa</strong>.',
          '<strong>Bước 2 (Tách từ đồng âm):</strong> (3) <em>đá bóng</em> chỉ hoạt động dùng chân tác động lực mạnh, hoàn toàn không liên quan đến chất rắn ⇒ <strong>từ đồng âm</strong> với (1) và (2).',
          '<strong>Bước 3 (Vận dụng thành ngữ chuẩn sắc thái):</strong> “Mỗi dịp bão về, bà con xóm em luôn <u>đồng sức đồng lòng</u> giúp nhau chằng chống mái nhà và dọn sạch đường làng.” (<em>Đồng sức đồng lòng</em>: cùng chung sức lực và ý chí vượt khó).'
        ]
      },
      practice: {
        q: 'Xét tiếng “lợi” trong 3 cụm: (1) có lợi cho sức khỏe, (2) lợi răng bị sưng, (3) thu lợi lớn từ vườn cây. Nhận định nào CHÍNH XÁC nhất?',
        opts: [
          'Cả (1), (2), (3) đều là một từ đa nghĩa',
          '(1) và (3) là từ đa nghĩa (cùng chỉ ích lợi/kết quả tốt); (2) là từ đồng âm (chỉ phần thịt quanh chân răng)',
          '(1) và (2) là từ đa nghĩa; (3) là từ đồng âm',
          'Cả (1), (2), (3) đều là từ đồng âm với nhau'
        ],
        ans: 1,
        exp: '“Có lợi” và “thu lợi” cùng chung sợi dây nghĩa về điều có ích, mang lại giá trị tốt (đa nghĩa); còn “lợi răng” là bộ phận cơ thể, hoàn toàn không liên quan nghĩa ⇒ đồng âm với (1) và (3).'
      }
    },

    /* ===================== CHIÊU 4 ===================== */
    {
      id: 'b04-a4',
      badge: 'Chiêu 4 · Viết 9–10đ (Phiếu 16 NSHM)',
      title: 'Làm thơ lục bát 4 dòng đúng luật & Viết đoạn cảm xúc thơ lục bát đạt 8/8 tiêu chí',
      signal: 'Đề phần Viết yêu cầu: (1) Sáng tác 2–4 dòng thơ lục bát theo chủ đề yêu thích; hoặc (2) Viết đoạn văn (~150 chữ / 6–8 câu) thể hiện cảm xúc sau khi đọc một bài thơ lục bát.',
      method:
        '<strong>Chiêu làm thơ lục bát 30 giây:</strong> Chọn sẵn <strong>bộ 3 tiếng vần Bằng</strong> (ví dụ: <em>xanh – lành – nhà</em>) đặt vào vị trí <strong>6(lục 1) – 6(bát 1) – 8(bát 1)</strong> trước, đảm bảo 6–8 trái dấu huyền/ngang, rồi mới điền hình ảnh về trước cho đủ 6 và 8 tiếng.<br/>' +
        '<strong>Chiêu viết đoạn cảm xúc 4 nhịp (150 chữ):</strong><br/>' +
        '① <em>Mở đoạn (1–2 câu):</em> Lùi đầu dòng, dùng ngôi thứ nhất (“Em…”), giới thiệu tên bài thơ, tác giả và cảm xúc chủ đạo.<br/>' +
        '② <em>Thân đoạn — Nội dung (2–3 câu):</em> Nêu vẻ đẹp chính của cảnh/tình trong bài, trích 2–3 cụm từ đắt giá trong ngoặc kép.<br/>' +
        '③ <em>Thân đoạn — Nghệ thuật (2 câu):</em> Gọi tên thể thơ lục bát, cách gieo vần, ngắt nhịp êm ái và 1–2 biện pháp tu từ (điệp ngữ, nhân hóa, hoán dụ, từ láy…) làm tăng sức gợi.<br/>' +
        '④ <em>Kết đoạn (1–2 câu):</em> Khẳng định ý nghĩa bài thơ với bản thân và chốt bằng dấu chấm câu.',
      trap: 'Hai lỗi mất điểm oan phổ biến nhất trong bảng kiểm 8 tiêu chí: ① <strong>Quên dùng ngôi thứ nhất (“em / tôi”)</strong> làm đoạn văn nghe khô như tóm tắt; ② <strong>Viết thiếu phân tích hình thức nghệ thuật</strong> (không nhắc vần, nhịp, tu từ).',
      example: {
        problem: 'Viết đoạn văn khoảng 6–7 câu nêu cảm xúc về 4 dòng thơ lục bát sau: “Quê em có rặng dừa xanh / Có con sông nhỏ uốn quanh xóm làng / Đêm hè gió thổi dịu dàng / Vầng trăng soi sáng tiếng đàn bên hiên.”',
        hint: 'Đủ 1 đoạn liền mạch, có “em”, phân tích hình ảnh (rặng dừa xanh, con sông uốn quanh, vầng trăng, tiếng đàn) + nghệ thuật (điệp từ “có”, thể thơ lục bát, từ láy “dịu dàng”).',
        steps: [
          '<strong>Mở đoạn (Ngôi thứ nhất + Ấn tượng chung):</strong> Đọc bốn dòng thơ lục bát mộc mạc về làng quê, trong lòng em dâng lên niềm yêu mến và cảm giác bình yên đến lạ.',
          '<strong>Thân đoạn — Nội dung & Trích dẫn:</strong> Trước mắt em hiện ra khung cảnh quê nhà thân thuộc qua những nét vẽ trong trẻo: “rặng dừa xanh”, “con sông nhỏ uốn quanh xóm làng” cùng đêm hè lộng gió có vầng trăng và “tiếng đàn bên hiên”.',
          '<strong>Thân đoạn — Nghệ thuật (Bí quyết lấy 9–10đ):</strong> Điệp từ “có” lặp lại tự nhiên như lời giới thiệu đầy tự hào, kết hợp từ láy “dịu dàng” và vần lưng “xanh – quanh”, “làng – dàng” của thể thơ lục bát nhịp chẵn tạo nên nhạc điệu êm ái như khúc hát ru.',
          '<strong>Kết đoạn (Thông điệp bản thân):</strong> Chỉ bằng bốn câu thơ ngắn gọn, tác giả đã khơi dậy trong em tình yêu tha thiết với những vẻ đẹp giản dị của quê hương và nhắc em biết trân trọng từng khoảnh khắc bình yên quanh mình.'
        ]
      },
      practice: {
        q: 'Rà soát bảng kiểm 8 tiêu chí cho đoạn văn cảm xúc thơ lục bát: yếu tố nào KHÔNG được phép thiếu ở phần Thân đoạn?',
        opts: [
          'Kể lại tiểu sử chi tiết của tác giả từ nhỏ đến lớn',
          'Trích dẫn từ ngữ, hình ảnh gợi cảm xúc kết hợp nêu cảm nhận về cả nội dung lẫn hình thức nghệ thuật (thể thơ, vần nhịp, tu từ)',
          'Tách mỗi ý thành một đoạn nhỏ có gạch đầu dòng',
          'Chép lại nguyên văn toàn bộ bài thơ vào giữa đoạn'
        ],
        ans: 1,
        exp: 'Thân đoạn chuẩn barem 9–10đ luôn phải hòa quyện cảm xúc về nội dung + trích ngắn từ ngữ/hình ảnh nổi bật + nhận xét yếu tố nghệ thuật của thơ lục bát.'
      }
    }
  ];
})();

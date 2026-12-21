/**
 * assets/data/adv/b10-adv.js — Phòng Luyện Nâng Cao 9–10đ (Chưng cất Phiếu 37–40 NSHM) · Bài 10: Cuốn sách tôi yêu
 * Chuẩn Vàng v4.2 · 100% ví dụ tự biên soạn an toàn bản quyền · cỡ chữ >= 14px · 0 lỗi thô
 */
(function () {
  'use strict';
  window.CHAPTER_ADV_DATA = window.CHAPTER_ADV_DATA || {};
  window.CHAPTER_ADV_DATA.b10 = [
    {
      id: 'b10-a1',
      badge: 'Chiêu 1 · Phiếu 37–39 NSHM',
      title: 'Chiến thuật "4 bước xử lí đề Tổng hợp" khi gặp ngữ liệu mới hoàn toàn ngoài SGK',
      signal: 'Đề kiểm tra cuối năm cho một truyện ngắn, truyện ngụ ngôn đời thường hoặc bài thơ năm chữ/lục bát hoàn toàn mới ngoài SGK, đi kèm chuỗi 5–6 câu hỏi từ nhận biết thể loại, tìm chi tiết, giải mã hình ảnh biểu tượng đến rút bài học.',
      method: 'Chạy <strong>quy trình 4 bước bất biến trong 8 phút</strong>: ① <strong>Bước 1 — Chốt thể loại &amp; ngôi kể / thể thơ</strong> (truyện thì soi ngôi thứ nhất xưng <em>tôi</em> hay ngôi thứ ba; thơ thì đếm số chữ mỗi dòng). ② <strong>Bước 2 — Quét chi tiết trực tiếp trên văn bản</strong> (gạch chân đúng câu trả lời cho câu hỏi "vì sao / làm gì", không suy diễn quá đà). ③ <strong>Bước 3 — Giải mã hình ảnh biểu tượng &amp; biện pháp tu từ</strong> theo 2 tầng (nghĩa đen thực tế → nghĩa biểu trưng tình cảm/nhân cách). ④ <strong>Bước 4 — Chốt thông điệp đời sống</strong> bằng 2 câu trọn vẹn (nhận thức + hành động cụ thể).',
      trap: 'Trả lời câu hỏi biểu tượng chỉ dừng ở nghĩa đen (ví dụ tả hình dáng đồ vật mà quên ý nghĩa gắn kết tình cảm) hoặc quên gọi tên thể loại/ngôi kể ở câu 1 dẫn đến mất điểm dễ nhất.',
      example: {
        problem: 'Đọc truyện ngắn tự biên soạn: "Bà nội tôi có thói quen giữ lại những mảnh vải hoa thừa sau mỗi lần may áo mới. Hồi bé, tôi cứ thắc mắc sao bà không bỏ đi cho gọn tủ. Đến mùa đông năm tôi học lớp sáu, bà lấy ra chiếc chăn nhỏ ghép từ hàng chục ô vải hoa rực rỡ tặng tôi mang tới trường bán trú. Đắp chiếc chăn ấy, tôi bỗng hiểu từng mảnh vải nhỏ bé đều mang theo hơi ấm bàn tay kiên nhẫn của bà." Thực hiện 4 bước: (1) Xác định ngôi kể; (2) Ý nghĩa biểu tượng của "chiếc chăn ghép vải hoa"; (3) Thông điệp rút ra.',
        hint: 'Bước 1 soi từ "tôi" → ngôi thứ nhất; Bước 2–3 tách nghĩa thực của mảnh vải thừa và nghĩa biểu tượng tình thương, đức tính tiết kiệm của bà.',
        steps: [
          '<strong>Bước 1 (Nhận diện khung văn bản):</strong> Thể loại <strong>truyện ngắn hiện đại</strong>, kể theo <strong>ngôi thứ nhất</strong> (nhân vật xưng <em>tôi</em>) giúp câu chuyện chân thực, giàu cảm xúc.',
          '<strong>Bước 2–3 (Giải mã hình ảnh biểu tượng 2 tầng):</strong> Nghĩa thực: chiếc chăn ấm được khâu từ những mảnh vải vụn tiết kiệm. Nghĩa biểu tượng: là <strong>kết tinh của đức tính cần kiệm, khéo léo và tình yêu thương chắt chiu, bền bỉ</strong> bà nội dành cho cháu.',
          '<strong>Bước 4 (Rút thông điệp 9–10đ):</strong> Những điều tưởng chừng nhỏ bé, giản dị trong cuộc sống nếu được nâng niu bằng lòng kiên nhẫn và tình yêu thương sẽ trở thành món quà tinh thần vô giá sưởi ấm con người.'
        ]
      },
      practice: {
        q: 'Khi gặp câu hỏi đọc hiểu về một hình ảnh giàu sức gợi (như chiếc chăn ghép, vết sẹo gỗ, ngọn đèn khuya) trong ngữ liệu ngoài SGK, cách trả lời nào chắc chắn đạt trọn điểm?',
        opts: [
          'Chỉ nêu màu sắc và kích thước vật lí của đồ vật đó',
          'Giải thích đủ 2 tầng: nghĩa thực trong câu chuyện và nghĩa biểu trưng về phẩm chất, tình cảm hoặc bài học nhân sinh',
          'Kể lại toàn bộ cốt truyện từ câu đầu đến câu cuối',
          'Viết một câu cảm thán ngắn gọn: "Hình ảnh ấy rất đẹp và cảm động"'
        ],
        ans: 1,
        exp: 'Đáp án chuẩn barem đọc hiểu luôn chấm điểm ở cả 2 lớp: hiểu đúng chi tiết thực và nâng lên được ý nghĩa biểu tượng sâu xa.'
      }
    },
    {
      id: 'b10-a2',
      badge: 'Chiêu 2 · Tổng hợp Tiếng Việt cả năm',
      title: 'Mẹo quét sạch điểm câu Tiếng Việt tổng hợp cuối năm (5 trụ cột)',
      signal: 'Đề tổng hợp trộn nhiều yêu cầu Tiếng Việt trong cùng 1 đề: chỉ ra &amp; nêu tác dụng biện pháp tu từ, phân tích cụm từ mở rộng, xác định trạng ngữ, nêu công dụng dấu ngoặc kép / dấu chấm phẩy, giải nghĩa yếu tố Hán Việt.',
      method: 'Bật <strong>Bộ lọc 5 trụ cột Tiếng Việt lớp 6</strong> trước khi đặt bút: ① <strong>5 biện pháp tu từ</strong> (<em>So sánh</em> có từ so sánh; <em>Nhân hoá</em> cho vật hồn người; <em>Ẩn dụ</em> giấu vế A theo nét giống; <em>Hoán dụ</em> dựa quan hệ gần gũi bộ phận–toàn thể; <em>Điệp ngữ</em> lặp từ tạo nhịp) — trả lời đủ 3 khóa: Gọi tên + Gợi hình/nhịp + Biểu cảm. ② <strong>Cụm danh/động/tính từ</strong>: tìm từ trung tâm rồi xem phần phụ mở rộng làm rõ chi tiết gì. ③ <strong>Trạng ngữ</strong>: tách bởi dấu phẩy, hỏi <em>khi nào / ở đâu / vì sao / bằng cách nào</em> → tác dụng bổ sung thông tin và liên kết câu. ④ <strong>Dấu câu</strong>: ngoặc kép (4 công dụng: nghĩa đặc biệt, dẫn trực tiếp, tên tác phẩm, mỉa mai); chấm phẩy (ngăn cách bộ phận liệt kê phức tạp). ⑤ <strong>Hán Việt</strong>: tách tiếng, ghép từ quen cùng họ.',
      trap: 'Thấy biện pháp tu từ nhưng chỉ gọi tên mà quên phân tích hiệu quả cụ thể gắn với hình ảnh trong câu, hoặc nhầm dấu chấm phẩy với dấu phẩy trong chuỗi liệt kê dài.',
      example: {
        problem: 'Xét câu văn tự biên soạn: "Mỗi buổi sáng mùa thu, trên sân trường 6A03, tiếng trống báo giờ học vang lên giòn giã như gọi bầy chim nhỏ về tổ; những hàng cây bàng rì rào kể chuyện đón gió mới; từng trang sách mở ra những “chân trời” tri thức rộng lớn." Hãy chỉ ra: (a) 1 trạng ngữ và tác dụng; (b) 1 biện pháp tu từ và tác dụng; (c) công dụng dấu chấm phẩy và dấu ngoặc kép.',
        hint: 'Soi cụm đứng đầu trước dấu phẩy (trạng ngữ), cụm "hàng cây bàng rì rào kể chuyện" (nhân hoá), dấu ";" tách 3 vế liệt kê dài và từ "chân trời" không phải bầu trời thật.',
        steps: [
          '<strong>(a) Trạng ngữ:</strong> "Mỗi buổi sáng mùa thu" (thời gian) và "trên sân trường 6A03" (nơi chốn) — bổ sung bối cảnh thời gian, không gian cho sự việc và giúp câu văn mạch lạc.',
          '<strong>(b) Biện pháp tu từ:</strong> <strong>Nhân hoá</strong> ("những hàng cây bàng rì rào kể chuyện đón gió mới") — khiến thiên nhiên trở nên gần gũi, có hồn, giàu sức sống, thể hiện niềm vui háo hức của học sinh mỗi sáng tới trường.',
          '<strong>(c) Dấu câu:</strong> <strong>Dấu chấm phẩy (;)</strong> đánh dấu ranh giới giữa 3 bộ phận trong chuỗi liệt kê phức tạp (mỗi vế đã có cấu trúc chủ–vị riêng); <strong>Dấu ngoặc kép</strong> quanh từ “chân trời” đánh dấu từ ngữ dùng theo <strong>nghĩa đặc biệt</strong> (chỉ không gian hiểu biết rộng mở mà sách mang lại).'
        ]
      },
      practice: {
        q: 'Trong câu tự biên soạn: "Trong thư viện nhỏ, nhóm bạn lớp 6A03 say mê tra cứu sách khoa học; mấy bạn cuối bàn chăm chú vẽ pô-xtơ truyện cổ tích; cô thủ thư dịu dàng sắp lại từng ngăn tủ gỗ.", dấu chấm phẩy (;) có công dụng gì?',
        opts: [
          'Đánh dấu lời nói trực tiếp của cô thủ thư',
          'Đánh dấu ranh giới giữa các bộ phận trong một chuỗi liệt kê phức tạp',
          'Thay thế cho dấu chấm hỏi ở cuối câu nghi vấn',
          'Đánh dấu tên một cuốn sách khoa học'
        ],
        ans: 1,
        exp: 'Chuỗi liệt kê gồm 3 khung cảnh song song có cấu tạo phức tạp (mỗi bộ phận đều đầy đủ chủ ngữ – vị ngữ) nên dùng dấu chấm phẩy để phân tách rành mạch.'
      }
    },
    {
      id: 'b10-a3',
      badge: 'Chiêu 3 · Phiếu 37–40 NSHM',
      title: 'Kỹ năng liên hệ từ trang sách ra đời sống (Lòng biết ơn · Lắng nghe · Văn hoá đọc)',
      signal: 'Câu hỏi vận dụng cuối phần Đọc hiểu (1,0–1,5 điểm) hoặc đoạn văn 150 chữ: "Từ câu chuyện/bài thơ trên, em rút ra bài học ứng xử nào cho bản thân?" hoặc "Nêu một việc làm cụ thể thể hiện lòng biết ơn / kiểm soát lời nói / trân trọng thiên nhiên / giữ thói quen đọc sách".',
      method: 'Áp dụng <strong>Công thức Liên hệ 3 nấc (Nhận thức → Hành động cụ thể → Giá trị lan toả)</strong>: ① <strong>Nấc 1 (Chạm nhận thức):</strong> Gọi đúng bài học tinh thần cốt lõi gợi ra từ văn bản (biết ơn sự hi sinh thầm lặng của cha mẹ, giữ bình tĩnh trước khi nói để không làm tổn thương ai, lắng nghe thiên nhiên, nuôi dưỡng thói quen đọc sách). ② <strong>Nấc 2 (2 hành động cụ thể ở tuổi 11):</strong> Đưa việc làm đo được, làm được ngay hôm nay (phụ giúp việc nhà, nói lời cảm ơn, hít thở sâu 5 giây khi bực tức, đọc 15 trang sách giấy trước khi ngủ). ③ <strong>Nấc 3 (Chốt ý nghĩa):</strong> Khẳng định thay đổi nhỏ của mỗi người làm cuộc sống ấm áp và văn minh hơn.',
      trap: 'Viết chung chung kiểu "Em sẽ cố gắng làm con ngoan trò giỏi" không gắn với vấn đề cụ thể của đề (lời nói lúc nóng giận, lòng biết ơn, bảo vệ thiên nhiên, văn hoá đọc) nên chỉ đạt tối đa nửa số điểm.',
      example: {
        problem: 'Từ ý nghĩa của một bài thơ về tình thương thầm lặng của cha mẹ, hãy viết câu trả lời liên hệ (4–5 câu) nêu bài học ứng xử và việc làm cụ thể của em.',
        hint: 'Đi đủ 3 nấc: nhận ra tình thương vô điều kiện của cha mẹ → nêu 2 việc làm thật gần gũi mỗi ngày → chốt giá trị của lòng biết ơn.',
        steps: [
          '<strong>Nấc 1 (Nhận thức):</strong> Bài thơ giúp em nhận ra cha mẹ luôn âm thầm che chở, hi sinh và bao dung cho những vụng dại của con mà chưa từng đòi hỏi đền đáp.',
          '<strong>Nấc 2 (Hành động cụ thể):</strong> Vì vậy, em tự nhắc mình mỗi ngày phải biết nói lời cảm ơn, xin lỗi chân thành, chủ động chia sẻ việc nhà như dọn bàn học, rửa bát giúp mẹ và lắng nghe lời khuyên của bố mẹ bằng thái độ lễ phép.',
          '<strong>Nấc 3 (Giá trị lan toả):</strong> Lòng biết ơn không cần những điều lớn lao mà bắt đầu từ chính sự quan tâm nhỏ bé nhưng đều đặn hằng ngày.'
        ]
      },
      practice: {
        q: 'Đề bài yêu cầu liên hệ bài học kiểm soát lời nói khi nóng giận với bạn bè. Cách viết liên hệ nào thuyết phục và sát barem nhất?',
        opts: [
          'Em thấy tức giận là chuyện bình thường nên ai làm em bực thì em cứ quát lại ngay.',
          'Em học cách hít thở sâu, im lặng vài giây để bình tĩnh lại trước khi góp ý nhẹ nhàng với bạn, bởi lời nói sắc nhọn có thể để lại vết thương tinh thần rất khó lành.',
          'Em sẽ không bao giờ nói chuyện với bất kì bạn nào trong lớp nữa.',
          'Em hứa sẽ học thuộc lòng toàn bộ bảng cửu chương.'
        ],
        ans: 1,
        exp: 'Đáp án B đạt trọn 3 nấc: nhận thức rõ hậu quả của lời nói nóng nảy + hành động cụ thể vừa sức (hít thở sâu, góp ý nhẹ nhàng) + thái độ tích cực.'
      }
    },
    {
      id: 'b10-a4',
      badge: 'Chiêu 4 · Phiếu 37, 38, 40 NSHM',
      title: 'Khung bài văn Nghị luận về hiện tượng đời sống gợi ra từ cuốn sách đạt 9–10đ',
      signal: 'Đề Tập làm văn (4–5 điểm) cuối năm: trình bày ý kiến về một hiện tượng đời sống quan trọng (văn hoá đọc sách trước mạng xã hội, trách nhiệm lắng nghe thiên nhiên, hậu quả của lời nói thiếu kiểm soát...) — có thể gắn trực tiếp với một cuốn sách em đã đọc.',
      method: 'Dựng <strong>Khung Nghị luận 5 đoạn chuẩn 9–10đ</strong>: ① <strong>Mở bài:</strong> Dẫn dắt tự nhiên (từ cuốn sách yêu thích hoặc thực tế đời sống) → nêu rõ hiện tượng và lập trường của em. ② <strong>Thân bài 1 (Cầu nối sách / Thực trạng):</strong> Tóm lược <em>thật gọn 3–4 câu</em> chi tiết sách làm điểm tựa (nếu đề gắn sách) và chỉ ra biểu hiện thực tế của hiện tượng hôm nay. ③ <strong>Thân bài 2 (Hệ thống 2–3 lí lẽ + bằng chứng):</strong> Phân tích nguyên nhân và ý nghĩa/tác hại (mỗi lí lẽ đi kèm 1 bằng chứng gần gũi, xác thực). ④ <strong>Thân bài 3 (Bàn luận mở rộng &amp; Giải pháp tuổi 11):</strong> Đề xuất 2–3 việc làm khả thi cho bản thân, gia đình, lớp học (có thể nêu 1 ý phản biện ngắn để lập luận sắc sảo). ⑤ <strong>Kết bài:</strong> Khẳng định lại giá trị của hiện tượng/thói quen tích cực và gửi gắm lời nhắn ý nghĩa.',
      trap: 'Viết cả bài chỉ có 1 đoạn dài ngoằng, kể lể lan man cốt truyện cuốn sách quá 50% dung lượng, hoặc đưa lí lẽ suông không có bằng chứng cụ thể.',
      example: {
        problem: 'Lập dàn ý chi tiết 5 đoạn (khoảng 350 chữ) cho đề bài: "Viết bài văn trình bày ý kiến của em về tầm quan trọng của việc nuôi dưỡng thói quen đọc sách giấy trong thời đại điện thoại và mạng xã hội."',
        hint: 'Kết hợp khéo một cuốn sách yêu thích ở Mở bài/Thân bài 1 → 2 lí lẽ sắc bén về giá trị sách giấy → giải pháp thực tế 15 phút đọc sách mỗi tối.',
        steps: [
          '<strong>Đoạn 1 — Mở bài:</strong> Nhắc cuốn sách yêu thích (ví dụ <em>Dế Mèn phiêu lưu kí</em>) đã mở ra thế giới kì diệu; nêu hiện tượng nhiều bạn nhỏ hiện nay mải mê video ngắn mà bỏ quên sách giấy và khẳng định: giữ gìn văn hoá đọc là vô cùng cần thiết.',
          '<strong>Đoạn 2 — Thân bài 1 (Thực trạng &amp; điểm tựa từ sách):</strong> Thực tế sau giờ học, nhiều học sinh cầm điện thoại lướt mạng hàng giờ thay vì mở sách; trong khi một trang sách hay rèn sự tập trung sâu mà những đoạn clip vài chục giây không thể thay thế.',
          '<strong>Đoạn 3 — Thân bài 2 (Lí lẽ + Bằng chứng):</strong> Lí lẽ 1: Sách giấy mở rộng tri thức, làm giàu vốn từ và khả năng viết văn (dẫn chứng từ chính việc đọc sách giúp viết đoạn cảm thụ giàu hình ảnh hơn). Lí lẽ 2: Đọc sách nuôi dưỡng sự đồng cảm, khả năng lắng nghe và bảo vệ mắt khỏi ánh sáng xanh quá mức.',
          '<strong>Đoạn 4 — Thân bài 3 (Giải pháp &amp; mở rộng):</strong> Công nghệ vẫn hữu ích nếu tra cứu hợp lí, nhưng cần cân bằng: lập "Góc đọc sách 6A03", đặt quy tắc đọc 15 phút sách giấy trước khi ngủ và trao đổi sách hay cùng bạn bè mỗi cuối tuần.',
          '<strong>Đoạn 5 — Kết bài:</strong> Khẳng định sách là người bạn trung thành thắp sáng trí tuệ và tâm hồn; kêu gọi mỗi bạn trẻ bắt đầu bằng việc mở một trang sách ngay tối nay.'
        ]
      },
      practice: {
        q: 'Trong bài văn nghị luận về một hiện tượng đời sống gợi ra từ cuốn sách đã đọc, tỉ lệ dung lượng hợp lí nhất giữa "tóm lược chi tiết cuốn sách" và "phân tích lí lẽ – bằng chứng đời sống" là gì?',
        opts: [
          '90% tóm tắt trọn vẹn cốt truyện cuốn sách, 10% nêu cảm nghĩ cuối bài',
          'Khoảng 20–30% nêu gọn chi tiết đắt trong sách làm điểm tựa, 70–80% tập trung triển khai ý kiến, lí lẽ, bằng chứng đời sống và giải pháp hành động',
          'Không cần nhắc tên cuốn sách hay tác giả dù đề bài yêu cầu',
          'Chỉ liệt kê 10 câu danh ngôn mà không phân tích lí lẽ nào'
        ],
        ans: 1,
        exp: 'Chi tiết sách đóng vai trò điểm tựa khơi nguồn và bằng chứng văn học; trọng tâm của bài nghị luận vẫn là hệ thống lí lẽ, bằng chứng thực tế và giải pháp thuyết phục.'
      }
    }
  ];
})();

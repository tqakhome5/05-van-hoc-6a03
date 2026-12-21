/**
 * assets/data/adv/b05-adv.js — Phòng Luyện Nâng Cao 9–10đ (Chưng cất Phiếu 17–20 NSHM) · Bài 5: Những nẻo đường xứ sở
 * Chuẩn Vàng v4.2 · 100% ví dụ tự biên soạn an toàn bản quyền · cỡ chữ >= 14px · 0 lỗi thô
 */
(function () {
  'use strict';
  window.CHAPTER_ADV_DATA = window.CHAPTER_ADV_DATA || {};
  window.CHAPTER_ADV_DATA.b05 = [
    {
      id: 'b05-a1',
      badge: 'Chiêu 1 · Phiếu 17–18 NSHM',
      title: 'Đọc hiểu Kí & Du kí theo trục: Sự thực khách quan + Cái "tôi" cảm xúc',
      signal: 'Đề cho một đoạn kí/hồi kí/du kí ngoài SGK, hỏi: "Xác định thể loại và dấu hiệu nhận biết", "Tìm chi tiết bộc lộ tình cảm nhân vật tôi", hoặc "Rút ra thông điệp / điều làm kí ức trở nên sâu sắc".',
      method: 'Chẻ văn bản kí thành <strong>2 trục song song</strong>: Trục 1 (Sự thực) gồm <em>ngôi thứ nhất xưng tôi + thời gian/địa điểm/con người thật + trình tự kể</em>; Trục 2 (Cảm xúc) gồm <em>từ ngữ bộc lộ trực tiếp nỗi nhớ, niềm yêu + hình ảnh thiên nhiên/đồ vật gắn với kỉ niệm</em>. Khi rút thông điệp, luôn nâng từ sự việc nhỏ lên giá trị tình cảm gia đình, quê hương hoặc thiên nhiên.',
      trap: 'Chỉ chép nguyên một câu trong đoạn trích mà không gọi tên đặc trưng thể loại (sự thực + ngôi thứ nhất + cảm xúc), hoặc trả lời thông điệp quá cụt kiểu "Em thấy rất hay".',
      example: {
        problem: 'Đọc đoạn kí tự biên soạn: "Mùa hè năm lớp năm, tôi theo ông ngoại ra bến đò sông Hồng lúc năm giờ sáng. Mặt sông bảng lảng sương trắng, mùi phù sa ngai ngái quen thuộc ùa vào mũi. Ông nắm bàn tay bé xíu của tôi, chỉ về dải bãi bồi xanh mướt mà cười hiền. Sau này đi qua bao cây cầu bê tông rộng lớn, tôi vẫn nhớ mãi cảm giác ấm áp từ bàn tay chai sạn của ông buổi sớm hôm ấy." Hãy xác định thể loại, 2 dấu hiệu nhận biết và thông điệp của đoạn trích.',
        hint: 'Soi ngay chữ "tôi", mốc thời gian/địa điểm cụ thể (mùa hè năm lớp năm, bến đò sông Hồng) và ý nghĩa của kỉ niệm nhỏ theo suốt cuộc đời.',
        steps: [
          '<strong>Bước 1 (Thể loại &amp; dấu hiệu):</strong> Đoạn trích thuộc thể loại <strong>kí (hồi kí)</strong>. Dấu hiệu: ① Ghi lại sự việc có thật trong quá khứ gắn với thời gian, địa danh rõ ràng (năm lớp năm, bến đò sông Hồng); ② Người kể xưng ngôi thứ nhất (<em>tôi</em>) kết hợp tả cảnh với bộc lộ nỗi nhớ sâu lắng.',
          '<strong>Bước 2 (Cảm xúc nhân vật tôi):</strong> Qua chi tiết giữ mãi cảm giác ấm áp từ bàn tay chai sạn của ông, nhân vật tôi thể hiện tình yêu thương kính trọng ông ngoại và sự gắn bó thiết tha với dòng sông quê hương.',
          '<strong>Bước 3 (Thông điệp 9–10đ):</strong> Những kỉ niệm tuổi thơ giản dị bên người thân và quê hương chính là hành trang tinh thần ấm áp nuôi dưỡng tâm hồn mỗi con người khi trưởng thành.'
        ]
      },
      practice: {
        q: 'Khi gặp câu hỏi đọc hiểu "Điều gì làm cho kỉ niệm trong bài kí trở nên sâu sắc, đáng nhớ suốt đời?", hướng trả lời nào dễ đạt trọn điểm barem nhất?',
        opts: [
          'Chép lại toàn bộ đoạn văn dài nhất trong đề bài',
          'Nêu sự kết hợp giữa chi tiết chân thực gần gũi (con người, cảnh vật) với tình cảm chân thành và bài học trưởng thành của nhân vật tôi',
          'Chỉ ghi một câu: "Vì câu chuyện rất vui và có nhiều tình tiết kì ảo"',
          'Bàn sang một bài thơ lục bát khác không liên quan đến đề'
        ],
        ans: 1,
        exp: 'Kí chinh phục người đọc bằng sự chân thực của chi tiết đời thường gắn chặt với rung động tâm hồn và dấu ấn nuôi dưỡng nhân cách.'
      }
    },
    {
      id: 'b05-a2',
      badge: 'Chiêu 2 · Phiếu 18–19 NSHM',
      title: 'Phân tích So sánh tạo hình bậc thầy & Cách quan sát đa giác quan',
      signal: 'Đề yêu cầu: "Chỉ ra và nêu tác dụng biện pháp so sánh/nhân hoá trong câu văn miêu tả thiên nhiên" hoặc "Viết đoạn 5–7 câu miêu tả cảnh đẹp có dùng so sánh (gạch chân, chú thích)".',
      method: 'Dùng công thức <strong>3 khóa chuẩn barem</strong>: Khóa 1 — Gọi đúng tên biện pháp + trích chính xác vế A, từ so sánh, vế B; Khóa 2 — Chỉ rõ tác dụng tạo hình (gợi màu sắc, hình khối, âm thanh, chuyển động qua giác quan nào); Khóa 3 — Chỉ tác dụng biểu cảm (nhấn mạnh vẻ đẹp riêng của cảnh và sự tinh tế, yêu thiên nhiên của tác giả).',
      trap: 'Chỉ ghi công thức sáo rỗng "làm câu văn hay hơn, sinh động hơn" mà bỏ mất Khóa 2 (gợi rõ hình ảnh/giác quan gì) và Khóa 3 (thái độ tác giả) nên luôn bị trừ 0,5 điểm.',
      example: {
        problem: 'Phân tích tác dụng biện pháp so sánh trong câu tự biên soạn: "Hoàng hôn buông xuống phá Tam Giang, mặt nước nhuộm cam đỏ lấp lánh như một tấm gấm rực rỡ vừa được ánh chiều dệt xong."',
        hint: 'Bóc đúng 3 khóa: vế A – vế B là gì, màu sắc – độ lấp lánh hiện lên thế nào, và tác giả nhìn cảnh với tâm trạng ra sao?',
        steps: [
          '<strong>Khóa 1 (Gọi tên &amp; chỉ rõ):</strong> Biện pháp tu từ <strong>so sánh</strong>, đối chiếu <em>mặt nước phá Tam Giang nhuộm cam đỏ lấp lánh</em> với <em>tấm gấm rực rỡ vừa dệt xong</em> (qua từ so sánh <em>như</em>).',
          '<strong>Khóa 2 (Tác dụng gợi hình – đa giác quan):</strong> Gợi lên bằng thị giác sắc màu rực rỡ, độ óng ánh và vẻ quý giá, mịn màng của mặt nước lúc hoàng hôn; khiến khung cảnh trở nên sống động, tráng lệ.',
          '<strong>Khóa 3 (Tác dụng biểu cảm):</strong> Thể hiện con mắt quan sát tinh tế cùng niềm say mê, tự hào của người viết trước vẻ đẹp thiên nhiên xứ sở.'
        ]
      },
      practice: {
        q: 'Đề bài yêu cầu phân tích tác dụng câu: "Dòng suối trên núi róc rách len qua khe đá như bản đàn trong trẻo giữa rừng xanh." Ý nào bắt buộc phải có để ăn trọn điểm tối đa?',
        opts: [
          'Chỉ cần viết: "Câu văn dùng so sánh nên đọc rất hay."',
          'Chỉ rõ so sánh tiếng suối chảy với bản đàn trong trẻo → gợi âm thanh êm tai, nhịp nhàng bằng thính giác và thể hiện cảm xúc thư thái, yêu rừng núi của tác giả',
          'Phân tích cấu tạo từ ghép của từ "rừng xanh"',
          'Khẳng định câu văn dùng biện pháp hoán dụ vì có khe đá'
        ],
        ans: 1,
        exp: 'Gọi đúng đối tượng so sánh + nêu rõ hiệu quả giác quan (thính giác: âm thanh trong trẻo, êm ái) + thái độ tác giả là đủ 3 khóa ăn trọn barem.'
      }
    },
    {
      id: 'b05-a3',
      badge: 'Chiêu 3 · Phiếu 19 NSHM',
      title: 'Phân biệt chính xác 4 công dụng của Dấu ngoặc kép (" ") không nhầm 1 câu',
      signal: 'Đề cho chùm 3–4 ngữ liệu chứa dấu ngoặc kép (trộn lẫn trích lời nói, tên tác phẩm, nghĩa đặc biệt, hàm ý mỉa mai) và yêu cầu nêu đúng công dụng từng trường hợp.',
      method: 'Chạy <strong>phép thử loại trừ 3 giây</strong> theo thứ tự: ① Có đứng sau lời dẫn trực tiếp / dấu hai chấm của một người nói không? → <strong>Dẫn trực tiếp</strong>. ② Bên trong có phải tên sách, truyện, bài thơ, tờ báo, lễ hội? → <strong>Đánh dấu tên tác phẩm / báo</strong>. ③ Không thuộc 2 loại trên → Soi giọng điệu: gợi liên tưởng đẹp/mới mẻ → <strong>Nghĩa đặc biệt</strong>; khen ngược để chê → <strong>Hàm ý mỉa mai</strong>.',
      trap: 'Nhầm biệt danh/cách gọi giàu hình ảnh (như "thành phố sương mù", "lá phổi xanh") sang tên tác phẩm hoặc sang lời trích dẫn trực tiếp.',
      example: {
        problem: 'Phân biệt công dụng dấu ngoặc kép trong 3 câu tự biên soạn: (1) Cuốn sách "Dế Mèn phiêu lưu kí" mở ra thế giới đồng thoại rực rỡ. (2) Vịnh Hạ Long được bạn bè quốc tế ca ngợi là "kì quan đá dựng giữa trời cao". (3) Chiếc đồng hồ báo thức hôm nay lại "tốt bụng" im thin thít khiến tôi suýt trễ giờ.',
        hint: 'Áp dụng phép thử 3 giây: tên sách → cách gọi mang nghĩa đặc biệt → khen ngược mang hàm ý châm biếm vui.',
        steps: [
          '<strong>Câu (1):</strong> Đánh dấu <strong>tên tác phẩm văn học</strong> được dẫn trong câu (cuốn sách <em>Dế Mèn phiêu lưu kí</em>).',
          '<strong>Câu (2):</strong> Đánh dấu <strong>cụm từ dùng theo nghĩa đặc biệt</strong> (nhấn mạnh vẻ đẹp kì vĩ, độc nhất vô nhị như tác phẩm nghệ thuật khổng lồ của thiên nhiên).',
          '<strong>Câu (3):</strong> Đánh dấu từ ngữ dùng với <strong>hàm ý mỉa mai, hài hước</strong> ("tốt bụng" mang nghĩa ngược: chiếc đồng hồ hỏng chuông gây rắc rối).'
        ]
      },
      practice: {
        q: 'Trong câu tự biên soạn: "Nghe tin lớp đạt giải Nhất kéo co, bạn lớp trưởng reo lên: “Đoàn kết là sức mạnh vô địch của 6A03!”", dấu ngoặc kép có công dụng nào?',
        opts: [
          'Đánh dấu từ ngữ hiểu theo hàm ý mỉa mai',
          'Đánh dấu tên một bài hát tập thể',
          'Đánh dấu lời nói trực tiếp của nhân vật (kết hợp dấu hai chấm phía trước)',
          'Đánh dấu từ ngữ được hiểu theo nghĩa đặc biệt'
        ],
        ans: 2,
        exp: 'Đứng ngay sau dấu hai chấm và ghi nguyên văn câu reo của bạn lớp trưởng → chắc chắn là công dụng dẫn lời nói trực tiếp.'
      }
    },
    {
      id: 'b05-a4',
      badge: 'Chiêu 4 · Phiếu 20 NSHM',
      title: 'Khung bài văn Tả cảnh sinh hoạt 9–10đ (Bao quát → Cận cảnh con người → Dư âm)',
      signal: 'Đề Tập làm văn (4–5 điểm): "Viết bài văn tả một cảnh sinh hoạt mà em đã chứng kiến hoặc tham gia" (chợ sáng, giờ ra chơi, sinh hoạt dưới cờ, sum họp gia đình, gói bánh chưng...).',
      method: 'Dựng bài theo <strong>khung điện ảnh 4 nhịp</strong>: ① Mở bài trực tiếp/gián tiếp gọi rõ <em>cảnh gì – ở đâu – khi nào</em>; ② Thân bài đoạn 1: <em>Tả bao quát không gian, thời tiết, không khí chung</em>; ③ Thân bài đoạn 2–3: <em>Phóng to hoạt động của 2–3 nhóm người tiêu biểu theo trình tự thời gian</em> (mỗi nhóm có động từ mạnh + âm thanh + 1 câu so sánh/nhân hoá); ④ Kết bài: <em>Cảm xúc đọng lại &amp; giá trị gắn kết cộng đồng/gia đình</em>.',
      trap: 'Viết chung chung cả bài không có chi tiết đắt giá, không chia đoạn thân bài rõ ràng, hoặc quên rà soát bảng kiểm 7 tiêu chí (trình tự, miêu tả kết hợp biểu cảm, chính tả).',
      example: {
        problem: 'Hãy triển khai đoạn Thân bài cận cảnh (6–8 câu) tả cảnh buổi sinh hoạt dưới cờ sáng thứ Hai ở trường em sao cho sống động và có điểm nhấn cảm xúc.',
        hint: 'Bám sát chuỗi hành động thật: tiếng trống đội → giây phút chào cờ trang nghiêm → tiết mục văn nghệ/kể chuyện sôi nổi → ánh mắt hào hứng của học sinh.',
        steps: [
          '<strong>Nhịp 1 (Tín hiệu mở màn):</strong> Đúng bảy giờ mười lăm, tiếng trống đội vang lên dõng dạc khiến cả sân trường đang rì rầm bỗng im phăng phắc như mặt hồ lặng gió.',
          '<strong>Nhịp 2 (Khoảnh khắc trang nghiêm):</strong> Khi giai điệu Quốc ca cất lên, hàng trăm cánh tay đồng loạt giơ cao ngang trán, ánh mắt hướng về lá cờ đỏ sao vàng đang phần phật tung bay trong nắng sớm.',
          '<strong>Nhịp 3 (Điểm nhấn sôi nổi &amp; cảm xúc):</strong> Tiếp đó, bầu không khí trở nên ấm áp và rộn rã hẳn lên với phần trao cờ thi đua và tiết mục kể chuyện về tình bạn của lớp trực tuần; những tràng pháo tay giòn giã vang khắp sân làm em thấy tràn đầy năng lượng cho một tuần học mới.'
        ]
      },
      practice: {
        q: 'Để bài văn tả cảnh sinh hoạt đạt mức 9–10 điểm theo bảng kiểm NSHM, yếu tố nâng tầm nào nên được ưu tiên nhất ở Thân bài?',
        opts: [
          'Chép thật nhiều con số thống kê diện tích sân trường, số lớp học',
          'Kết hợp trình tự miêu tả rõ ràng với cận cảnh cử chỉ, âm thanh, lời nói sinh động của con người và cảm xúc chân thực của bản thân',
          'Chỉ tả cảnh bầu trời và hàng cây xung quanh cho thật dài',
          'Viết liền một đoạn duy nhất từ Mở bài đến Kết bài không xuống dòng'
        ],
        ans: 1,
        exp: 'Bảng kiểm nhấn mạnh 4 trụ cột: đúng trọng tâm hoạt động con người, trình tự mạch lạc, kết hợp miêu tả–biểu cảm và dùng từ ngữ sinh động.'
      }
    }
  ];
})();

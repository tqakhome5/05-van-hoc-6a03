/**
 * assets/data/adv/b01-adv.js — Chuyên Đề Nâng Cao 9–10đ Bài 1: Tôi và các bạn (Ngữ văn 6 KNTT)
 * Chưng cất 4 chiêu cốt lõi từ hệ thống phiếu luyện tập NSHM (Phiếu 01–04) — 100% ngữ liệu & ví dụ tự biên soạn mới.
 */
(function () {
  'use strict';
  window.CHAPTER_ADV_DATA = window.CHAPTER_ADV_DATA || {};

  window.CHAPTER_ADV_DATA.b01 = [
    /* ===================== CHIÊU 1 ===================== */
    {
      id: 'b01-a1',
      badge: 'Chiêu 1 · Đọc hiểu 9đ (Phiếu 01–02)',
      title: 'Đọc hiểu Truyện đồng thoại theo barem (Loài vật + Tính cách người, cốt truyện, ngôi kể)',
      signal: 'Đề cho một ngữ liệu truyện ngắn mới ngoài SGK có nhân vật loài vật hoặc cây cỏ trò chuyện, rồi hỏi: <em>Xác định thể loại, ngôi kể, đặc trưng truyện đồng thoại và ý nghĩa chi tiết tiêu biểu</em>.',
      method:
        '<strong>Bước 1 (Chốt thể loại + ngôi kể):</strong> Nêu đúng "Truyện đồng thoại"; kiểm tra có xưng "tôi" hay không để chốt Ngôi thứ 1 / Ngôi thứ 3.<br/>' +
        '<strong>Bước 2 (Chứng minh 2 lớp song song):</strong> Luôn tách 2 gạch đầu dòng: (a) <em>Đặc tính tự nhiên của loài</em> + (b) <em>Đặc điểm tính cách, lời nói, tình cảm giống con người</em>.<br/>' +
        '<strong>Bước 3 (Giải mã chi tiết biểu tượng):</strong> Chi tiết gắn với bộ phận cơ thể loài vật (như vỏ ốc, gai nhím, chiếc lá) thường tượng trưng cho <strong>sự sẻ chia, đức hi sinh hoặc giá trị thầm lặng</strong>.',
      trap: 'Nhiều bạn chỉ trả lời một dòng "vì nhân vật là con vật biết nói" nên bị trừ nửa số điểm; đề chuẩn luôn chấm đủ <strong>cả đặc tính sinh học lẫn tính cách người</strong> kèm dẫn chứng cụ thể trong ngữ liệu!',
      example: {
        problem: 'Đọc đoạn truyện mới: "Mưa rào đổ xuống làm ngập lối cỏ. Chú Kiến Lửa đứng run bên vũng nước không sao qua nổi. Thấy vậy, bác Ốc Sên rụt râu một nhịp rồi mỉm cười hạ chiếc vỏ xoắn sát mép bùn, cõng Kiến Lửa bò chậm rãi qua chỗ cạn." — Hãy chỉ ra đặc trưng truyện đồng thoại và ý nghĩa hành động của bác Ốc Sên.',
        hint: 'Tìm chi tiết đúng sinh học của ốc sên/kiến, chi tiết nhân hóa giống người, rồi rút phẩm chất từ hành động hạ vỏ cõng bạn.',
        steps: [
          '<strong>Bước 1 (Thể loại & Ngôi kể):</strong> Thể loại <strong>truyện đồng thoại</strong>, kể theo <strong>ngôi thứ ba</strong> (người kể giấu mình).',
          '<strong>Bước 2 (Chứng minh 2 lớp đặc trưng):</strong> Đặc tính loài vật: Ốc Sên có <em>râu, vỏ xoắn, bò chậm rãi</em>; Kiến Lửa nhỏ bé sợ nước. Đặc điểm con người: Ốc Sên biết <em>mỉm cười, quan sát, sẻ chia</em> giúp đỡ bạn lúc hoạn nạn.',
          '<strong>Bước 3 (Ý nghĩa hành động):</strong> Chiếc vỏ nặng vốn là vật che chở bản thân nay trở thành "chiếc cầu" cứu bạn ⇒ ca ngợi <strong>lòng nhân ái, sự sẵn lòng giúp đỡ người yếu thế</strong> dù bản thân không hề nhanh nhẹn.'
        ]
      },
      practice: {
        q: 'Khi đề yêu cầu "Chỉ ra đặc trưng truyện đồng thoại trong đoạn trích", cách trả lời nào ăn trọn 100% điểm barem?',
        opts: [
          'Vì đoạn trích có nhiều câu đối thoại dài và vui nhộn.',
          'Vì nhân vật là loài vật/đồ vật vừa giữ đặc tính tự nhiên của loài (dẫn chứng), vừa mang lời nói, cảm xúc, tính cách con người (dẫn chứng).',
          'Vì câu chuyện xảy ra ở khu rừng và có kết thúc thật buồn.',
          'Vì tác giả dùng rất nhiều từ láy mô phỏng âm thanh.'
        ],
        ans: 1,
        exp: 'Barem truyện đồng thoại luôn chấm đủ hai vế song song: đặc tính vốn có của loài vật/đồ vật + phẩm chất, tâm lí con người kèm dẫn chứng ngắn.'
      }
    },

    /* ===================== CHIÊU 2 ===================== */
    {
      id: 'b01-a2',
      badge: 'Chiêu 2 · Cảm thụ 9–10đ (Phiếu 01–02)',
      title: 'Soi diễn biến tâm lí nhân vật & viết đoạn cảm nhận 6–8 câu chuẩn barem',
      signal: 'Đề yêu cầu <em>nêu thông điệp / bài học rút ra</em>, <em>đặt mình vào tình huống ứng xử</em>, hoặc <em>viết đoạn văn 5–8 câu nêu cảm nhận về một nhân vật đồng thoại</em>.',
      method:
        '<strong>Bước 1 (Đọc 4 góc nhân vật SGK tr. 34):</strong> Soi nhanh 4 điểm tựa: <em>Ngoại hình · Hành động & suy nghĩ · Lời nói · Mối quan hệ với bạn</em>.<br/>' +
        '<strong>Bước 2 (Công thức đoạn cảm nhận 3 phần trong 1 đoạn):</strong> Câu mở đoạn (giới thiệu tác phẩm + nhân vật + ấn tượng chung) → 4–5 câu thân đoạn (chỉ ra 2 nét tính cách + trích dẫn chi tiết đắt + nghệ thuật nhân hóa/từ láy) → Câu kết đoạn (bài học em rút ra cho mình).<br/>' +
        '<strong>Bước 3 (Tình huống ứng xử):</strong> Luôn trả lời đủ 2 vế: <em>Em sẽ nói/làm gì cụ thể?</em> + <em>Vì sao làm vậy?</em>.',
      trap: 'Lỗi mất điểm nhiều nhất ở đoạn cảm nhận là <strong>chỉ tóm tắt lại cốt truyện</strong> mà không gọi tên phẩm chất nhân vật, hoặc viết <strong>tách thành 2–3 đoạn</strong> sai yêu cầu hình thức "một đoạn văn"!',
      example: {
        problem: 'Đọc đoạn truyện mới: "Cả buổi sáng, Sóc Nâu chê Nhím Con chậm chạp không biết leo cành cao. Đến chiều gió lạnh tràn về, chính Nhím Con âm thầm gom lá khô lót ấm gốc cây cho Sóc ngủ. Sóc Nâu đỏ bừng tai, khẽ lí nhí xin lỗi bạn." — Lập khung đoạn văn 6 câu nêu cảm nhận về nhân vật Nhím Con.',
        hint: 'Nhớ công thức Mở đoạn → 2 nét tính cách kèm dẫn chứng chi tiết "gom lá khô" → Nghệ thuật nhân hóa → Kết đoạn bài học.',
        steps: [
          '<strong>Câu 1 (Mở đoạn):</strong> Trong câu chuyện nhỏ về tình bạn khu rừng, nhân vật Nhím Con để lại trong em ấn tượng sâu sắc bởi tấm lòng bao dung và âm thầm sẻ chia.',
          '<strong>Câu 2–4 (Thân đoạn — Phẩm chất + Dẫn chứng):</strong> Dù bị Sóc Nâu chê bai là chậm chạp, Nhím Con không hề giận dỗi hay đáp trả cay nghiệt. Khi gió lạnh tràn về, Nhím lặng lẽ gom từng nắm lá khô lót ấm gốc cây cho bạn nghỉ ngơi. Hành động nhỏ bé nhưng giàu tình thương ấy đã cảm hóa Sóc Nâu, giúp bạn nhận ra lỗi sai của mình.',
          '<strong>Câu 5–6 (Nghệ thuật & Kết đoạn):</strong> Qua nghệ thuật nhân hóa tinh tế, tác giả gửi gắm bài học quý giá: hãy biết tôn trọng sự khác biệt và lấy sự tử tế để sưởi ấm tình bạn.'
        ]
      },
      practice: {
        q: 'Yêu cầu nào về hình thức BẮT BUỘC phải giữ đúng khi đề yêu cầu "Viết một đoạn văn (khoảng 6–8 câu) nêu cảm nhận về nhân vật"?',
        opts: [
          'Chia rõ 3 đoạn rời: Mở bài, Thân bài, Kết bài.',
          'Viết liền mạch trong 1 đoạn duy nhất (lùi đầu dòng 1 lần, kết thúc bằng dấu chấm), đủ số câu quy định.',
          'Gạch đầu dòng liệt kê từng tính cách của nhân vật cho dễ nhìn.',
          'Chỉ cần kể lại câu chuyện thật đầy đủ, không cần nhận xét.'
        ],
        ans: 1,
        exp: 'Đoạn văn chỉ được lùi đầu dòng 1 lần duy nhất, tuyệt đối không xuống dòng tách đoạn hay gạch đầu dòng!'
      }
    },

    /* ===================== CHIÊU 3 ===================== */
    {
      id: 'b01-a3',
      badge: 'Chiêu 3 · Tiếng Việt 9–10đ (Phiếu 03)',
      title: 'Phá bẫy Từ ghép / Từ láy khó ("láy giả") & Mở rộng yếu tố "-hóa"',
      signal: 'Đề yêu cầu phân loại từ đơn / từ ghép / từ láy trong đoạn văn trích, giải thích nghĩa từ láy trong thơ, hoặc phân biệt các từ có yếu tố <em>-hóa</em>.',
      method:
        '<strong>Bước 1 (Phép thử 2 tiếng phá bẫy "láy giả"):</strong> Tách đôi từ phức 2 tiếng. Nếu <strong>CẢ HAI tiếng đều mang nghĩa gốc rõ ràng</strong> (và thường ghép song song/đẳng lập như <em>tươi + tốt, đi + đứng, chùa + chiền, mặt + mũi, râu + ria</em>) ⇒ chắc chắn là <strong>Từ ghép</strong>, dù trùng phụ âm đầu!<br/>' +
        '<strong>Bước 2 (Nhận diện Từ láy chuẩn):</strong> Chỉ 1 tiếng có nghĩa gốc (<em>xanh xao, nhí nhảnh</em>) hoặc cả 2 tiếng đều không có nghĩa độc lập (<em>bâng khuâng, lêu nghêu, rì rào</em>) nhưng hòa phối âm đầu/vần.<br/>' +
        '<strong>Bước 3 (Phép thử yếu tố "-hóa"):</strong> Thay "-hóa" bằng cụm "làm cho trở thành …" — nếu câu vẫn xuôi nghĩa (<em>cảm hóa, đô thị hóa, điện khí hóa</em>) thì đúng nhóm SGK; nếu "-hóa" chỉ vật phẩm/biến đổi khác (<em>hàng hóa, văn hóa</em>) thì loại ngay.',
      trap: 'Các từ bẫy kinh điển lớp 6 hay mất điểm nhất: <strong>tươi tốt, đi đứng, mặt mũi, đất đai, bạn bè, học hành, chùa chiền</strong> — nhìn qua tưởng láy âm đầu nhưng 100% là <strong>Từ ghép</strong>!',
      example: {
        problem: 'Xếp 8 từ sau vào đúng 2 cột Từ ghép và Từ láy: <em>tươi tốt, lấp lánh, chùa chiền, rì rào, đi đứng, thoăn thoắt, mặt mũi, số hóa</em>.',
        hint: 'Kiểm tra từng cặp tiếng: từ nào cả 2 tiếng đều có nghĩa (hoặc 1 yếu tố gốc Hán Việt nghĩa rõ như "số + hóa") thì cho vào Từ ghép.',
        steps: [
          '<strong>Bước 1 (Loại bẫy láy giả vào cột Từ ghép):</strong> <em>tươi tốt</em> (tươi + tốt), <em>chùa chiền</em> (chùa + chiền cổ nghĩa là đền chùa), <em>đi đứng</em> (đi + đứng), <em>mặt mũi</em> (mặt + mũi), <em>số hóa</em> (số + hóa: làm thành dạng số) ⇒ 5 từ này là <strong>Từ ghép</strong>.',
          '<strong>Bước 2 (Chốt cột Từ láy):</strong> <em>lấp lánh</em> (láy âm đầu "l", gợi ánh sáng), <em>rì rào</em> (láy âm đầu "r", mô phỏng tiếng gió), <em>thoăn thoắt</em> (láy âm đầu "th", gợi động tác nhanh nhẹn) ⇒ 3 từ này là <strong>Từ láy</strong>.',
          '<strong>Bước 3 (Kiểm tra lại):</strong> Tổng 5 + 3 = 8 từ, không sót từ nào và tránh trọn vẹn 4 bẫy láy giả!'
        ]
      },
      practice: {
        q: 'Cặp từ nào sau đây chứa ĐÚNG 1 từ ghép (bẫy láy giả) và 1 từ láy?',
        opts: [
          'tươi tốt — đi đứng',
          'lấp lánh — rì rào',
          'chùa chiền — thoăn thoắt',
          'bóng mỡ — ưa nhìn'
        ],
        ans: 2,
        exp: '"Chùa chiền" là từ ghép đẳng lập (bẫy láy giả), còn "thoăn thoắt" là từ láy âm đầu gợi bước đi nhanh nhẹn!'
      }
    },

    /* ===================== CHIÊU 4 ===================== */
    {
      id: 'b01-a4',
      badge: 'Chiêu 4 · Viết văn 9–10đ (Phiếu 04)',
      title: 'Nâng tầm bài văn Kể lại một trải nghiệm đạt 9–10đ (Ngôi 1 + Cao trào + Trưởng thành)',
      signal: 'Đề tập làm văn 4–5 điểm: <em>Viết bài văn kể lại một trải nghiệm đáng nhớ của em</em> (một lần mắc lỗi, một việc tốt, một lần vượt qua nỗi sợ hoặc kỉ niệm tình bạn).',
      method:
        '<strong>Bước 1 (Kỹ thuật "Phóng đại khoảnh khắc vàng"):</strong> Thay vì kể dàn trải cả ngày, hãy chọn <strong>1 nút thắt cao trào</strong> và miêu tả chậm lại bằng 3 giác quan (mắt thấy – tai nghe – tim đập / cảm giác).<br/>' +
        '<strong>Bước 2 (Cài 1 câu đối thoại + 1 hình ảnh so sánh / 2 từ láy):</strong> Câu đối thoại trực tiếp giúp nhân vật sống động; từ láy và so sánh giúp bài văn vượt khỏi mức kể trơn để chạm điểm 9–10.<br/>' +
        '<strong>Bước 3 (Kết bài 2 tầng):</strong> Không chỉ dừng ở "em rất vui/rất buồn", hãy chốt bằng <strong>sự thay đổi trong hành động của em hôm nay</strong> nhờ trải nghiệm đó.',
      trap: 'Nhiều bài kể trải nghiệm chỉ đạt 6–7 điểm vì <strong>kết thúc đột ngột</strong> ("Thế là hết chuyện"), thiếu hẳn mạch cảm xúc giằng co bên trong nhân vật "em/tôi" ở đoạn cao trào!',
      example: {
        problem: 'Nâng cấp ý tưởng nháp: "Hôm đó trời mưa, em làm ướt vở mượn của bạn Nam. Em lo lắm nhưng vẫn mang sang xin lỗi và chép lại cho bạn. Em thấy vui." thành khung bài văn đạt 9–10 điểm.',
        hint: 'Chèn mốc thời gian sống động, phóng đại cảm xúc lúc thấy trang vở nhòe mực, thêm 1 lời thoại và 1 câu kết mở ra bài học.',
        steps: [
          '<strong>Mở bài (Ấn tượng ngay câu đầu):</strong> "Trên giá sách góc học tập của tôi có một chiếc bìa bọc ni-lông nhỏ — vật luôn nhắc tôi nhớ về cơn mưa rào đầu hạ năm ngoái cùng bài học quý giá về trách nhiệm với bạn bè."',
          '<strong>Thân bài (Phóng đại cao trào + Từ láy + So sánh):</strong> Kể lúc mượn vở ghi chép của Nam, mải trú mưa mà quên kéo khóa cặp. Khi mở ra, những dòng chữ ngay ngắn nhòe đi <em>loang lổ như bức tranh màu nước vỡ nét</em>; tim tôi đập <em>thình thịch</em>, vừa ân hận vừa xấu hổ.',
          '<strong>Thân bài (Hành động sửa sai + Đối thoại):</strong> Thay vì nói dối, tôi sấy khô từng trang, thức đến tối chép lại cẩn thận rồi gõ cửa nhà bạn: <em>"Nam ơi, tớ xin lỗi vì đã bất cẩn làm ướt vở cậu…"</em>. Nam vỗ vai tôi mỉm cười cảm động.',
          '<strong>Kết bài (2 tầng cảm xúc & trưởng thành):</strong> Trải nghiệm ấy dạy tôi rằng sai lầm nào cũng có thể sửa chữa nếu ta đủ dũng cảm nhận lỗi và trân trọng niềm tin của bạn.'
        ]
      },
      practice: {
        q: 'Chi tiết nào giúp đoạn cao trào của bài văn kể trải nghiệm bứt phá từ mức 7 điểm lên 9–10 điểm?',
        opts: [
          'Kể thật kĩ giờ ăn sáng và quãng đường đi học trước khi sự việc xảy ra.',
          'Miêu tả chậm lại khoảnh khắc nút thắt kèm cảm xúc nội tâm, 1 lời đối thoại tự nhiên và hình ảnh so sánh/từ láy gợi tả.',
          'Đổi ngôi kể từ "em" sang "cậu ấy" ở đoạn cuối để tạo bất ngờ.',
          'Chép lại nguyên văn 5 câu thành ngữ vào cuối bài.'
        ],
        ans: 1,
        exp: 'Phóng đại khoảnh khắc cao trào bằng cảm xúc thật, lời đối thoại sống động và chi tiết gợi hình giúp bài văn có chiều sâu và chạm điểm tối đa.'
      }
    }
  ];
})();

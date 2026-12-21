/**
 * assets/data/adv/b03-adv.js — Kho Chuyên đề Nâng cao 9–10đ Bài 3 (Chưng cất phương pháp Phiếu 09–12 NSHM)
 * 100% ngữ liệu minh họa tự biên soạn chuẩn sư phạm lớp 6A03 (không sao chép văn bản/đề gốc nội bộ).
 */
(function () {
  'use strict';

  window.CHAPTER_ADV_DATA = window.CHAPTER_ADV_DATA || {};

  window.CHAPTER_ADV_DATA.b03 = [
    {
      id: 'b03-a1',
      badge: 'Chiêu 1 · Đọc hiểu Truyện ngắn (Phiếu 09–10)',
      title: 'Đọc hiểu Truyện ngắn theo trục 4 nét miêu tả nhân vật (Ngoại hình – Hành động – Ngôn ngữ – Nội tâm)',
      signal: 'Đề cho một trích đoạn truyện ngắn ngoài SGK và hỏi: "Chỉ ra đặc điểm tiêu biểu của nhân vật", "Vì sao nhân vật thay đổi suy nghĩ?" hoặc "Chi tiết nào cho thấy tấm lòng của nhân vật?".',
      method: 'Áp dụng công thức <strong>3 bước Quét – Nối – Chốt</strong>: ① Quét nhanh 4 nét (<em>Ngoại hình – Hành động – Lời nói – Nội tâm</em>) trong văn bản; ② Nối chi tiết cụ thể với <strong>một tính từ phẩm chất</strong> (nhân hậu, hi sinh, ân hận, vị tha...); ③ Chốt bằng 1 câu đánh giá vai trò nhân vật với chủ đề yêu thương.',
      trap: 'Chép lại nguyên cả đoạn truyện dài làm câu trả lời mà quên <strong>gọi tên phẩm chất</strong> (như hi sinh thầm lặng, giàu lòng trắc ẩn) — mất ngay 0,5–1,0 điểm barem.',
      example: {
        problem: 'Đọc tình huống: "Cơn mưa rào bất chợt trút xuống. Bác bảo vệ già vội cởi chiếc áo mưa duy nhất khoác lên chồng vở mới của mấy em nhỏ, còn mình đứng nép dưới hiên hẹp, mái tóc bạc ướt nhẹp mà miệng vẫn cười hiền: Các cháu chạy mau kẻo cảm lạnh!" Hãy phân tích 1 đặc điểm nổi bật của bác bảo vệ.',
        hint: 'Nhặt đúng 1 chi tiết hành động + 1 chi tiết ngoại hình/lời nói → quy về đúng 1 từ khóa phẩm chất.',
        steps: [
          '<strong>Bước 1 (Gọi tên đặc điểm):</strong> Đặc điểm nổi bật nhất của bác bảo vệ là <strong>tấm lòng nhân hậu, giàu đức hi sinh và hết mực yêu thương trẻ nhỏ</strong>.',
          '<strong>Bước 2 (Dẫn chứng theo trục 4 nét):</strong> <em>Hành động</em>: vội cởi chiếc áo mưa duy nhất che cho chồng vở của học sinh; <em>Ngoại hình</em>: tóc bạc ướt nhẹp vẫn cười hiền; <em>Ngôn ngữ</em>: lời giục ân cần "Các cháu chạy mau kẻo cảm lạnh!".',
          '<strong>Bước 3 (Chốt ý nghĩa):</strong> Qua các chi tiết giản dị ấy, nhân vật hiện lên ấm áp, gieo vào lòng người đọc niềm biết ơn trước những sự chở che thầm lặng.'
        ]
      },
      practice: {
        q: 'Đọc câu văn: "Nhìn chiếc đồng hồ cũ bạn vô tình làm rơi vỡ mặt kính, Nam khựng lại một giây rồi vội nói khẽ: Không sao đâu, tớ vẫn xem giờ được mà, cậu đừng buồn nhé!" Chi tiết nào giúp nhận ra sự thay đổi và tấm lòng bao dung của Nam rõ nhất?',
        opts: [
          'Chỉ riêng chi tiết chiếc đồng hồ bị vỡ mặt kính',
          'Hành động "khựng lại một giây" kết hợp lời nói an ủi dịu dàng "Không sao đâu... cậu đừng buồn nhé!"',
          'Cách đặt dấu chấm than ở cuối câu văn',
          'Ngôi kể thứ ba của người kể chuyện'
        ],
        ans: 1,
        exp: 'Một giây "khựng lại" cho thấy Nam cũng tiếc đồ vật, nhưng lời nói dịu dàng ngay sau đó chứng tỏ bạn đặt tình bạn lên trên vật chất — biểu hiện đẹp của lòng bao dung.'
      }
    },
    {
      id: 'b03-a2',
      badge: 'Chiêu 2 · Cảm thụ & Thông điệp (Phiếu 09–10)',
      title: 'Giải mã nghệ thuật tương phản (Mộng tưởng ↔ Hiện thực, Nóng ↔ Lạnh) & Thông điệp nhân ái',
      signal: 'Đề hỏi: "Chỉ ra ý nghĩa của một hình ảnh biểu tượng / cặp chi tiết đối lập" hoặc "Từ câu chuyện, em rút ra bài học / thông điệp gì cho bản thân?".',
      method: 'Dùng khung <strong>2 tầng Nghĩa thực → Nghĩa biểu tượng</strong> và <strong>Thông điệp 3 vế</strong>: ① Chỉ rõ hai mặt đối lập (lạnh bên ngoài ↔ ấm trong lòng; nhỏ bé ↔ cao cả); ② Giải thích sự đối lập làm bật lên giá trị tình thương thế nào; ③ Rút thông điệp gắn với <strong>hành động cụ thể của tuổi 11</strong> (không nói chung chung).',
      trap: 'Viết bài học sáo rỗng kiểu "Em rút ra bài học phải biết yêu thương mọi người" mà không gắn với tình huống cụ thể của truyện và hành động thực tế của bản thân.',
      example: {
        problem: 'Trong một truyện ngắn, giữa buổi tối mất điện tối om và giá rét, một cậu bé chia nửa cây nến cuối cùng sang cho phòng bác hàng xóm lớn tuổi. Em hãy giải mã nghệ thuật tương phản và rút ra thông điệp của chi tiết này.',
        hint: 'Đặt "tối om – giá rét" cạnh "nửa cây nến nhỏ" → chốt sức mạnh của sự sẻ chia.',
        steps: [
          '<strong>Bước 1 (Chỉ ra cặp tương phản):</strong> Tác giả đặt sự <em>tối om, giá rét của không gian</em> đối lập với <em>ánh sáng nhỏ bé nhưng ấm áp của nửa cây nến sẻ chia</em>.',
          '<strong>Bước 2 (Ý nghĩa biểu tượng):</strong> Nửa cây nến không chỉ xua tan bóng tối mà còn là biểu tượng cho <strong>ngọn lửa tình người</strong> — khi chia đôi, ánh sáng không hề vơi đi mà nhân đôi sự ấm áp cho cả hai căn phòng.',
          '<strong>Bước 3 (Thông điệp gắn hành động):</strong> Câu chuyện nhắc em biết quan tâm từ những việc nhỏ quanh mình như hỏi thăm ông bà, sẻ chia đồ dùng học tập khi bạn gặp khó khăn.'
        ]
      },
      practice: {
        q: 'Đề bài yêu cầu rút ra bài học sâu sắc nhất sau khi đọc câu chuyện một nhóm bạn từng trêu chọc bạn mới nhưng đã cùng nhau gom vở chép bài giúp bạn khi bạn bị ốm. Cách trả lời nào đạt điểm tối đa 9–10đ?',
        opts: [
          'Câu chuyện rất hay và cảm động, em rất thích đọc truyện về tình bạn.',
          'Em rút ra bài học cần chăm chỉ chép bài đầy đủ mỗi ngày.',
          'Câu chuyện dạy em không nên đánh giá hay xa lánh người khác qua vẻ bề ngoài; khi biết đồng cảm và sẻ chia đúng lúc, ta có thể hóa giải hiểu lầm và xây nên tình bạn bền chặt.',
          'Tác giả đã dùng ngôi kể thứ nhất để kể lại câu chuyện rất sinh động.'
        ],
        ans: 2,
        exp: 'Đáp án C bám sát diễn biến chuyển hóa của truyện (từ trêu chọc → đồng cảm sẻ chia) và nêu rõ cách nghĩ lẫn cách ứng xử.'
      }
    },
    {
      id: 'b03-a3',
      badge: 'Chiêu 3 · Tiếng Việt Nâng cao (Phiếu 11)',
      title: 'Lắp ráp & Mở rộng thành phần chính câu bằng Cụm danh từ, Cụm động từ, Cụm tính từ đúng cấu tạo 3 phần',
      signal: 'Đề yêu cầu: "Phân tích cấu tạo ngữ pháp câu", "Tìm và lập mô hình 3 phần của cụm danh từ / động từ / tính từ", "Điền cụm từ mở rộng vào chỗ trống" hoặc "Viết đoạn 150 chữ có gạch chân và chú thích cụm từ".',
      method: 'Thực hiện đúng <strong>3 chốt kiểm tra</strong>: ① Tách ranh giới <strong>Chủ ngữ / Vị ngữ</strong> (đừng gộp Trạng ngữ đầu câu vào Chủ ngữ!); ② Khóa đúng <strong>Từ trung tâm</strong> để gọi tên chính xác CDT / CĐT / CTT; ③ Khi viết đoạn văn có yêu cầu ngữ pháp, bắt buộc <strong>gạch chân rõ cụm từ</strong> và <strong>ghi dòng chú thích dưới đoạn</strong>.',
      trap: 'Gộp cả Trạng ngữ chỉ thời gian/nơi chốn ở đầu câu (như "Một buổi sáng mùa đông, ...") vào Chủ ngữ, hoặc quên ghi dòng chú thích cụm từ sau khi viết đoạn văn.',
      example: {
        problem: 'Cho câu văn: "Sáng sớm nay, những bông cúc vàng tươi trong vườn / đã khẽ nở rộ đón nắng mới." Hãy xác định Trạng ngữ, Chủ ngữ, Vị ngữ và phân tích mô hình 3 phần của Chủ ngữ.',
        hint: 'Cắt phần đứng trước dấu phẩy làm Trạng ngữ; phần còn lại tách Chủ ngữ (CDT) và Vị ngữ (CĐT).',
        steps: [
          '<strong>Bước 1 (Tách thành phần câu):</strong> <em>Trạng ngữ</em>: Sáng sớm nay (chỉ thời gian) | <em>Chủ ngữ</em>: những bông cúc vàng tươi trong vườn | <em>Vị ngữ</em>: đã khẽ nở rộ đón nắng mới.',
          '<strong>Bước 2 (Phân tích Chủ ngữ — Cụm danh từ):</strong> Phụ trước: <em>những</em> (số lượng) + Trung tâm: <em>bông cúc</em> (danh từ) + Phụ sau: <em>vàng tươi trong vườn</em> (đặc điểm màu sắc, vị trí).',
          '<strong>Bước 3 (Kiểm tra Vị ngữ — Cụm động từ):</strong> Phụ trước: <em>đã khẽ</em> (thời gian, cách thức) + Trung tâm: <em>nở rộ</em> (động từ) + Phụ sau: <em>đón nắng mới</em> (mục đích).'
        ]
      },
      practice: {
        q: 'Xét câu: "Trên hành lang vắng, tiếng cười giòn tan của mấy bạn nhỏ / vẫn vang vọng mãi." Đâu là cách xác định ĐÚNG cấu tạo Chủ ngữ và loại cụm từ của Chủ ngữ?',
        opts: [
          'Chủ ngữ: "Trên hành lang vắng, tiếng cười giòn tan" — Cụm tính từ',
          'Chủ ngữ: "tiếng cười giòn tan của mấy bạn nhỏ" — Cụm danh từ (TT: tiếng cười)',
          'Chủ ngữ: "vẫn vang vọng mãi" — Cụm động từ',
          'Chủ ngữ: "mấy bạn nhỏ" — Cụm động từ'
        ],
        ans: 1,
        exp: '"Trên hành lang vắng" là Trạng ngữ chỉ nơi chốn (cách bằng dấu phẩy). Chủ ngữ là CDT "tiếng cười giòn tan của mấy bạn nhỏ" với danh từ trung tâm "tiếng cười".'
      }
    },
    {
      id: 'b03-a4',
      badge: 'Chiêu 4 · Viết 9–10đ (Phiếu 12)',
      title: 'Nâng tầm bài văn Kể trải nghiệm yêu thương–chia sẻ 9–10đ (chèn chi tiết nội tâm & đối thoại sống động)',
      signal: 'Đề yêu cầu viết bài văn kể lại một trải nghiệm đáng nhớ (như một lần sẻ chia hoặc một lần mắc lỗi khiến em ân hận và trưởng thành) hoặc viết đoạn 150 chữ nêu cảm nhận nhân vật có kèm yêu cầu Tiếng Việt.',
      method: 'Áp dụng công thức <strong>3 gia vị 9–10 điểm</strong> cho đoạn cao trào: ① <strong>1 chi tiết miêu tả cảm giác thật</strong> (mặt nóng bừng, cổ họng nghẹn lại, bàn tay lạnh run); ② <strong>1–2 lượt đối thoại ngắn</strong> đúng dấu gạch ngang/ngoặc kép; ③ <strong>1 câu độc thoại nội tâm</strong> bộc lộ sự giằng co rồi thức tỉnh, khép bằng bài học trưởng thành thuyết phục.',
      trap: 'Kể tóm tắt sự việc như biên bản ("Em làm hỏng đồ của bạn. Em xin lỗi bạn. Bạn tha thứ cho em.") — đúng bố cục nhưng thiếu hẳn cảm xúc và miêu tả nên khó vượt điểm 7,5.',
      example: {
        problem: 'Nâng cấp câu kể khô khan: "Hôm ấy trời mưa to, tôi cho bạn Hà đi chung ô về nhà rồi tôi thấy rất vui." thành một đoạn cao trào giàu cảm xúc (3–4 câu) có đối thoại và cụm từ mở rộng.',
        hint: 'Thêm âm thanh/cảm giác cơn mưa, 1 câu nói ngắn của nhân vật và cảm giác ấm áp bên trong lòng.',
        steps: [
          '<strong>Bước 1 (Dựng bối cảnh bằng cụm từ mở rộng):</strong> "Những hạt mưa chiều nặng trĩu cứ xối xả tạt nghiêng trước cổng trường khi tôi thấy Hà đứng co ro bên gốc phượng."',
          '<strong>Bước 2 (Chèn hành động + lời thoại tự nhiên):</strong> "Tôi vội chạy lại, nghiêng hẳn tán ô xanh rộng về phía bạn rồi cười: — Đi chung với tớ nhé, hai đứa đi sát vào là chẳng ướt đâu!"',
          '<strong>Bước 3 (Khắc họa nội tâm &amp; chốt cảm xúc):</strong> "Dù một bên vai áo tôi dần thấm lạnh, nhưng nhìn nụ cười nhẹ nhõm của Hà, trong lòng tôi bỗng dâng lên một hơi ấm ngọt ngào khó tả."'
        ]
      },
      practice: {
        q: 'Đoạn văn nào dưới đây áp dụng đúng công thức 9–10đ (có chi tiết miêu tả, lời thoại, nội tâm và rút bài học) khi kể trải nghiệm mắc lỗi?',
        opts: [
          'Em đã lỡ làm rách trang vở của bạn. Sau đó em xin lỗi bạn và bạn đồng ý tha lỗi. Em rất vui vì điều đó.',
          'Nhìn nét mực nhòe trên trang vở mới tinh của Khôi, hai tai tôi nóng rực. Tôi hít sâu, lí nhí: "Tớ xin lỗi, tớ bất cẩn quá!" Khôi chỉ cười hiền bảo không sao, nhưng khoảnh khắc ấy nhắc tôi mãi phải giữ gìn đồ của người khác như của chính mình.',
          'Bạn Khôi là một học sinh rất ngoan và học giỏi của lớp 6A03. Bạn luôn giữ vở sạch chữ đẹp nên được thầy cô khen.',
          'Ngày hôm qua trời nắng đẹp, tôi đi học sớm, ăn sáng xong rồi vào lớp ngồi học bốn tiết.'
        ],
        ans: 1,
        exp: 'Đáp án B hội tụ đủ 4 yếu tố: miêu tả (nét mực nhòe, tai nóng rực), đối thoại tự nhiên, chuyển biến nội tâm và bài học trưởng thành rõ nét.'
      }
    }
  ];
})();

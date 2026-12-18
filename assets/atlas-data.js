/**
 * assets/atlas-data.js — Cấu Hình Cây Tri Thức & Chỉ Mục Bài Học SGK (Ngữ văn 6 · Lớp 6A03)
 * Chuẩn Atlas v3.3.2 Data-Driven (kiểu sidebars.js của Meta Docusaurus):
 * Tách sạch dữ liệu riêng của môn Ngữ văn 6 khỏi động cơ dùng chung assets/atlas-nav.js.
 */
window.SUBJECT_ATLAS_CONFIG = {
  subjectTitle: 'Ngữ văn 6',
  subjectShort: 'Ngữ văn 6',
  subjectClass: 'Lớp 6A03',
  currentSlug: 'ngu-van-6',
  storagePrefix: 'van6',
  homeLabel: '🏠 Bản đồ tổng Ngữ văn 6',
  sectionLabel: '3 Mạch Cốt Lõi Ngữ văn 6',
  searchPlaceholder: 'Tìm bài, tác phẩm, tu từ...',
  searchModalPlaceholder: 'Gõ tên bài, tác phẩm (Dế Mèn, Thánh Gióng, Cô Tô...), tu từ hoặc kiểu bài...',
  searchFootHint: 'Cây Tri Thức, 10 bài SGK 2 tập & 40 phiếu NSHM',
  searchFilters: [
    { key: 'all', label: 'Tất cả' },
    { key: 'doc-hieu', label: '📖 Đọc hiểu' },
    { key: 'tieng-viet', label: '✍️ Tiếng Việt' },
    { key: 'viet-noi', label: '📝 Viết & Nói' },
    { key: 'interactive', label: '🔬 Xưởng & Quiz' }
  ],
  branchShortTitles: {
    'on-thi': '🎯 Ôn thi 10đ',
    'doc-hieu': '📖 Đọc hiểu',
    'tieng-viet': '✍️ Tiếng Việt',
    'viet-noi': '📝 Viết & Nói–Nghe'
  },
  flattenPagerFiles: ['van-tong-quan-on-thi.html'],

  /* Cây Tri Thức 4 Tầng: Cụm Trọng tâm mở sẵn + 3 Mạch cốt lõi thu gọn trên trang chủ */
  atlas: [
    {
      key: 'on-thi',
      section: 'core',
      title: 'Trung tâm Ôn thi 10 điểm',
      icon: '🎯',
      accent: 'var(--accent)',
      items: [
        {
          key: 'van6-hub',
          title: 'Tổng ôn cả năm Ngữ văn 6',
          href: 'van-tong-quan-on-thi.html#tong-quan',
          keywords: 'tong quan on thi 10 diem ca nam hoc ki 1 hoc ki 2 phan xa 60s',
          children: [
            {
              key: 'hub-tong-quan',
              title: '⚡ Cấp bậc & Phản xạ 60s',
              href: 'van-tong-quan-on-thi.html#tong-quan',
              kind: 'quiz',
              trackKey: 'van6_tongquan',
              keywords: 'cap bac danh hieu dau phan xa 60 giay combo streak khoi dong'
            },
            {
              key: 'hub-so-do',
              title: '🗺️ Sơ đồ 5 thể loại & 4 Nguyên lý',
              href: 'van-tong-quan-on-thi.html#so-do',
              kind: 'lab',
              trackKey: 'van6_sodo',
              keywords: 'so do tu duy mindmap 5 the loai 4 nguyen ly goc transfer check'
            },
            {
              key: 'hub-tieng-viet',
              title: '🔬 Xưởng soi Tu từ & Tiếng Việt',
              href: 'van-tong-quan-on-thi.html#tieng-viet',
              kind: 'lab',
              trackKey: 'van6_tv',
              keywords: 'xuong soi bien phap tu tu so sanh nhan hoa an du hoan du diep ngu the lat tieng viet'
            },
            {
              key: 'hub-dan-y',
              title: '📝 Xưởng ghép Dàn ý 6 kiểu bài',
              href: 'van-tong-quan-on-thi.html#dan-y',
              kind: 'lab',
              trackKey: 'van6_dany',
              keywords: 'xuong ghep dan y mo than ket ke trai nghiem cam xuc tho ta canh thuyet minh dong vai nghi luan'
            },
            {
              key: 'hub-bay-fc',
              title: '⚠️ 6 Bẫy thi (Che ô) & 16 Flashcard',
              href: 'van-tong-quan-on-thi.html#bay-fc',
              trackKey: 'van6_bayfc',
              keywords: '6 bay hay mat diem che o tu kiem tra 16 flashcard lat the'
            },
            {
              key: 'hub-tu-luan',
              title: '✍️ 8 Tự luận 9–10đ (Barem & Thẻ lật)',
              href: 'van-tong-quan-on-thi.html#tu-luan',
              trackKey: 'van6_tuluan',
              keywords: '8 cau tu luan doc hieu cam thu barem flashcard active recall'
            },
            {
              key: 'hub-thi-thu',
              title: '🏆 Đề thi thử 20 câu (Thang 10)',
              href: 'van-tong-quan-on-thi.html#thi-thu',
              kind: 'quiz',
              progType: 'exam-van6',
              trackKey: 'van6_thithu',
              keywords: 'de thi thu 20 cau thang 10 lam lai cau sai trac nghiem'
            }
          ]
        }
      ]
    },
    {
      key: 'doc-hieu',
      section: 'subjects',
      title: 'Đọc hiểu thể loại & tác phẩm',
      icon: '📖',
      accent: 'var(--sub-doc-hieu)',
      items: [
        {
          key: 'dh-truyen',
          title: 'Truyện (Đồng thoại · Truyền thuyết · Cổ tích)',
          href: 'van-tong-quan-on-thi.html#nhanh-truyen',
          trackKey: 'van6_truyen',
          keywords: 'truyen dong thoai de men hoang tu be truyen ngan co be ban diem gio lanh dau mua thanh giong son tinh thuy tinh thach sanh cay khe so dua'
        },
        {
          key: 'dh-tho',
          title: 'Thơ (Tự sự–Miêu tả · Lục bát)',
          href: 'van-tong-quan-on-thi.html#nhanh-tho',
          trackKey: 'van6_tho',
          keywords: 'tho tu su mieu ta chuyen co tich ve loai nguoi may va song luc bat ca dao que huong chuyen co nuoc minh'
        },
        {
          key: 'dh-ki',
          title: 'Kí & Du kí (Cô Tô · Hang Én)',
          href: 'van-tong-quan-on-thi.html#nhanh-ki',
          trackKey: 'van6_ki',
          keywords: 'ki du ki co to nguyen tuan hang en ha my cuu long giang thap khuong my'
        },
        {
          key: 'dh-nghiluan',
          title: 'Văn bản Nghị luận (Bài 8 · Bài 10)',
          href: 'van-tong-quan-on-thi.html#nhanh-nghiluan',
          trackKey: 'van6_nghiluan',
          keywords: 'van ban nghi luan xem nguoi ta kia hai loai khac biet y kien li le bang chung cuon sach toi yeu'
        },
        {
          key: 'dh-thongtin',
          title: 'Văn bản Thông tin & Đa phương thức',
          href: 'van-tong-quan-on-thi.html#nhanh-thongtin',
          trackKey: 'van6_thongtin',
          keywords: 'van ban thong tin da phuong thuc sa po de muc trai dat cai noi su song ai oi mong 9 thang 4'
        }
      ]
    },
    {
      key: 'tieng-viet',
      section: 'subjects',
      title: 'Thực hành Tiếng Việt',
      icon: '✍️',
      accent: 'var(--sub-tieng-viet)',
      items: [
        {
          key: 'tv-tutu',
          title: 'Xưởng soi 5 Biện pháp tu từ',
          href: 'van-tong-quan-on-thi.html#tv-tutu',
          kind: 'lab',
          trackKey: 'van6_tv_tutu',
          keywords: 'so sanh nhan hoa an du hoan du diep ngu tac dung goi hinh goi cam'
        },
        {
          key: 'tv-tuloai',
          title: 'Từ loại, Đa nghĩa & 50 yếu tố Hán Việt',
          href: 'van-tong-quan-on-thi.html#tv-tuloai',
          trackKey: 'van6_tv_tuloai',
          keywords: 'tu don tu phuc tu ghep tu lay tu dong am tu da nghia tu muon han viet thanh ngu'
        },
        {
          key: 'tv-cau',
          title: 'Cụm từ, Trạng ngữ & Dấu câu',
          href: 'van-tong-quan-on-thi.html#tv-cau',
          trackKey: 'van6_tv_cau',
          keywords: 'cum danh tu cum dong tu cum tinh tu mo rong thanh phan chinh trang ngu dau ngoac kep dau cham phay'
        },
        {
          key: 'tv-bay',
          title: '4 Cặp dễ nhầm & 6 Bẫy Tiếng Việt',
          href: 'van-tong-quan-on-thi.html#tv-bay',
          trackKey: 'van6_tv_bay',
          keywords: 'cap de nham phan biet an du hoan du tu ghep tu lay dong am da nghia bay thi'
        }
      ]
    },
    {
      key: 'viet-noi',
      section: 'subjects',
      title: 'Kỹ năng Viết & Nói–Nghe',
      icon: '📝',
      accent: 'var(--sub-viet-noi)',
      items: [
        {
          key: 'vn-trainghiem',
          title: 'Kể trải nghiệm & Tả cảnh sinh hoạt',
          href: 'van-tong-quan-on-thi.html#dany-trainghiem',
          kind: 'lab',
          trackKey: 'van6_viet_tn',
          keywords: 'ke lai mot trai nghiem cua em ta canh sinh hoat ngoi thu nhat'
        },
        {
          key: 'vn-camxuctho',
          title: 'Cảm xúc bài thơ & Thơ lục bát',
          href: 'van-tong-quan-on-thi.html#dany-camxuctho',
          kind: 'lab',
          trackKey: 'van6_viet_tho',
          keywords: 'doan van 150 chu ghi lai cam xuc bai tho luc bat tap lam tho'
        },
        {
          key: 'vn-dongvai',
          title: 'Thuyết minh sự kiện & Đóng vai cổ tích',
          href: 'van-tong-quan-on-thi.html#dany-dongvai',
          kind: 'lab',
          trackKey: 'van6_viet_dv',
          keywords: 'thuyet minh thuat lai su kien dong vai nhan vat ke lai truyen co tich'
        },
        {
          key: 'vn-nghiluan',
          title: 'Nghị luận đời sống & Nói–Nghe',
          href: 'van-tong-quan-on-thi.html#dany-nghiluan',
          kind: 'lab',
          trackKey: 'van6_viet_nl',
          keywords: 'trinh bay y kien hien tuong doi song bien ban cuoc hop tom tat so do noi va nghe'
        }
      ]
    }
  ],

  /* Chỉ mục sâu toàn bộ 10 bài SGK Tập 1–2, Ôn tập HK1–HK2, Phụ lục & 40 phiếu NSHM */
  lessonsIndex: [
    {
      title: 'Bài 1. Tôi và các bạn (SGK Tập 1, tr. 10–37)',
      path: '📖 Đọc hiểu · Truyện đồng thoại · Từ đơn, từ phức · Kể trải nghiệm',
      href: 'van-tong-quan-on-thi.html#nhanh-truyen',
      cat: 'doc-hieu',
      kw: 'bai 1 toi va cac ban bai hoc duong doi dau tien de men phieu luu ki to hoai hoang tu be bat nat toi la be to tu don tu phuc tu ghep tu lay ke trai nghiem phieu 01 02 03 04'
    },
    {
      title: 'Bài 2. Gõ cửa trái tim (SGK Tập 1, tr. 38–58)',
      path: '📖 Đọc hiểu · Thơ tự sự–miêu tả · Ẩn dụ, điệp ngữ · Cảm xúc thơ',
      href: 'van-tong-quan-on-thi.html#nhanh-tho',
      cat: 'doc-hieu',
      kw: 'bai 2 go cua trai tim chuyen co tich ve loai nguoi xuan quynh may va song ta go buc tranh cua em gai toi ta duy anh nhung canh buom hoang trung thong an du diep ngu phieu 05 06 07 08'
    },
    {
      title: 'Bài 3. Yêu thương và chia sẻ (SGK Tập 1, tr. 59–87)',
      path: '📖 Đọc hiểu · Truyện ngắn · Cụm danh từ, động từ, tính từ',
      href: 'van-tong-quan-on-thi.html#tv-cau',
      cat: 'tieng-viet',
      kw: 'bai 3 yeu thuong va chia se co be ban diem an dec xen gio lanh dau mua thach lam con chao mao lac ki chuyen con meo day hai au bay cum danh tu cum dong tu cum tinh tu phieu 09 10 11 12'
    },
    {
      title: 'Bài 4. Quê hương yêu dấu (SGK Tập 1, tr. 88–107)',
      path: '📖 Đọc hiểu · Thơ lục bát · Từ đồng âm, đa nghĩa, hoán dụ',
      href: 'van-tong-quan-on-thi.html#nhanh-tho',
      cat: 'doc-hieu',
      kw: 'bai 4 que huong yeu dau chum ca dao ve que huong dat nuoc chuyen co nuoc minh lam thi my da cay tre viet nam thep moi hanh trinh cua bay ong luc bat hoan du dong am da nghia phieu 13 14 15 16'
    },
    {
      title: 'Bài 5. Những nẻo đường xứ sở (SGK Tập 1, tr. 108–130)',
      path: '📖 Đọc hiểu · Kí & Du kí · Dấu ngoặc kép · Tả cảnh sinh hoạt',
      href: 'van-tong-quan-on-thi.html#nhanh-ki',
      cat: 'doc-hieu',
      kw: 'bai 5 nhung neo duong xu so co to nguyen tuan hang en ha my cuu long giang ta oi nguyen hong nghin nam thap khuong my du ki dau ngoac kep ta canh sinh hoat phieu 17 18 19 20'
    },
    {
      title: 'Ôn tập học kì I & Phụ lục thuật ngữ Tập 1 (tr. 131–135)',
      path: '🎯 Ôn thi 10đ · Tổng hợp HK1 & 24 thuật ngữ Tập 1',
      href: 'van-tong-quan-on-thi.html#thi-thu',
      cat: 'on-thi',
      kw: 'on tap hoc ki 1 hk1 phu luc thuat ngu tap 1 de thi thu'
    },
    {
      title: 'Bài 6. Chuyện kể về những người anh hùng (SGK Tập 2, tr. 4–23)',
      path: '📖 Đọc hiểu · Truyền thuyết · Dấu chấm phẩy, thành ngữ · Thuyết minh sự kiện',
      href: 'van-tong-quan-on-thi.html#nhanh-truyen',
      cat: 'doc-hieu',
      kw: 'bai 6 chuyen ke ve nhung nguoi anh hung truyen thuyet thanh giong son tinh thuy tinh ai oi mong 9 thang 4 banh chung banh giay dau cham phay thanh ngu thuyet minh su kien phieu 21 22 23 24'
    },
    {
      title: 'Bài 7. Thế giới cổ tích (SGK Tập 2, tr. 24–51)',
      path: '📖 Đọc hiểu · Truyện cổ tích · Nghĩa của từ · Đóng vai kể chuyện',
      href: 'van-tong-quan-on-thi.html#dany-dongvai',
      cat: 'viet-noi',
      kw: 'bai 7 the gioi co tich truyen co tich thach sanh cay khe vua chich choe so dua nghia cua tu thanh ngu dong vai nhan vat ke lai truyen co tich phieu 25 26 27 28'
    },
    {
      title: 'Bài 8. Khác biệt và gần gũi (SGK Tập 2, tr. 52–75)',
      path: '📖 Đọc hiểu · Văn bản nghị luận · Trạng ngữ · Trình bày ý kiến',
      href: 'van-tong-quan-on-thi.html#nhanh-nghiluan',
      cat: 'doc-hieu',
      kw: 'bai 8 khac biet va gan gui van ban nghi luan xem nguoi ta kia lac thanh hai loai khac biet bai tap lam van nhoc ni co la tieng cuoi khong muon nghe trang ngu trinh bay y kien phieu 29 30 31 32'
    },
    {
      title: 'Bài 9. Trái Đất – Ngôi nhà chung (SGK Tập 2, tr. 76–97)',
      path: '📖 Đọc hiểu · Văn bản thông tin · Từ mượn, Hán Việt · Biên bản & Sơ đồ',
      href: 'van-tong-quan-on-thi.html#nhanh-thongtin',
      cat: 'doc-hieu',
      kw: 'bai 9 trai dat ngoi nha chung van ban thong tin da phuong thuc trai dat cai noi cua su song cac loai chung song voi nhau nhu the nao sinh vat tren trai dat tu muon han viet bien ban cuoc hop tom tat so do phieu 33 34 35 36'
    },
    {
      title: 'Bài 10. Cuốn sách tôi yêu (SGK Tập 2, tr. 98–107)',
      path: '📝 Viết & Nói–Nghe · Dự án đọc sách & Nghị luận từ cuốn sách',
      href: 'van-tong-quan-on-thi.html#dany-nghiluan',
      cat: 'viet-noi',
      kw: 'bai 10 cuon sach toi yeu po xto poster ngay hoi voi sach gap go tac gia nghi luan doi song tu cuon sach da doc'
    },
    {
      title: 'Ôn tập học kì II & Phụ lục 50 yếu tố Hán Việt (tr. 108–119)',
      path: '✍️ Tiếng Việt · Phụ lục thuật ngữ & 50 yếu tố Hán Việt',
      href: 'van-tong-quan-on-thi.html#tv-tuloai',
      cat: 'tieng-viet',
      kw: 'on tap hoc ki 2 hk2 phu luc 50 yeu to han viet nhan sinh bao quoc dong cu ban'
    },
    {
      title: 'Chuyên đề 10 NSHM: Ôn tập tổng hợp cuối năm (Phiếu 37–40)',
      path: '✍️ Tự luận & Thi thử · Sợi dây thun · Những vết đinh còn mãi · Bé con của mẹ',
      href: 'van-tong-quan-on-thi.html#tu-luan',
      cat: 'doc-hieu',
      kw: 'phieu 37 38 39 40 nshm soi day thun nhung vet dinh con mai be con cua me van hoa doc long biet on cha me lang nghe'
    }
  ],

  /* Cầu nối liên môn / liên trang gọn nhẹ */
  crossLinks: {
    'van-tong-quan-on-thi.html': {
      label: '📖 Xem đủ 10 bài SGK & 40 phiếu NSHM tại Bản đồ tổng',
      href: 'index.html#sgk-tap-1'
    }
  },

  autoCollapsePages: [],

  /* Ánh xạ hash mặc định & tương thích ngược cho đường dẫn cũ */
  legacyHashMap: {
    'van-tong-quan-on-thi.html': {
      '': '#tong-quan',
      '#tab1': '#so-do',
      '#tab-1': '#so-do',
      '#tab2': '#tieng-viet',
      '#tab-2': '#tieng-viet',
      '#tab3': '#bay-fc',
      '#tab-3': '#bay-fc',
      '#tab4': '#tu-luan',
      '#tab-4': '#tu-luan',
      '#tab5': '#thi-thu',
      '#tab-5': '#thi-thu'
    }
  }
};

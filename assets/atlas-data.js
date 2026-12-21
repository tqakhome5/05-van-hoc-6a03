/**
 * assets/atlas-data.js — Cấu Hình Cây Tri Thức 3 Nhánh Sống & Chỉ Mục 1-1 Ngữ văn 6 (Lớp 6A03)
 * Chuẩn sgk-to-web v4.2 + Atlas v4.2 Data-Driven (Đồng nhất 100% Toán học 6):
 * - Nhánh Trọng tâm (section: 'core'): Bản đồ tổng + nút Chọn nhanh 40 Mục + Trung tâm Ôn thi 10 điểm (van-tong-quan-on-thi.html)
 * - Nhánh Khung Sách Cố Định (section: 'subjects'): Tập 1 (Bài 1–5) & Tập 2 (Bài 6–10), mỗi Bài 4 chặng bất biến + 40 Mục Ôn Nhanh 5 Phút (?bai=1..4#ly-thuyet)
 * - Nhánh Nâng cao 9–10đ (section: 'subjects'): 10 Chuyên đề chưng cất 40 Phiếu NSHM trỏ thẳng #nang-cao từng Bài
 */
(function () {
  function makeLessonNode(b) {
    return {
      key: b.id,
      lessonId: b.id,
      title: b.shortTitle,
      href: b.file + '#ly-thuyet',
      keywords: b.keywords,
      children: [
        {
          key: b.id + '-lt',
          trackKey: 'van6-' + b.id + '-lt',
          title: '⚡ Ôn 5p từng mục (Mục 1–4)',
          href: b.file + '#ly-thuyet',
          kind: 'guide',
          keywords: b.keywords + ' ly thuyet tri thuc ngu van nguyen ly goc on 5 phut'
        },
        {
          key: b.id + '-lab',
          trackKey: 'van6-' + b.id + '-lab',
          title: '🧪 Lab SVG: ' + b.labShort,
          href: b.file + '#lab',
          kind: 'lab',
          keywords: b.keywords + ' mo phong lab svg tuong tac ' + b.labShort
        },
        {
          key: b.id + '-tl',
          trackKey: 'van6-' + b.id + '-tl',
          title: '⚠️ Bẫy & Tự luận 9–10đ',
          href: b.file + '#tu-luan',
          kind: 'guide',
          keywords: b.keywords + ' bay de tu luan nang cao diem 9 10 nshm'
        },
        {
          key: b.id + '-quiz',
          trackKey: 'van6-' + b.id + '-quiz',
          lessonId: b.id,
          title: '⭐ Quiz 5 sao',
          href: b.file + '#quiz',
          kind: 'quiz',
          keywords: b.keywords + ' quiz 5 sao trac nghiem luyen tap'
        }
      ]
    };
  }

  var TAP1_LESSONS = [
    {
      id: 'b01', file: 'bai-01-toi-va-cac-ban.html',
      shortTitle: 'Bài 1 · Tôi và các bạn',
      labShort: 'Truyện đồng thoại & Từ ghép/láy',
      keywords: 'bai 1 toi va cac ban truyen dong thoai de men phieu luu ki to hoai hoang tu be bat nat tu don tu phuc tu ghep tu lay ke trai nghiem'
    },
    {
      id: 'b02', file: 'bai-02-go-cua-trai-tim.html',
      shortTitle: 'Bài 2 · Gõ cửa trái tim',
      labShort: 'Xưởng Ẩn dụ 2 tầng & Điệp ngữ',
      keywords: 'bai 2 go cua trai tim tho tu su mieu ta chuyen co tich ve loai nguoi xuan quynh may va song ta go buc tranh cua em gai toi an du diep ngu'
    },
    {
      id: 'b03', file: 'bai-03-yeu-thuong-va-chia-se.html',
      shortTitle: 'Bài 3 · Yêu thương và chia sẻ',
      labShort: 'Mở rộng Cụm từ (CDT/CĐT/CTT)',
      keywords: 'bai 3 yeu thuong va chia se truyen ngan co be ban diem an dec xen gio lanh dau mua thach lam con chao mao cum danh tu cum dong tu cum tinh tu'
    },
    {
      id: 'b04', file: 'bai-04-que-huong-yeu-dau.html',
      shortTitle: 'Bài 4 · Quê hương yêu dấu',
      labShort: 'Kiểm định Luật Lục bát (6–8)',
      keywords: 'bai 4 que huong yeu dau tho luc bat ca dao que huong chuyen co nuoc minh cay tre viet nam tu dong am tu da nghia hoan du thanh ngu'
    },
    {
      id: 'b05', file: 'bai-05-nhung-neo-duong-xu-so.html',
      shortTitle: 'Bài 5 · Những nẻo đường xứ sở',
      labShort: 'Bản đồ Du kí & Dấu ngoặc kép',
      keywords: 'bai 5 nhung neo duong xu so ki du ki co to nguyen tuan hang en ha my cuu long giang dau ngoac kep so sanh ta canh sinh hoat'
    }
  ];

  var TAP2_LESSONS = [
    {
      id: 'b06', file: 'bai-06-chuyen-ke-ve-nhung-nguoi-anh-hung.html',
      shortTitle: 'Bài 6 · Những người anh hùng',
      labShort: 'Trục 3 chặng Truyền thuyết & Dấu ;',
      keywords: 'bai 6 chuyen ke ve nhung nguoi anh hung truyen thuyet thanh giong son tinh thuy tinh ai oi mong 9 thang 4 banh chung banh giay dau cham phay thuyet minh su kien'
    },
    {
      id: 'b07', file: 'bai-07-the-gioi-co-tich.html',
      shortTitle: 'Bài 7 · Thế giới cổ tích',
      labShort: 'Cán cân Nhân–Quả & Đóng vai Ngôi 1',
      keywords: 'bai 7 the gioi co tich truyen co tich thach sanh cay khe vua chich choe so dua nghia cua tu thanh ngu dong vai ke lai truyen co tich'
    },
    {
      id: 'b08', file: 'bai-08-khac-biet-va-gan-gui.html',
      shortTitle: 'Bài 8 · Khác biệt và gần gũi',
      labShort: 'Tháp Nghị luận 3 tầng & Trạng ngữ',
      keywords: 'bai 8 khac biet va gan gui van ban nghi luan xem nguoi ta kia hai loai khac biet bai tap lam van trang ngu lua chon tu ngu trinh bay y kien'
    },
    {
      id: 'b09', file: 'bai-09-trai-dat-ngoi-nha-chung.html',
      shortTitle: 'Bài 9 · Trái Đất – ngôi nhà chung',
      labShort: 'Văn bản Đa phương thức & Nhân–Quả',
      keywords: 'bai 9 trai dat ngoi nha chung van ban thong tin da phuong thuc sa po de muc tu muon han viet bien ban cuoc hop tom tat so do'
    },
    {
      id: 'b10', file: 'bai-10-cuon-sach-toi-yeu.html',
      shortTitle: 'Bài 10 · Cuốn sách tôi yêu',
      labShort: 'Pô-xtơ Sách & Tổng ôn 5 Thể loại',
      keywords: 'bai 10 cuon sach toi yeu po xto poster ngay hoi voi sach gap go tac gia nghi luan tu cuon sach on tap tong hop 50 yeu to han viet'
    }
  ];

  var legacyMap = {
    'van-tong-quan-on-thi.html': {
      '': '#tong-quan',
      '#tab1': '#so-do', '#tab-1': '#so-do',
      '#tab2': '#tieng-viet', '#tab-2': '#tieng-viet',
      '#tab3': '#bay-fc', '#tab-3': '#bay-fc',
      '#tab4': '#tu-luan', '#tab-4': '#tu-luan',
      '#tab5': '#thi-thu', '#tab-5': '#thi-thu'
    }
  };
  TAP1_LESSONS.concat(TAP2_LESSONS).forEach(function (b) {
    legacyMap[b.file] = { '': '#ly-thuyet' };
  });

  window.SUBJECT_ATLAS_CONFIG = {
    subjectTitle: 'Ngữ văn 6',
    subjectShort: 'Ngữ văn 6',
    subjectClass: 'Lớp 6A03',
    currentSlug: 'ngu-van-6',
    storagePrefix: 'van6',
    pickerUnitLabel: 'Mục',
    homeLabel: '🏠 Bản đồ tổng Ngữ văn 6',
    sectionLabel: 'Chương trình Ngữ văn 6 (10 Bài)',
    searchPlaceholder: 'Tìm bài, tác phẩm, tu từ...',
    searchModalPlaceholder: 'Gõ tên bài, tác phẩm (Dế Mèn, Thánh Gióng, Cô Tô...), tu từ hoặc kiểu bài...',
    searchFootHint: '10 Bài SGK · 40 Mục Ôn 5 Phút · 10 Lab SVG · 40 Chiêu Nâng cao NSHM',
    searchFilters: [
      { key: 'all', label: 'Tất cả' },
      { key: 'tap-1', label: '📘 Tập 1 (Bài 1–5)' },
      { key: 'tap-2', label: '📗 Tập 2 (Bài 6–10)' },
      { key: 'nang-cao', label: '🚀 Nâng cao 9–10đ' },
      { key: 'on-thi', label: '🏆 Ôn thi 10đ' },
      { key: 'interactive', label: '🧪 Lab & Quiz' }
    ],
    branchShortTitles: {
      'on-thi': '🏆 Ôn thi 10 điểm',
      'tap-1': '📘 Tập 1',
      'tap-2': '📗 Tập 2',
      'nang-cao': '🚀 Nâng cao 9–10đ'
    },
    flattenPagerFiles: ['van-tong-quan-on-thi.html'],

    /* Cây Tri Thức 3 Nhánh Sống v4.2 đồng nhất Toán học 6 */
    atlas: [
      {
        key: 'on-thi',
        section: 'core',
        title: 'Trung tâm Ôn thi 10 điểm',
        icon: '🏆',
        accent: 'var(--accent)',
        items: [
          {
            key: 'hub-tong-quan',
            trackKey: 'van6_tongquan',
            title: '⚡ Cấp bậc & Phản xạ 60s',
            href: 'van-tong-quan-on-thi.html#tong-quan',
            kind: 'quiz',
            keywords: 'cap bac danh hieu dau phan xa 60 giay combo streak khoi dong'
          },
          {
            key: 'hub-so-do',
            trackKey: 'van6_sodo',
            title: '🗺️ Sơ đồ 5 thể loại & 4 Nguyên lý',
            href: 'van-tong-quan-on-thi.html#so-do',
            kind: 'lab',
            keywords: 'so do tu duy mindmap 5 the loai 4 nguyen ly goc transfer check'
          },
          {
            key: 'hub-tieng-viet',
            trackKey: 'van6_tv',
            title: '🔬 Xưởng soi Tu từ & Tiếng Việt',
            href: 'van-tong-quan-on-thi.html#tieng-viet',
            kind: 'lab',
            keywords: 'xuong soi bien phap tu tu so sanh nhan hoa an du hoan du diep ngu the lat tieng viet'
          },
          {
            key: 'hub-dan-y',
            trackKey: 'van6_dany',
            title: '📝 Xưởng ghép Dàn ý 6 kiểu bài',
            href: 'van-tong-quan-on-thi.html#dan-y',
            kind: 'lab',
            keywords: 'xuong ghep dan y mo than ket ke trai nghiem cam xuc tho ta canh thuyet minh dong vai nghi luan'
          },
          {
            key: 'hub-bay-fc',
            trackKey: 'van6_bayfc',
            title: '⚠️ 6 Bẫy thi (Che ô) & 16 Flashcard',
            href: 'van-tong-quan-on-thi.html#bay-fc',
            kind: 'guide',
            keywords: '6 bay hay mat diem che o tu kiem tra 16 flashcard lat the'
          },
          {
            key: 'hub-tu-luan',
            trackKey: 'van6_tuluan',
            title: '✍️ 8 Tự luận 9–10đ (Barem & Thẻ lật)',
            href: 'van-tong-quan-on-thi.html#tu-luan',
            kind: 'guide',
            keywords: '8 cau tu luan doc hieu cam thu barem flashcard active recall'
          },
          {
            key: 'hub-thi-thu',
            trackKey: 'van6_thithu',
            progType: 'exam-van6',
            title: '📝 Đề thi thử 20 câu (Thang 10)',
            href: 'van-tong-quan-on-thi.html#thi-thu',
            kind: 'quiz',
            keywords: 'de thi thu 20 cau thang 10 lam lai cau sai trac nghiem'
          }
        ]
      },
      {
        key: 'tap-1',
        section: 'subjects',
        title: 'Tập 1 (Bài 1–5)',
        icon: '📘',
        accent: 'var(--van-indigo)',
        items: TAP1_LESSONS.map(makeLessonNode)
      },
      {
        key: 'tap-2',
        section: 'subjects',
        title: 'Tập 2 (Bài 6–10)',
        icon: '📗',
        accent: 'var(--van-jade)',
        items: TAP2_LESSONS.map(makeLessonNode)
      },
      {
        key: 'nang-cao',
        section: 'subjects',
        title: 'Nâng cao 9–10đ (10 CĐ)',
        icon: '🚀',
        accent: 'var(--van-ochre)',
        items: TAP1_LESSONS.concat(TAP2_LESSONS).map(function (b) {
          return {
            key: b.id + '-adv',
            trackKey: 'van6-' + b.id + '-adv',
            title: b.shortTitle,
            href: b.file + '#nang-cao',
            kind: 'guide',
            keywords: b.keywords + ' nang cao diem 9 10 chuyen de nshm phuong phap barem'
          };
        })
      }
    ],

    /* Chỉ mục sâu 1-1 đủ 40 Mục Ôn Nhanh 5 Phút (trỏ thẳng ?bai=1..4#ly-thuyet) + 10 Chuyên đề Nâng cao NSHM */
    lessonsIndex: [
      /* ===== TẬP 1: BÀI 1–5 (20 Mục Ôn nhanh 5 phút) ===== */
      { title: '1.1 Tri thức & Bài học đường đời đầu tiên', cat: 'tap-1', path: 'Tập 1 · Bài 1: Tôi và các bạn · Ôn nhanh 5p (tr. 10–19)', href: 'bai-01-toi-va-cac-ban.html?bai=1#ly-thuyet', kw: 'bai 1 truyen dong thoai de men phieu luu ki to hoai de choat cot truyen ngoi ke' },
      { title: '1.2 Hoàng tử bé, Bắt nạt & Những người bạn', cat: 'tap-1', path: 'Tập 1 · Bài 1: Tôi và các bạn · Ôn nhanh 5p (tr. 21–27, 34–37)', href: 'bai-01-toi-va-cac-ban.html?bai=2#ly-thuyet', kw: 'bai 1 neu cau muon co mot nguoi ban hoang tu be con cao cam hoa bat nat toi la be to' },
      { title: '1.3 Tiếng Việt: Từ đơn, Từ phức (ghép/láy) & So sánh', cat: 'tap-1', path: 'Tập 1 · Bài 1: Tôi và các bạn · Ôn nhanh 5p (tr. 20, 26)', href: 'bai-01-toi-va-cac-ban.html?bai=3#ly-thuyet', kw: 'bai 1 tu don tu phuc tu ghep tu lay yeu to hoa nghia cua tu so sanh' },
      { title: '1.4 Viết & Nói: Kể lại một trải nghiệm của em', cat: 'tap-1', path: 'Tập 1 · Bài 1: Tôi và các bạn · Ôn nhanh 5p (tr. 28–33)', href: 'bai-01-toi-va-cac-ban.html?bai=4#ly-thuyet', kw: 'bai 1 viet bai van ke lai mot trai nghiem cua em ngoi thu nhat noi va nghe' },

      { title: '2.1 Tri thức thơ & Chuyện cổ tích về loài người', cat: 'tap-1', path: 'Tập 1 · Bài 2: Gõ cửa trái tim · Ôn nhanh 5p (tr. 38–43)', href: 'bai-02-go-cua-trai-tim.html?bai=1#ly-thuyet', kw: 'bai 2 tho tu su mieu ta chuyen co tich ve loai nguoi xuan quynh tre con tinh thuong' },
      { title: '2.2 Mây và sóng, Bức tranh em gái tôi & Cánh buồm', cat: 'tap-1', path: 'Tập 1 · Bài 2: Gõ cửa trái tim · Ôn nhanh 5p (tr. 44–51, 57–58)', href: 'bai-02-go-cua-trai-tim.html?bai=2#ly-thuyet', kw: 'bai 2 may va song ta go buc tranh cua em gai toi ta duy anh kieu phuong nhung canh buom' },
      { title: '2.3 Tiếng Việt: Ẩn dụ, Điệp ngữ & Sắc thái nghĩa từ', cat: 'tap-1', path: 'Tập 1 · Bài 2: Gõ cửa trái tim · Ôn nhanh 5p (tr. 43, 47)', href: 'bai-02-go-cua-trai-tim.html?bai=3#ly-thuyet', kw: 'bai 2 an du diep ngu tu nho tu len sac thai nghia tu bien phap tu tu' },
      { title: '2.4 Viết đoạn cảm xúc thơ & Nói ý kiến gia đình', cat: 'tap-1', path: 'Tập 1 · Bài 2: Gõ cửa trái tim · Ôn nhanh 5p (tr. 52–56)', href: 'bai-02-go-cua-trai-tim.html?bai=4#ly-thuyet', kw: 'bai 2 viet doan van ghi lai cam xuc bai tho tu su mieu ta y kien doi song gia dinh' },

      { title: '3.1 Miêu tả nhân vật & Cô bé bán diêm', cat: 'tap-1', path: 'Tập 1 · Bài 3: Yêu thương và chia sẻ · Ôn nhanh 5p (tr. 59–65)', href: 'bai-03-yeu-thuong-va-chia-se.html?bai=1#ly-thuyet', kw: 'bai 3 mieu ta nhan vat ngoai hinh hanh dong ngon ngu noi tam co be ban diem an dec xen' },
      { title: '3.2 Gió lạnh đầu mùa, Con chào mào & Lắc-ki', cat: 'tap-1', path: 'Tập 1 · Bài 3: Yêu thương và chia sẻ · Ôn nhanh 5p (tr. 67–76, 83–87)', href: 'bai-03-yeu-thuong-va-chia-se.html?bai=2#ly-thuyet', kw: 'bai 3 gio lanh dau mua thach lam son lan hien ao bong con chao mao lac ki hai au' },
      { title: '3.3 Tiếng Việt: Mở rộng bằng Cụm DT, Cụm ĐT, Cụm TT', cat: 'tap-1', path: 'Tập 1 · Bài 3: Yêu thương và chia sẻ · Ôn nhanh 5p (tr. 66, 74)', href: 'bai-03-yeu-thuong-va-chia-se.html?bai=3#ly-thuyet', kw: 'bai 3 cum danh tu cum dong tu cum tinh tu mo rong thanh phan chinh cau' },
      { title: '3.4 Viết & Nói: Kể trải nghiệm giàu yêu thương', cat: 'tap-1', path: 'Tập 1 · Bài 3: Yêu thương và chia sẻ · Ôn nhanh 5p (tr. 77–83)', href: 'bai-03-yeu-thuong-va-chia-se.html?bai=4#ly-thuyet', kw: 'bai 3 viet bai van ke lai trai nghiem yeu thuong chia se noi tam' },

      { title: '4.1 Luật thơ Lục bát & Chùm ca dao quê hương', cat: 'tap-1', path: 'Tập 1 · Bài 4: Quê hương yêu dấu · Ôn nhanh 5p (tr. 88–91)', href: 'bai-04-que-huong-yeu-dau.html?bai=1#ly-thuyet', kw: 'bai 4 tho luc bat luc bat bien the van lung bang trac chum ca dao ve que huong dat nuoc' },
      { title: '4.2 Chuyện cổ nước mình, Cây tre VN & Bầy ong', cat: 'tap-1', path: 'Tập 1 · Bài 4: Quê hương yêu dấu · Ôn nhanh 5p (tr. 93–98, 106–107)', href: 'bai-04-que-huong-yeu-dau.html?bai=2#ly-thuyet', kw: 'bai 4 chuyen co nuoc minh lam thi my da cay tre viet nam thep moi hanh trinh cua bay ong' },
      { title: '4.3 Tiếng Việt: Từ đồng âm, Từ đa nghĩa & Hoán dụ', cat: 'tap-1', path: 'Tập 1 · Bài 4: Quê hương yêu dấu · Ôn nhanh 5p (tr. 92, 99)', href: 'bai-04-que-huong-yeu-dau.html?bai=3#ly-thuyet', kw: 'bai 4 tu dong am tu da nghia hoan du ao cham thanh ngu' },
      { title: '4.4 Tập làm thơ Lục bát & Đoạn cảm xúc thơ lục bát', cat: 'tap-1', path: 'Tập 1 · Bài 4: Quê hương yêu dấu · Ôn nhanh 5p (tr. 100–105)', href: 'bai-04-que-huong-yeu-dau.html?bai=4#ly-thuyet', kw: 'bai 4 tap lam tho luc bat viet doan van cam xuc tho luc bat tinh cam que huong' },

      { title: '5.1 Tri thức Kí–Du kí & Cô Tô (Nguyễn Tuân)', cat: 'tap-1', path: 'Tập 1 · Bài 5: Những nẻo đường xứ sở · Ôn nhanh 5p (tr. 108–112)', href: 'bai-05-nhung-neo-duong-xu-so.html?bai=1#ly-thuyet', kw: 'bai 5 ki du ki su thuc cai toi co to nguyen tuan mat troi moc' },
      { title: '5.2 Hang Én, Cửu Long Giang & Tháp Khương Mỹ', cat: 'tap-1', path: 'Tập 1 · Bài 5: Những nẻo đường xứ sở · Ôn nhanh 5p (tr. 114–121, 128–130)', href: 'bai-05-nhung-neo-duong-xu-so.html?bai=2#ly-thuyet', kw: 'bai 5 hang en ha my cuu long giang ta oi nguyen hong nghin nam thap khuong my' },
      { title: '5.3 Tiếng Việt: So sánh nghệ thuật & Dấu ngoặc kép', cat: 'tap-1', path: 'Tập 1 · Bài 5: Những nẻo đường xứ sở · Ôn nhanh 5p (tr. 113, 118)', href: 'bai-05-nhung-neo-duong-xu-so.html?bai=3#ly-thuyet', kw: 'bai 5 so sanh tao hinh dau ngoac kep nghia dac biet trich dan truc tiep' },
      { title: '5.4 Viết Tả cảnh sinh hoạt & Chia sẻ nơi từng đến', cat: 'tap-1', path: 'Tập 1 · Bài 5: Những nẻo đường xứ sở · Ôn nhanh 5p (tr. 122–127)', href: 'bai-05-nhung-neo-duong-xu-so.html?bai=4#ly-thuyet', kw: 'bai 5 viet bai van ta canh sinh hoat chia se trai nghiem vung dat' },

      /* ===== TẬP 2: BÀI 6–10 (20 Mục Ôn nhanh 5 phút) ===== */
      { title: '6.1 Tri thức Truyền thuyết & Thánh Gióng', cat: 'tap-2', path: 'Tập 2 · Bài 6: Những người anh hùng · Ôn nhanh 5p (tr. 4–8)', href: 'bai-06-chuyen-ke-ve-nhung-nguoi-anh-hung.html?bai=1#ly-thuyet', kw: 'bai 6 truyen thuyet loi lich su chi tiet ki ao thanh giong roi sat giac an' },
      { title: '6.2 Sơn Tinh Thuỷ Tinh, Hội Gióng & Bánh chưng', cat: 'tap-2', path: 'Tập 2 · Bài 6: Những người anh hùng · Ôn nhanh 5p (tr. 10–15, 22–23)', href: 'bai-06-chuyen-ke-ve-nhung-nguoi-anh-hung.html?bai=2#ly-thuyet', kw: 'bai 6 son tinh thuy tinh ai oi mong 9 thang 4 hoi giong banh chung banh giay lang lieu' },
      { title: '6.3 Tiếng Việt: Yếu tố -giả, Ghép/Láy & Dấu chấm phẩy', cat: 'tap-2', path: 'Tập 2 · Bài 6: Những người anh hùng · Ôn nhanh 5p (tr. 9, 13)', href: 'bai-06-chuyen-ke-ve-nhung-nguoi-anh-hung.html?bai=3#ly-thuyet', kw: 'bai 6 yeu to han viet gia su gia tu ghep tu lay thanh ngu dau cham phay' },
      { title: '6.4 Viết Thuyết minh sự kiện & Kể truyền thuyết', cat: 'tap-2', path: 'Tập 2 · Bài 6: Những người anh hùng · Ôn nhanh 5p (tr. 16–21)', href: 'bai-06-chuyen-ke-ve-nhung-nguoi-anh-hung.html?bai=4#ly-thuyet', kw: 'bai 6 thuyet minh thuat lai mot su kien sinh hoat van hoa ke lai truyen thuyet' },

      { title: '7.1 Tri thức Truyện cổ tích & Thạch Sanh', cat: 'tap-2', path: 'Tập 2 · Bài 7: Thế giới cổ tích · Ôn nhanh 5p (tr. 24–29)', href: 'bai-07-the-gioi-co-tich.html?bai=1#ly-thuyet', kw: 'bai 7 truyen co tich thach sanh ly thong dan than nieu com nhan qua chinh dien phan dien' },
      { title: '7.2 Cây khế, Vua chích choè & Sọ Dừa', cat: 'tap-2', path: 'Tập 2 · Bài 7: Thế giới cổ tích · Ôn nhanh 5p (tr. 32–40, 48–51)', href: 'bai-07-the-gioi-co-tich.html?bai=2#ly-thuyet', kw: 'bai 7 cay khe chim phuong hoang tui ba gang vua chich choe so dua' },
      { title: '7.3 Tiếng Việt: Suy đoán nghĩa từ, Thành ngữ & Tu từ', cat: 'tap-2', path: 'Tập 2 · Bài 7: Thế giới cổ tích · Ôn nhanh 5p (tr. 30–31, 35)', href: 'bai-07-the-gioi-co-tich.html?bai=3#ly-thuyet', kw: 'bai 7 suy doan nghia tu gia tai gia tien thanh ngu tu goi ta' },
      { title: '7.4 Viết & Nói: Đóng vai nhân vật kể truyện cổ tích', cat: 'tap-2', path: 'Tập 2 · Bài 7: Thế giới cổ tích · Ôn nhanh 5p (tr. 41–47)', href: 'bai-07-the-gioi-co-tich.html?bai=4#ly-thuyet', kw: 'bai 7 dong vai nhan vat ke lai mot truyen co tich ngoi thu nhat' },

      { title: '8.1 Tri thức Nghị luận & Xem người ta kìa!', cat: 'tap-2', path: 'Tập 2 · Bài 8: Khác biệt và gần gũi · Ôn nhanh 5p (tr. 52–55)', href: 'bai-08-khac-biet-va-gan-gui.html?bai=1#ly-thuyet', kw: 'bai 8 van ban nghi luan y kien li le bang chung xem nguoi ta kia lac thanh' },
      { title: '8.2 Hai loại khác biệt, Bài tập làm văn & Tiếng cười', cat: 'tap-2', path: 'Tập 2 · Bài 8: Khác biệt và gần gũi · Ôn nhanh 5p (tr. 58–65, 72–75)', href: 'bai-08-khac-biet-va-gan-gui.html?bai=2#ly-thuyet', kw: 'bai 8 hai loai khac biet co nghia vo nghia bai tap lam van nhoc ni co la tieng cuoi khong muon nghe' },
      { title: '8.3 Tiếng Việt: Trạng ngữ, Chọn từ & Cấu trúc câu', cat: 'tap-2', path: 'Tập 2 · Bài 8: Khác biệt và gần gũi · Ôn nhanh 5p (tr. 56–57, 61–62)', href: 'bai-08-khac-biet-va-gan-gui.html?bai=3#ly-thuyet', kw: 'bai 8 trang ngu lien ket cau lua chon tu ngu noi guong cau truc cau' },
      { title: '8.4 Viết & Nói: Trình bày ý kiến hiện tượng đời sống', cat: 'tap-2', path: 'Tập 2 · Bài 8: Khác biệt và gần gũi · Ôn nhanh 5p (tr. 66–71)', href: 'bai-08-khac-biet-va-gan-gui.html?bai=4#ly-thuyet', kw: 'bai 8 viet bai van trinh bay y kien ve mot hien tuong van de doi song' },

      { title: '9.1 Tri thức VBTT & Trái Đất – cái nôi của sự sống', cat: 'tap-2', path: 'Tập 2 · Bài 9: Trái Đất – ngôi nhà chung · Ôn nhanh 5p (tr. 76–80)', href: 'bai-09-trai-dat-ngoi-nha-chung.html?bai=1#ly-thuyet', kw: 'bai 9 van ban thong tin da phuong thuc sa po de muc trai dat cai noi cua su song' },
      { title: '9.2 Các loài chung sống, Trái Đất & Sinh vật hình thành', cat: 'tap-2', path: 'Tập 2 · Bài 9: Trái Đất – ngôi nhà chung · Ôn nhanh 5p (tr. 82–87, 95–97)', href: 'bai-09-trai-dat-ngoi-nha-chung.html?bai=2#ly-thuyet', kw: 'bai 9 cac loai chung song voi nhau nhu the nao trai dat gam da top sinh vat hinh thanh' },
      { title: '9.3 Tiếng Việt: Văn bản, Đoạn văn & Từ mượn', cat: 'tap-2', path: 'Tập 2 · Bài 9: Trái Đất – ngôi nhà chung · Ôn nhanh 5p (tr. 81, 86)', href: 'bai-09-trai-dat-ngoi-nha-chung.html?bai=3#ly-thuyet', kw: 'bai 9 van ban doan van tu muon tu thuan viet han viet an au' },
      { title: '9.4 Viết Biên bản, Tóm tắt sơ đồ & Thảo luận môi trường', cat: 'tap-2', path: 'Tập 2 · Bài 9: Trái Đất – ngôi nhà chung · Ôn nhanh 5p (tr. 88–94)', href: 'bai-09-trai-dat-ngoi-nha-chung.html?bai=4#ly-thuyet', kw: 'bai 9 viet bien ban cuoc hop tom tat bang so do thao luan o nhiem moi truong' },

      { title: '10.1 Thách thức 1: Sách hay & Cuốn sách yêu thích', cat: 'tap-2', path: 'Tập 2 · Bài 10: Cuốn sách tôi yêu · Ôn nhanh 5p (tr. 98–100)', href: 'bai-10-cuon-sach-toi-yeu.html?bai=1#ly-thuyet', kw: 'bai 10 cuon sach toi yeu sach hay cung doc chon sach gioi thieu sach' },
      { title: '10.2 Gặp gỡ tác giả & Phiêu lưu cùng trang sách', cat: 'tap-2', path: 'Tập 2 · Bài 10: Cuốn sách tôi yêu · Ôn nhanh 5p (tr. 100–102)', href: 'bai-10-cuon-sach-toi-yeu.html?bai=2#ly-thuyet', kw: 'bai 10 gap go tac gia phieu luu cung trang sach nhat ki doc sach' },
      { title: '10.3 Thách thức 2: Sáng tạo nghệ thuật & Nghị luận sách', cat: 'tap-2', path: 'Tập 2 · Bài 10: Cuốn sách tôi yêu · Ôn nhanh 5p (tr. 103–105)', href: 'bai-10-cuon-sach-toi-yeu.html?bai=3#ly-thuyet', kw: 'bai 10 sang tao san pham nghe thuat po xto viet bai van nghi luan tu cuon sach' },
      { title: '10.4 Về đích: Ngày hội sách & Tổng ôn 5 thể loại', cat: 'tap-2', path: 'Tập 2 · Bài 10: Cuốn sách tôi yêu · Ôn nhanh 5p (tr. 106–108)', href: 'bai-10-cuon-sach-toi-yeu.html?bai=4#ly-thuyet', kw: 'bai 10 ngay hoi voi sach tong on 5 the loai 50 yeu to han viet on tap hoc ki 2' },

      /* ===== 10 CHUYÊN ĐỀ NÂNG CAO 9–10Đ (Chưng cất 40 Phiếu NSHM) ===== */
      { title: 'CĐ1. Truyện đồng thoại, Từ ghép/láy khó & Kể trải nghiệm 9–10đ', cat: 'nang-cao', path: '🚀 Nâng cao 9–10đ · Bài 1 (Phiếu 01–04 NSHM)', href: 'bai-01-toi-va-cac-ban.html#nang-cao', kw: 'nang cao phieu 01 02 03 04 truyen dong thoai tu lay gia ke trai nghiem nshm' },
      { title: 'CĐ2. Thơ tự sự–miêu tả, Soi Ẩn dụ 3 bước & Đoạn cảm xúc 9–10đ', cat: 'nang-cao', path: '🚀 Nâng cao 9–10đ · Bài 2 (Phiếu 05–08 NSHM)', href: 'bai-02-go-cua-trai-tim.html#nang-cao', kw: 'nang cao phieu 05 06 07 08 tho an du diep ngu doan van cam xuc tho nshm' },
      { title: 'CĐ3. Truyện ngắn tương phản, Cụm từ 3 phần & Kể nội tâm 9–10đ', cat: 'nang-cao', path: '🚀 Nâng cao 9–10đ · Bài 3 (Phiếu 09–12 NSHM)', href: 'bai-03-yeu-thuong-va-chia-se.html#nang-cao', kw: 'nang cao phieu 09 10 11 12 truyen ngan cum danh dong tinh tu noi tam nshm' },
      { title: 'CĐ4. Lục bát biến thể, Đồng âm–Đa nghĩa–Hoán dụ & Làm thơ 9–10đ', cat: 'nang-cao', path: '🚀 Nâng cao 9–10đ · Bài 4 (Phiếu 13–16 NSHM)', href: 'bai-04-que-huong-yeu-dau.html#nang-cao', kw: 'nang cao phieu 13 14 15 16 luc bat dong am da nghia hoan du nshm' },
      { title: 'CĐ5. Kí–Du kí, 4 công dụng Dấu ngoặc kép & Tả cảnh sinh hoạt 9–10đ', cat: 'nang-cao', path: '🚀 Nâng cao 9–10đ · Bài 5 (Phiếu 17–20 NSHM)', href: 'bai-05-nhung-neo-duong-xu-so.html#nang-cao', kw: 'nang cao phieu 17 18 19 20 du ki dau ngoac kep ta canh sinh hoat nshm' },
      { title: 'CĐ6. Lõi lịch sử Truyền thuyết, Dấu chấm phẩy & Thuyết minh 9–10đ', cat: 'nang-cao', path: '🚀 Nâng cao 9–10đ · Bài 6 (Phiếu 21–24 NSHM)', href: 'bai-06-chuyen-ke-ve-nhung-nguoi-anh-hung.html#nang-cao', kw: 'nang cao phieu 21 22 23 24 truyen thuyet dau cham phay thuyet minh su kien nshm' },
      { title: 'CĐ7. So sánh Cổ tích–Truyền thuyết, Suy đoán từ & Đóng vai 9–10đ', cat: 'nang-cao', path: '🚀 Nâng cao 9–10đ · Bài 7 (Phiếu 25–28 NSHM)', href: 'bai-07-the-gioi-co-tich.html#nang-cao', kw: 'nang cao phieu 25 26 27 28 co tich dong vai ke chuyen thanh ngu nshm' },
      { title: 'CĐ8. Sơ đồ Nghị luận 3 tầng, Trạng ngữ & Trình bày ý kiến 9–10đ', cat: 'nang-cao', path: '🚀 Nâng cao 9–10đ · Bài 8 (Phiếu 29–32 NSHM)', href: 'bai-08-khac-biet-va-gan-gui.html#nang-cao', kw: 'nang cao phieu 29 30 31 32 nghi luan trang ngu lua chon tu ngu nshm' },
      { title: 'CĐ9. Văn bản Đa phương thức, Từ mượn & Biên bản–Sơ đồ 9–10đ', cat: 'nang-cao', path: '🚀 Nâng cao 9–10đ · Bài 9 (Phiếu 33–36 NSHM)', href: 'bai-09-trai-dat-ngoi-nha-chung.html#nang-cao', kw: 'nang cao phieu 33 34 35 36 van ban thong tin tu muon bien ban so do nshm' },
      { title: 'CĐ10. Chiến thuật Đề Tổng hợp cuối năm & Nghị luận từ sách 9–10đ', cat: 'nang-cao', path: '🚀 Nâng cao 9–10đ · Bài 10 (Phiếu 37–40 NSHM)', href: 'bai-10-cuon-sach-toi-yeu.html#nang-cao', kw: 'nang cao phieu 37 38 39 40 on tap tong hop cuoi nam nghi luan sach nshm' }
    ],

    crossLinks: {
      'van-tong-quan-on-thi.html': { href: 'index.html', label: 'Về Bản đồ 10 Bài Ngữ văn 6 (50 ⭐)' },
      'bai-01-toi-va-cac-ban.html': { href: 'van-tong-quan-on-thi.html#thi-thu', label: 'Vào Trung tâm Ôn thi 10 điểm' },
      'bai-02-go-cua-trai-tim.html': { href: 'van-tong-quan-on-thi.html#thi-thu', label: 'Vào Trung tâm Ôn thi 10 điểm' },
      'bai-03-yeu-thuong-va-chia-se.html': { href: 'van-tong-quan-on-thi.html#thi-thu', label: 'Vào Trung tâm Ôn thi 10 điểm' },
      'bai-04-que-huong-yeu-dau.html': { href: 'van-tong-quan-on-thi.html#thi-thu', label: 'Vào Trung tâm Ôn thi 10 điểm' },
      'bai-05-nhung-neo-duong-xu-so.html': { href: 'van-tong-quan-on-thi.html#thi-thu', label: 'Vào Trung tâm Ôn thi 10 điểm' },
      'bai-06-chuyen-ke-ve-nhung-nguoi-anh-hung.html': { href: 'van-tong-quan-on-thi.html#thi-thu', label: 'Vào Trung tâm Ôn thi 10 điểm' },
      'bai-07-the-gioi-co-tich.html': { href: 'van-tong-quan-on-thi.html#thi-thu', label: 'Vào Trung tâm Ôn thi 10 điểm' },
      'bai-08-khac-biet-va-gan-gui.html': { href: 'van-tong-quan-on-thi.html#thi-thu', label: 'Vào Trung tâm Ôn thi 10 điểm' },
      'bai-09-trai-dat-ngoi-nha-chung.html': { href: 'van-tong-quan-on-thi.html#thi-thu', label: 'Vào Trung tâm Ôn thi 10 điểm' },
      'bai-10-cuon-sach-toi-yeu.html': { href: 'van-tong-quan-on-thi.html#thi-thu', label: 'Vào Trung tâm Ôn thi 10 điểm' }
    },

    autoCollapsePages: [],
    legacyHashMap: legacyMap
  };
})();

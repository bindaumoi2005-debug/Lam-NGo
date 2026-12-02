export interface Hotspot3D {
  id: string;
  label: string;
  xPercent: number;
  yPercent: number;
  depthZ: number;
  description: string;
}

export interface PlaceItem {
  id: string;
  name: string;
  shortName: string;
  region: string;
  category: string;
  highlightSight: string;
  mustTryDish: string;
  mustTryDishId: string;
  image?: string;
  illustrationId?: 'tam-giang';
  shortDesc: string;
  historyCulture: string;
  architectureHighlight: string;
  openingHours: string;
  ticketPrice: string;
  bestTime: string;
  travelTips: string[];
  hotspots3D: Hotspot3D[];
}

export interface LocalEatery {
  name: string;
  address: string;
  hours: string;
  note: string;
}

export interface DishItem {
  id: string;
  name: string;
  origin: string;
  category: string;
  priceRange: string;
  image?: string;
  illustrationId?: 'com-hen' | 'che-hue' | 'nem-lui';
  shortDesc: string;
  flavorDescription: string;
  simpleRecipe: string[];
  howToEnjoy: string;
  travelTips: string[];
  localSpots: LocalEatery[];
  hotspots3D: Hotspot3D[];
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  topic: string;
}

export const HERO_IMAGE = '/src/assets/images/hue_hero_citadel_1796195196698.jpg';

export const PLACES: PlaceItem[] = [
  {
    id: 'dai-noi',
    name: 'Đại Nội Huế (Hoàng Thành)',
    shortName: 'Đại Nội',
    region: 'Trung tâm Thành phố',
    category: 'Di sản Thế giới UNESCO',
    highlightSight: 'Ngọ Môn, Điện Thái Hòa, Thế Tổ Miếu & Duyệt Thị Đường',
    mustTryDish: 'Bánh bèo · Nậm · Lọc cung đình',
    mustTryDishId: 'banh-hue',
    image: '/src/assets/images/hue_hero_citadel_1796195196698.jpg',
    shortDesc:
      'Quần thể kiến trúc cung đình uy nghiêm của 13 vị vua triều Nguyễn, nằm soi bóng bên dòng sông Hương thơ mộng.',
    historyCulture:
      'Được vua Gia Long khởi công xây dựng từ năm 1804 và hoàn thiện dưới thời vua Minh Mạng, Hoàng Thành Huế là trung tâm hành chính và nghi lễ tối cao của triều đại phong kiến cuối cùng tại Việt Nam. Toàn bộ quy hoạch tuân theo triết lý phong thủy Á Đông với núi Ngự Bình làm tiền án, sông Hương làm minh đường và hệ thống hào nước bao bọc bốn bề.',
    architectureHighlight:
      'Cửa Ngọ Môn năm lối đi nổi bật với Lầu Ngũ Phụng mái ngói lưu ly vàng xanh, cùng hệ thống gỗ lim chạm khắc rồng mây tinh xảo tại Điện Thái Hòa.',
    openingHours: '07:00 – 17:30 hằng ngày',
    ticketPrice: '200.000đ (Người lớn) · 40.000đ (Học sinh)',
    bestTime: '07:00 – 09:30 sáng hoặc 15:30 – 17:00 chiều',
    travelTips: [
      'Mang theo thẻ học sinh/sinh viên để được hưởng mức giá vé ưu đãi dành cho học sinh.',
      'Chuẩn bị mũ rộng vành, nước uống và giày thể thao êm vì khuôn viên rộng hơn 520 ha.',
      'Nếu muốn nghe Nhã nhạc Cung đình Huế, hãy ghé nhà hát Duyệt Thị Đường vào khung 10:00 hoặc 15:00.'
    ],
    hotspots3D: [
      {
        id: 'ngo-mon',
        label: 'Lầu Ngũ Phụng (Ngọ Môn)',
        xPercent: 50,
        yPercent: 34,
        depthZ: 45,
        description: 'Cổng chính phía Nam của Hoàng Thành, nơi nhà vua từng ngự xem duyệt binh và truyền chỉ.'
      },
      {
        id: 'ho-thai-dich',
        label: 'Hồ Ngoại Kim Thủy',
        xPercent: 28,
        yPercent: 72,
        depthZ: 28,
        description: 'Hồ sen bao quanh tường thành, tạo khí hậu mát lành và phản chiếu bóng mái ngói hoàng cung.'
      },
      {
        id: 'ky-dai',
        label: 'Kỳ Đài Cố Đô',
        xPercent: 55,
        yPercent: 20,
        depthZ: 52,
        description: 'Cột cờ trung tâm cao 37 mét, biểu tượng lịch sử sừng sững ngay trước trục Ngọ Môn.'
      }
    ]
  },
  {
    id: 'thien-mu',
    name: 'Chùa Thiên Mụ',
    shortName: 'Thiên Mụ',
    region: 'Đồi Hà Khê · Hương Long',
    category: 'Tâm linh & Danh thắng',
    highlightSight: 'Tháp Phước Duyên 7 tầng, Đại Hồng Chung & Vườn thông cổ',
    mustTryDish: 'Chè Huế thập cẩm & Bánh lọc',
    mustTryDishId: 'che-hue',
    image: '/src/assets/images/hue_thien_mu_pagoda_1796195197274.jpg',
    shortDesc:
      'Ngôi cổ tự hơn 400 năm tuổi soi mình trên đồi Hà Khê, gắn liền với tiếng chuông ngân vang qua bao thế hệ.',
    historyCulture:
      'Chùa Thiên Mụ được chúa Tiên Nguyễn Hoàng cho dựng năm 1601 sau truyền thuyết về bà lão áo đỏ tiên tri nơi mảnh đất tụ linh bên bờ Bắc sông Hương. Năm 1844, vua Thiệu Trị cho xây Tháp Phước Duyên cao 21 mét gồm 7 tầng hình bát giác để cầu phúc cho đất nước, biến nơi đây thành biểu tượng tinh thần bất diệt của xứ Huế.',
    architectureHighlight:
      'Tháp Phước Duyên bằng gạch mộc vồ cổ kính hướng thẳng ra bến thuyền sông Hương, cùng quả chuông đồng Đại Hồng Chung nặng hơn 2 tấn đúc năm 1710.',
    openingHours: '06:00 – 18:00 hằng ngày',
    ticketPrice: 'Miễn phí tham quan',
    bestTime: '16:30 – 17:45 khi nắng chiều nhuộm vàng dòng Hương',
    travelTips: [
      'Đi mặc trang phục lịch sự, kín đáo vì đây là không gian thờ tự trang nghiêm.',
      'Bạn có thể kết hợp đi thuyền rồng từ bến Tòa Khâm ngược dòng sông Hương lên bến chùa Thiên Mụ.',
      'Ngay dưới chân đồi có nhiều quán tàu hũ nóng và bánh lọc lá chuối thơm ngon, giá rất học sinh.'
    ],
    hotspots3D: [
      {
        id: 'thap-phuoc-duyen',
        label: 'Tháp Phước Duyên 7 tầng',
        xPercent: 29,
        yPercent: 30,
        depthZ: 50,
        description: 'Ngọn tháp bát giác cao 21m, mỗi tầng thờ một vị Phật, là dáng hình quen thuộc của Cố đô.'
      },
      {
        id: 'song-huong',
        label: 'Bến sông Hương',
        xPercent: 68,
        yPercent: 68,
        depthZ: 34,
        description: 'Khúc sông uốn lượn êm đềm nơi thuyền rồng cập bến đón du khách chiêm bái.'
      },
      {
        id: 'tam-quan',
        label: 'Cổng Tam Quan & Rừng thông',
        xPercent: 46,
        yPercent: 52,
        depthZ: 30,
        description: 'Lối bậc thang đá cổ dẫn lên khoảng sân yên tĩnh rợp bóng thông già.'
      }
    ]
  },
  {
    id: 'lang-khai-dinh',
    name: 'Lăng Khải Định (Ứng Lăng)',
    shortName: 'Lăng Khải Định',
    region: 'Núi Châu Chữ · Thủy Bằng',
    category: 'Kiến trúc Lăng tẩm',
    highlightSight: 'Cung Thiên Định, Tranh ghép sành sứ & 127 bậc thang Rồng',
    mustTryDish: 'Bún bò Huế nóng hổi',
    mustTryDishId: 'bun-bo-hue',
    image: '/src/assets/images/hue_khai_dinh_tomb_1796195198064.jpg',
    shortDesc:
      'Kiệt tác giao thoa độc đáo giữa kiến trúc cung đình Việt Nam và phong cách Phục Hưng châu Âu giữa núi rừng.',
    historyCulture:
      'Khởi công năm 1920 và hoàn thành vào năm 1931, Ứng Lăng là nơi an nghỉ của vua Khải Định — vị vua thứ 12 của triều Nguyễn. Khác với các khu lăng rộng rãi nằm giữa rừng thông, Lăng Khải Định vươn cao theo triền núi Châu Chữ, sử dụng vật liệu hiện đại thời bấy giờ như xi măng, sắt thép kết hợp cùng nghệ thuật khảm sành sứ, thủy tinh màu tinh xảo bậc nhất.',
    architectureHighlight:
      'Bên trong Cung Thiên Định có bức bích họa "Cửu Long Ẩn Vân" vẽ trên trần cao và hàng trăm bức phù điêu khảm từ mảnh bát đĩa, chai thủy tinh nhiều màu.',
    openingHours: '07:00 – 17:30 hằng ngày',
    ticketPrice: '150.000đ (Người lớn) · 30.000đ (Học sinh)',
    bestTime: '08:00 – 10:30 sáng khi trời quang, ít mây mù',
    travelTips: [
      'Chuẩn bị sức khỏe tốt vì cần leo 127 bậc thang đá dựng đứng lên tới chính điện.',
      'Hãy ngẩng nhìn lên trần Cung Thiên Định để chiêm ngưỡng nghệ thuật vẽ tranh bằng chân độc đáo của nghệ nhân Phan Văn Tánh.',
      'Nên mua vé tuyến liên thông nếu bạn dự định tham quan cả Đại Nội và các lăng tẩm trong cùng ngày.'
    ],
    hotspots3D: [
      {
        id: 'thien-dinh',
        label: 'Cung Thiên Định',
        xPercent: 64,
        yPercent: 28,
        depthZ: 48,
        description: 'Công trình trung tâm rực rỡ nghệ thuật khảm sành sứ, thủy tinh màu và tượng đồng dát vàng.'
      },
      {
        id: 'tuong-chau',
        label: 'Sân Chầu & Tượng đá',
        xPercent: 24,
        yPercent: 64,
        depthZ: 34,
        description: 'Hai hàng tượng quan văn, quan võ, voi và ngựa được tạc sắc sảo đứng gác hai bên sân.'
      },
      {
        id: 'bac-rong',
        label: 'Hệ thống 127 bậc thang Rồng',
        xPercent: 48,
        yPercent: 60,
        depthZ: 40,
        description: 'Trục bậc thang dốc nối liền năm tầng sân, có cặp rồng đá uốn lượn uy nghi dẫn lối.'
      }
    ]
  },
  {
    id: 'truong-tien',
    name: 'Cầu Trường Tiền & Phố đi bộ',
    shortName: 'Trường Tiền',
    region: 'Trung tâm Sông Hương',
    category: 'Biểu tượng Đô thị',
    highlightSight: '6 nhịp cầu thép Gothic, Cầu gỗ Lim & Chợ Đông Ba',
    mustTryDish: 'Cơm hến & Chè hẻm Hùng Vương',
    mustTryDishId: 'com-hen',
    image: '/src/assets/images/hue_truong_tien_bridge_1796195198051.jpg',
    shortDesc:
      'Cây cầu thép lịch sử hơn 120 năm tuổi nối liền hai bờ Bắc Nam, lung linh ánh đèn soi bóng sông Hương mỗi đêm.',
    historyCulture:
      'Khánh thành năm 1899 theo thiết kế của hãng Eiffel nổi tiếng nước Pháp, cầu Trường Tiền dài hơn 400 mét gồm 6 nhịp vành lược duyên dáng. Trải qua hơn một thế kỷ biến động lịch sử và nhiều lần trùng tu, cây cầu vẫn đứng vững như chứng nhân gắn bó với đời sống học sinh, người dân Huế cùng những tà áo dài tím thướt tha qua cầu.',
    architectureHighlight:
      'Kết cấu 6 nhịp giàn thép hình vòm uốn lượn thanh thoát, kết hợp hệ thống chiếu sáng đổi màu nghệ thuật vào buổi tối cuối tuần.',
    openingHours: 'Mở cửa tự do 24/24',
    ticketPrice: 'Miễn phí',
    bestTime: '17:30 – 21:00 lúc hoàng hôn và phố đi bộ lên đèn',
    travelTips: [
      'Đi bộ trên Cầu Gỗ Lim bên bờ Nam để chụp ảnh toàn cảnh 6 nhịp cầu Trường Tiền phản chiếu trên sông.',
      'Cuối tuần hãy ghé phố đi bộ Nguyễn Đình Chiểu ngay chân cầu để xem biểu diễn âm nhạc đường phố và mua quà lưu niệm nón lá.',
      'Ngay đầu cầu phía Bắc là chợ Đông Ba — thiên đường ăn vặt và đặc sản Huế với mức giá rất dễ chịu.'
    ],
    hotspots3D: [
      {
        id: 'nhip-vanh-luoc',
        label: '6 nhịp vòm thép vành lược',
        xPercent: 42,
        yPercent: 42,
        depthZ: 46,
        description: 'Thiết kế giàn thép vòm mềm mại tạo nên đường cong biểu tượng bắc ngang sông Hương.'
      },
      {
        id: 'pho-di-bo',
        label: 'Đường đi bộ ven sông',
        xPercent: 32,
        yPercent: 78,
        depthZ: 32,
        description: 'Không gian xanh rợp bóng phượng vĩ, lý tưởng để tản bộ và ngắm thuyền rồng ban đêm.'
      },
      {
        id: 'thuyen-ca-hue',
        label: 'Thuyền rồng Ca Huế',
        xPercent: 76,
        yPercent: 56,
        depthZ: 38,
        description: 'Nơi du khách thưởng thức những làn điệu dân ca Bình Trị Thiên ngọt ngào giữa lòng sông.'
      }
    ]
  },
  {
    id: 'tam-giang',
    name: 'Phá Tam Giang — Đầm Chuồn',
    shortName: 'Phá Tam Giang',
    region: 'Huyện Phú Vang (cách Huế 12km)',
    category: 'Sinh thái Đầm phá',
    highlightSight: 'Nhà chồ trên mặt nước, Rừng ngập mặn Rú Chá & Chợ nổi sớm',
    mustTryDish: 'Nem lụi & Bánh khoái cá kình',
    mustTryDishId: 'nem-lui',
    illustrationId: 'tam-giang',
    shortDesc:
      'Hệ đầm phá nước lợ lớn nhất Đông Nam Á, nổi tiếng với bình minh rực hồng, nò sáo đánh cá và hải sản tươi ngon.',
    historyCulture:
      'Trải dài hơn 68km dọc bờ biển Thừa Thiên Huế, Phá Tam Giang là nơi gặp gỡ của ba con sông lớn trước khi đổ ra Biển Đông qua cửa Thuận An. Từ bao đời, ngư dân làng An Truyền (Đầm Chuồn) dựng những ngôi nhà chồ bằng tre gỗ giữa mặt phá mênh mông để trông coi nò sáo, tạo nên một bức tranh văn hóa sông nước độc đáo khó nơi nào có được.',
    architectureHighlight:
      'Mạng lưới nhà chồ tre gỗ dựng nổi trên mặt đầm lợ, các hàng cọc nò sáo uốn lượn như mê cung dưới ánh nắng vàng.',
    openingHours: 'Mở cửa tự do cả ngày',
    ticketPrice: 'Miễn phí vào cổng (Thuê thuyền tham quan từ 150.000đ/chuyến)',
    bestTime: '05:00 – 06:30 sáng (đón bình minh) hoặc 16:30 – 18:00 (hoàng hôn)',
    travelTips: [
      'Đi vào sáng sớm hoặc chiều muộn để tránh nắng gắt và săn khoảnh khắc mặt trời soi bóng mặt phá.',
      'Nên đi theo nhóm 4–6 người để chia sẻ chi phí thuê đò tham quan nhà chồ và rừng ngập mặn Rú Chá.',
      'Thử trải nghiệm đổ bánh khoái cá kình nóng giòn ngay trên nhà chồ giữa đầm nước mát rượi.'
    ],
    hotspots3D: [
      {
        id: 'nha-cho',
        label: 'Nhà chồ truyền thống',
        xPercent: 58,
        yPercent: 48,
        depthZ: 45,
        description: 'Kiến trúc tre gỗ mộc mạc dựng giữa mặt đầm, vừa là chòi gác cá vừa là nơi đón khách nghỉ chân.'
      },
      {
        id: 'no-sao',
        label: 'Cọc nò sáo đánh bắt',
        xPercent: 26,
        yPercent: 62,
        depthZ: 34,
        description: 'Hệ thống tre cắm thành vòng cung dẫn luồng tôm cá tự nhiên của ngư dân đầm Chuồn.'
      },
      {
        id: 'thuyen-go',
        label: 'Thuyền gỗ Đầm Chuồn',
        xPercent: 44,
        yPercent: 72,
        depthZ: 40,
        description: 'Phương tiện đưa du khách len lỏi qua làn nước lợ yên bình ngắm bình minh.'
      }
    ]
  }
];

export const DISHES: DishItem[] = [
  {
    id: 'bun-bo-hue',
    name: 'Bún bò Huế',
    origin: 'Làng Vân Cù · Khắp cố đô',
    category: 'Món nước trứ danh',
    priceRange: '30.000đ – 55.000đ / tô',
    image: '/src/assets/images/hue_bun_bo_authentic_1796195199019.jpg',
    shortDesc:
      'Hương vị đậm đà khó quên từ nước dùng hầm xương, sả cây, mắm ruốc Huế và màu điều đỏ au bắt mắt.',
    flavorDescription:
      'Vị ngọt thanh từ xương ống bò heo ninh kỹ hòa quyện cùng mùi thơm nồng ấm của sả đập dập, vị mặn mà đặc trưng của mắm ruốc Huế và chút cay tê đầu lưỡi của ớt sa tế. Sợi bún gạo to tròn dai nhẹ, ăn kèm thịt bắp bò mềm, chả cua béo bùi và rau chuối bào giòn mát.',
    simpleRecipe: [
      'Bước 1 — Hầm nước dùng: Rửa sạch xương bò và giò heo, chần sơ rồi ninh nhỏ lửa cùng 4 cây sả đập dập và gừng nướng khoảng 1,5 giờ.',
      'Bước 2 — Pha mắm ruốc: Hòa 1,5 muỗng canh mắm ruốc Huế vào nước ấm, để lắng cặn rồi chắt phần nước trong cho vào nồi.',
      'Bước 3 — Tạo màu điều: Phi thơm hành tím tỏi băm với dầu hạt điều, cho thêm sả băm và ớt bột rồi trút vào nồi nước dùng.',
      'Bước 4 — Trình bày: Trụng bún tươi sợi to, xếp thịt bắp bò thái lát, chả cua, hành ngò rồi chan nước dùng đang sôi nóng hổi.'
    ],
    howToEnjoy:
      'Vắt thêm một miếng chanh tươi, cho chút ớt chưng sa tế tùy độ ăn cay, trộn đều cùng bắp chuối bào, giá đỗ và rau thơm. Người Huế thích ăn bún bò vào buổi sáng sớm hoặc chiều mát để cảm nhận trọn vẹn vị nóng ấm.',
    travelTips: [
      'Ở Huế, sợi bún bò truyền thống thường nhỏ hơn một chút so với bún bò bán tại các tỉnh phía Nam.',
      'Nếu không ăn được cay, bạn nhớ dặn chủ quán "ít cay" trước khi múc sa tế nhé.'
    ],
    localSpots: [
      {
        name: 'Bún bò Bà Tuyết',
        address: '47 Nguyễn Công Trứ, TP. Huế',
        hours: '06:00 – 11:00',
        note: 'Nước dùng thanh, nhiều chả cua tự làm'
      },
      {
        name: 'Bún bò O Phụng (Chú Vọng)',
        address: '14 Nguyễn Du, TP. Huế',
        hours: '15:00 – 20:00',
        note: 'Quán chiều bình dân nổi tiếng gần khu phố cổ Gia Hội'
      }
    ],
    hotspots3D: [
      {
        id: 'nuoc-dung',
        label: 'Nước dùng mắm ruốc & sả',
        xPercent: 40,
        yPercent: 52,
        depthZ: 42,
        description: 'Linh hồn của tô bún với hương thơm sả cây, vị mắm ruốc dịu thanh và dầu điều đỏ.'
      },
      {
        id: 'bap-bo',
        label: 'Thịt bắp bò & Chả cua',
        xPercent: 34,
        yPercent: 62,
        depthZ: 48,
        description: 'Thịt bắp bò ninh vừa chín tới giữ độ giòn mềm, đi cùng viên chả cua vàng ươm.'
      },
      {
        id: 'rau-song',
        label: 'Đĩa rau chuối bào & Sa tế',
        xPercent: 78,
        yPercent: 46,
        depthZ: 36,
        description: 'Bắp chuối non bào sợi mảnh, rau húng quế và mắm ruốc chanh ớt dùng kèm.'
      }
    ]
  },
  {
    id: 'banh-hue',
    name: 'Bánh Bèo · Nậm · Lọc',
    origin: 'Làng Mỹ Lợi & Cung đình Huế',
    category: 'Bánh dân dã tinh tế',
    priceRange: '20.000đ – 40.000đ / dĩa',
    image: '/src/assets/images/hue_banh_hue_platter_1796195199685.jpg',
    shortDesc:
      'Bộ ba bánh truyền thống gói trọn sự khéo léo, thanh tao của bàn tay người phụ nữ xứ Huế.',
    flavorDescription:
      'Bánh bèo chén mềm mịn béo ngậy vị tôm chấy và tóp mỡ giòn rụm; bánh nậm gói lá chuối dẻo thơm nhân thịt tôm băm; còn bánh bột lọc dai trong suốt để lộ con tôm đất đỏ hồng đậm đà. Tất cả hòa quyện trong chén nước mắm ớt ngọt thanh kiểu Huế.',
    simpleRecipe: [
      'Bước 1 — Pha bột bánh bèo: Trộn 150g bột gạo với 350ml nước lọc, chút muối và 1 muỗng dầu ăn, khuấy tan rồi để bột nghỉ 30 phút.',
      'Bước 2 — Làm tôm chấy: Tôm tươi luộc chín, bóc vỏ giã tơi rồi xào khô trên chảo lửa nhỏ đến khi bông tơi vàng ruộm.',
      'Bước 3 — Hấp bánh: Đổ bột vào từng chén nhỏ đã thoa dầu, hấp cách thủy khoảng 7–8 phút cho bánh chín dẻo và xoáy nhẹ ở tâm.',
      'Bước 4 — Hoàn thiện: Rắc tôm chấy, hành phi, tóp mỡ giòn lên mặt bánh và dọn kèm nước mắm pha đường chanh tỏi ớt.'
    ],
    howToEnjoy:
      'Dùng muỗng tre nhỏ xắn từng miếng bánh bèo ngay trong chén sứ, rưới đều một muỗng nước mắm ngọt cay nhẹ lên trên để cảm nhận vị béo bùi tan ngay đầu lưỡi.',
    travelTips: [
      'Bạn có thể gọi một "mẹt bánh thập cẩm" để thử cùng lúc cả bánh bèo, bánh nậm, bánh lọc và bánh ram ít với chi phí tiết kiệm.',
      'Khung giờ ăn bánh ngon nhất là từ 14:30 đến 18:00 chiều.'
    ],
    localSpots: [
      {
        name: 'Quán Bà Đỏ',
        address: '08 Nguyễn Bỉnh Khiêm, TP. Huế',
        hours: '08:00 – 21:00',
        note: 'Đầy đủ bánh bèo, nậm, lọc, nem chả lâu đời'
      },
      {
        name: 'Quán Hàng Me (O Giàu)',
        address: '109 Lê Huân, TP. Huế',
        hours: '11:00 – 19:30',
        note: 'Nằm ngay cạnh Đại Nội, rất tiện ghé ăn trưa'
      }
    ],
    hotspots3D: [
      {
        id: 'banh-beo',
        label: 'Chén Bánh Bèo tôm chấy',
        xPercent: 45,
        yPercent: 28,
        depthZ: 44,
        description: 'Bánh đổ trong chén sành nhỏ vừa ăn, phủ lớp tôm chấy vàng cam và mỡ hành.'
      },
      {
        id: 'banh-loc',
        label: 'Bánh Bột Lọc nhân tôm',
        xPercent: 34,
        yPercent: 74,
        depthZ: 48,
        description: 'Vỏ bột năng trong veo dai sần sật ôm trọn con tôm đất rim mặn ngọt.'
      },
      {
        id: 'nuoc-mam',
        label: 'Chén nước mắm ớt Huế',
        xPercent: 78,
        yPercent: 52,
        depthZ: 36,
        description: 'Nước mắm nấu loãng vị ngọt thanh điểm lát ớt đỏ tươi, kết nối mọi hương vị.'
      }
    ]
  },
  {
    id: 'com-hen',
    name: 'Cơm hến Cồn Hến',
    origin: 'Cồn Hến · Sông Hương',
    category: 'Đặc sản bình dân',
    priceRange: '15.000đ – 25.000đ / tô',
    illustrationId: 'com-hen',
    shortDesc:
      'Món ăn mộc mạc từ hến sông Hương kết hợp hơn 10 loại gia vị, rau sống và nước hến nóng nghi ngút.',
    flavorDescription:
      'Sự bùng nổ của ngũ vị trong một tô cơm nguội: vị ngọt tự nhiên của thịt hến xào măng miến, độ giòn rụm của tóp mỡ và đậu phộng rang, vị chua thanh của khế cắt lát, mùi thơm rau răm bạc hà và vị cay nồng đặc trưng của ớt chưng Huế.',
    simpleRecipe: [
      'Bước 1 — Luộc hến: Ngâm sạch hến sông rồi luộc sôi với chút muối và gừng; nhặt lấy ruột hến, giữ lại phần nước luộc trong ngọt.',
      'Bước 2 — Xào hến: Phi thơm hành tím, cho hến vào xào nhanh tay cùng mắm ruốc pha loãng, tiêu và ít miến tàu thái ngắn.',
      'Bước 3 — Chuẩn bị đồ ăn kèm: Thái nhỏ dọc mùng, khế chua, chuối chát, rau răm, bạc hà; rang vàng đậu phộng và chiên giòn da heo.',
      'Bước 4 — Trộn cơm: Xới cơm trắng để nguội ra tô, xếp hến xào và các loại rau lên trên, dùng kèm chén nước hến nóng rắc gừng thái sợi.'
    ],
    howToEnjoy:
      'Trộn đều tất cả các nguyên liệu trong tô cơm, húp từng muỗng nước luộc hến nóng hổi để cân bằng độ cay và cảm nhận hương vị sông nước dịu êm.',
    travelTips: [
      'Cơm hến truyền thống sử dụng cơm để nguội để hạt cơm tơi, không bị nát khi trộn với nước dùng.',
      'Hãy thử ghé tận Cồn Hến qua cầu Phú Lưu vào buổi sáng để thưởng thức tô cơm hến chỉ 15.000đ chuẩn vị gốc.'
    ],
    localSpots: [
      {
        name: 'Cơm hến Hoa Đông',
        address: '64 Kiệt 7 Ưng Bình, Cồn Hến, TP. Huế',
        hours: '06:30 – 20:00',
        note: 'Quán nổi tiếng lâu đời ngay tại Cồn Hến'
      },
      {
        name: 'Cơm hến Bà Cam',
        address: '49 Tùng Thiện Vương, TP. Huế',
        hours: '06:00 – 10:30',
        note: 'Giá bình dân được nhiều học sinh Huế yêu thích'
      }
    ],
    hotspots3D: [
      {
        id: 'hen-xao',
        label: 'Ruột hến sông Hương',
        xPercent: 50,
        yPercent: 45,
        depthZ: 46,
        description: 'Hến nhỏ thịt ngọt chắc được đãi sạch từ bãi bồi sông Hương, xào thơm mắm ruốc.'
      },
      {
        id: 'rau-khe',
        label: 'Khế chua & Rau thơm',
        xPercent: 32,
        yPercent: 56,
        depthZ: 38,
        description: 'Khế thanh mát, chuối chát và rau bạc hà giúp món ăn không bị ngấy.'
      },
      {
        id: 'da-heo',
        label: 'Da heo chiên giòn & Đậu phộng',
        xPercent: 68,
        yPercent: 54,
        depthZ: 42,
        description: 'Tạo tiếng giòn rụm vui tai khi thưởng thức từng thìa cơm.'
      }
    ]
  },
  {
    id: 'che-hue',
    name: 'Chè Huế thập cẩm',
    origin: 'Phố cổ & Chợ Đông Ba',
    category: 'Tráng miệng ngọt lành',
    priceRange: '12.000đ – 20.000đ / ly',
    illustrationId: 'che-hue',
    shortDesc:
      'Thế giới chè rực rỡ sắc màu từ chè hạt sen long nhãn thanh tao đến chè bột lọc heo quay độc đáo.',
    flavorDescription:
      'Ngọt dịu từ đường phèn chứ không gắt, nổi bật là hạt sen hồ Tịnh Tâm bở bùi thơm thoảng hương nhãn lồng, hoặc sự kết hợp lạ miệng giữa vỏ bột lọc dai mềm ôm lấy nhân thịt heo quay mặn ngọt chan nước đường gừng ấm.',
    simpleRecipe: [
      'Bước 1 — Nấu hạt sen: Chọn hạt sen tươi bỏ tâm sen, nấu lửa nhỏ với nước lọc đến khi hạt vừa chín mềm mà không bị vỡ nát.',
      'Bước 2 — Nấu nước đường phèn: Đun tan đường phèn cùng vài lá dứa để tạo hương thơm thanh mát tự nhiên.',
      'Bước 3 — Lồng nhãn: Bóc vỏ nhãn tươi, khéo léo bỏ hạt rồi nhét từng hạt sen đã nấu chín vào giữa cùi nhãn.',
      'Bước 4 — Hoàn thiện: Cho nhãn bọc sen vào nồi nước đường nấu thêm 3 phút rồi tắt bếp, dùng lạnh với đá bào hoặc dùng nóng đều ngon.'
    ],
    howToEnjoy:
      'Vào mùa hè oi bức, một ly chè hạt sen hoặc chè bưởi đá bào giúp giải nhiệt tức thì; còn buổi tối se lạnh, chè trôi nước gừng ấm và chè bột lọc heo quay là lựa chọn tuyệt vời.',
    travelTips: [
      'Món "chè bột lọc heo quay" nghe khá lạ nhưng là đặc sản trứ danh của Huế mà bạn rất nên thử một lần!',
      'Đa số các gánh chè hẻm ở Huế bán theo kiểu tự chọn từng món vào một ly thập cẩm đồng giá khoảng 15.000đ.'
    ],
    localSpots: [
      {
        name: 'Chè Hẻm Hùng Vương',
        address: 'Kiệt 29 Hùng Vương, TP. Huế',
        hours: '10:00 – 22:00',
        note: 'Hơn 20 loại chè Huế truyền thống trong con hẻm nhỏ ấm cúng'
      },
      {
        name: 'Chè Cầm',
        address: '10 Nguyễn Sinh Cung, TP. Huế',
        hours: '16:00 – 21:30',
        note: 'Nổi tiếng với món chè bột lọc heo quay và chè đậu ván'
      }
    ],
    hotspots3D: [
      {
        id: 'sen-nhan',
        label: 'Hạt sen lồng nhãn',
        xPercent: 48,
        yPercent: 38,
        depthZ: 46,
        description: 'Món chè tiến vua thanh tao kết hợp hạt sen bở thơm và cùi nhãn giòn ngọt.'
      },
      {
        id: 'bot-loc-quay',
        label: 'Viên bột lọc heo quay',
        xPercent: 64,
        yPercent: 60,
        depthZ: 42,
        description: 'Sự hòa quyện độc đáo giữa vị mặn đậm của thịt quay và nước đường gừng ấm.'
      },
      {
        id: 'nuoc-cot-dua',
        label: 'Nước cốt dừa béo nhẹ',
        xPercent: 34,
        yPercent: 64,
        depthZ: 34,
        description: 'Tăng độ sánh mịn và hương thơm dịu dàng cho các món chè đậu, chè bắp.'
      }
    ]
  },
  {
    id: 'nem-lui',
    name: 'Nem lụi Huế',
    origin: 'Phố ẩm thực Nguyễn Trường Tộ',
    category: 'Món nướng đường phố',
    priceRange: '35.000đ – 50.000đ / phần',
    illustrationId: 'nem-lui',
    shortDesc:
      'Thịt heo quết nhuyễn bọc quanh cây sả nướng thơm lừng trên than hoa, chấm nước lèo đậu phộng béo ngậy.',
    flavorDescription:
      'Xiên nem nướng vàng xém cạnh dậy mùi thơm của sả tươi và tiêu đen, cuốn cùng bánh tráng mỏng, rau thơm, khế chua, chuối chát và chấm ngập trong chén nước lèo sánh đặc làm từ gan heo, tương đậu và mè rang.',
    simpleRecipe: [
      'Bước 1 — Trộn giò sống & thịt: Trộn đều 300g thịt nạc vai xay nhuyễn, 100g mỡ gáy thái hạt lựu, hành tỏi băm, nước mắm, tiêu và chút đường.',
      'Bước 2 — Tạo hình xiên sả: Thoa ít dầu lên tay, nắm hỗn hợp thịt bọc quanh thân cây sả tươi đã rửa sạch để tạo mùi thơm.',
      'Bước 3 — Nướng nem: Nướng trên bếp than hồng (hoặc nồi chiên không dầu ở 180°C trong 15 phút), trở đều đến khi vàng thơm.',
      'Bước 4 — Làm nước lèo: Xào thơm tỏi, tương đậu nành, bơ đậu phộng, chút nước cốt dừa và mè rang thành nước chấm sánh mịn.'
    ],
    howToEnjoy:
      'Rút nhẹ phần thịt khỏi thân cây sả đặt lên bánh tráng, xếp thêm xà lách, vả thái mỏng, khế chua, cuộn tròn chắc tay và chấm đẫm chén nước lèo còn ấm nóng.',
    travelTips: [
      'Vả thái lát là loại quả đặc trưng thường đi kèm trong dĩa rau cuốn nem lụi tại Huế, tạo vị bùi chát cân bằng rất hay.',
      'Nhiều quán nem lụi thường bán kèm bánh khoái giòn rụm — bạn có thể gọi cả hai để chia sẻ cùng bạn bè.'
    ],
    localSpots: [
      {
        name: 'Bánh khoái & Nem lụi Hạnh',
        address: '11 Phó Đức Chính, TP. Huế',
        hours: '10:00 – 21:30',
        note: 'Nước lèo đậm đà, không gian rộng rãi cho nhóm đông'
      },
      {
        name: 'Nem lụi Tài Phú',
        address: '02 Điện Biên Phủ, TP. Huế',
        hours: '09:00 – 22:00',
        note: 'Phục vụ nhanh, vị truyền thống chuẩn Huế'
      }
    ],
    hotspots3D: [
      {
        id: 'xien-sa',
        label: 'Nem nướng bọc thân sả',
        xPercent: 46,
        yPercent: 46,
        depthZ: 48,
        description: 'Thịt heo quết dẻo nướng than hồng thấm đượm tinh dầu sả thơm nức.'
      },
      {
        id: 'nuoc-leo',
        label: 'Chén nước lèo đậu phộng',
        xPercent: 72,
        yPercent: 58,
        depthZ: 40,
        description: 'Nước chấm sánh mịn nấu từ tương đậu, đậu phộng giã nhuyễn và mè rang.'
      },
      {
        id: 'trai-va',
        label: 'Trái vả & Rau cuốn',
        xPercent: 28,
        yPercent: 64,
        depthZ: 34,
        description: 'Thành phần rau sống đặc trưng giúp món cuốn thanh mát, tròn vị.'
      }
    ]
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    topic: 'Di sản Kiến trúc',
    question: 'Cổng chính phía Nam của Hoàng Thành Huế có Lầu Ngũ Phụng nổi tiếng mang tên là gì?',
    options: ['Cửa Hiển Nhơn', 'Ngọ Môn', 'Cửa Chương Đức', 'Cửa Hòa Bình'],
    correctIndex: 1,
    explanation:
      'Ngọ Môn là cổng chính phía Nam của Hoàng Thành Huế, gồm phần nền đài bằng đá gạch và Lầu Ngũ Phụng phía trên.'
  },
  {
    id: 2,
    topic: 'Danh thắng Sông Hương',
    question: 'Tháp Phước Duyên tại Chùa Thiên Mụ cao 21 mét và có bao nhiêu tầng?',
    options: ['5 tầng', '7 tầng', '9 tầng', '12 tầng'],
    correctIndex: 1,
    explanation:
      'Tháp Phước Duyên được xây dựng năm 1844 dưới thời vua Thiệu Trị, gồm 7 tầng hình bát giác hướng nhìn ra sông Hương.'
  },
  {
    id: 3,
    topic: 'Tinh hoa Ẩm thực',
    question: 'Gia vị nào tạo nên hương vị mặn mà, đặc trưng không thể thiếu trong nồi nước dùng Bún bò Huế?',
    options: ['Tương bần', 'Mắm tôm Bắc', 'Mắm ruốc Huế', 'Mắm cá linh'],
    correctIndex: 2,
    explanation:
      'Mắm ruốc Huế hòa tan lấy nước trong nấu cùng sả cây và xương hầm là bí quyết làm nên hương vị đặc trưng của Bún bò Huế.'
  },
  {
    id: 4,
    topic: 'Đặc sản Cồn Hến',
    question: 'Theo truyền thống, món Cơm hến Huế thường sử dụng loại cơm nào để trộn với hến và rau sống?',
    options: ['Cơm nếp dẻo', 'Cơm tấm nấu mềm', 'Cơm trắng để nguội', 'Cơm chiên trứng'],
    correctIndex: 2,
    explanation:
      'Cơm trắng để nguội giúp hạt cơm săn tơi, không bị nhão khi trộn cùng thịt hến xào, tóp mỡ, khế chua và rau thơm.'
  },
  {
    id: 5,
    topic: 'Sinh thái Đầm phá',
    question: 'Hệ đầm phá nước lợ lớn nhất Đông Nam Á nằm tại Thừa Thiên Huế có tên là gì?',
    options: ['Đầm Thị Nại', 'Phá Tam Giang — Cầu Hai', 'Hồ Lak', 'Đầm Ô Loan'],
    correctIndex: 1,
    explanation:
      'Hệ đầm phá Tam Giang – Cầu Hai trải dài khoảng 68km là vùng đầm phá nước lợ lớn nhất khu vực Đông Nam Á.'
  }
];

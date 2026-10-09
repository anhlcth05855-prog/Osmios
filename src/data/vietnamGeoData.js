// Tọa độ trung tâm và bounding box đại diện cho các tỉnh thành Việt Nam
export const PROVINCE_COORDINATES = {
  1: { name: "Thành phố Hà Nội", lat: 21.028511, lng: 105.854167, zoom: 12, bounds: [[20.56, 105.28], [21.39, 106.02]] },
  2: { name: "Tỉnh Hà Giang", lat: 22.823333, lng: 104.983889, zoom: 11, bounds: [[22.15, 104.33], [23.39, 105.55]] },
  4: { name: "Tỉnh Cao Bằng", lat: 22.666667, lng: 106.25, zoom: 11, bounds: [[22.25, 105.27], [23.12, 106.72]] },
  6: { name: "Tỉnh Bắc Kạn", lat: 22.148, lng: 105.834, zoom: 11, bounds: [[21.80, 105.43], [22.75, 106.25]] },
  8: { name: "Tỉnh Tuyên Quang", lat: 21.823, lng: 105.218, zoom: 11, bounds: [[21.50, 104.90], [22.70, 105.60]] },
  10: { name: "Tỉnh Lào Cai", lat: 22.485, lng: 103.971, zoom: 11, bounds: [[21.98, 103.52], [22.85, 104.65]] },
  11: { name: "Tỉnh Điện Biên", lat: 21.386, lng: 103.023, zoom: 11, bounds: [[20.80, 102.17], [22.56, 103.60]] },
  12: { name: "Tỉnh Lai Châu", lat: 22.396, lng: 103.468, zoom: 11, bounds: [[21.68, 102.32], [22.82, 103.98]] },
  14: { name: "Tỉnh Sơn La", lat: 21.328, lng: 103.914, zoom: 11, bounds: [[20.65, 103.18], [22.03, 105.03]] },
  15: { name: "Tỉnh Yên Bái", lat: 21.716, lng: 104.899, zoom: 11, bounds: [[21.35, 103.93], [22.28, 105.10]] },
  17: { name: "Tỉnh Hoà Bình", lat: 20.817, lng: 105.338, zoom: 11, bounds: [[20.32, 104.80], [21.13, 105.88]] },
  19: { name: "Tỉnh Thái Nguyên", lat: 21.594, lng: 105.848, zoom: 11, bounds: [[21.33, 105.48], [22.05, 106.25]] },
  20: { name: "Tỉnh Lạng Sơn", lat: 21.854, lng: 106.762, zoom: 11, bounds: [[21.32, 106.10], [22.45, 107.38]] },
  22: { name: "Tỉnh Quảng Ninh", lat: 21.006, lng: 107.292, zoom: 11, bounds: [[20.72, 106.43], [21.85, 108.08]] },
  24: { name: "Tỉnh Bắc Giang", lat: 21.273, lng: 106.195, zoom: 11, bounds: [[21.12, 105.88], [21.62, 107.03]] },
  25: { name: "Tỉnh Phú Thọ", lat: 21.323, lng: 105.402, zoom: 11, bounds: [[20.92, 104.80], [21.72, 105.45]] },
  26: { name: "Tỉnh Vĩnh Phúc", lat: 21.309, lng: 105.605, zoom: 12, bounds: [[21.13, 105.32], [21.58, 105.78]] },
  27: { name: "Tỉnh Bắc Ninh", lat: 21.186, lng: 106.076, zoom: 12, bounds: [[21.07, 105.97], [21.27, 106.32]] },
  30: { name: "Tỉnh Hải Dương", lat: 20.938, lng: 106.315, zoom: 12, bounds: [[20.72, 106.15], [21.23, 106.63]] },
  31: { name: "Thành phố Hải Phòng", lat: 20.8449, lng: 106.6881, zoom: 12, bounds: [[20.45, 106.40], [21.02, 107.15]] },
  33: { name: "Tỉnh Hưng Yên", lat: 20.646, lng: 106.051, zoom: 12, bounds: [[20.52, 105.88], [20.98, 106.25]] },
  34: { name: "Tỉnh Thái Bình", lat: 20.446, lng: 106.336, zoom: 12, bounds: [[20.22, 106.08], [20.73, 106.65]] },
  35: { name: "Tỉnh Hà Nam", lat: 20.545, lng: 105.912, zoom: 12, bounds: [[20.35, 105.77], [20.72, 106.17]] },
  36: { name: "Tỉnh Nam Định", lat: 20.420, lng: 106.168, zoom: 12, bounds: [[19.98, 105.92], [20.48, 106.58]] },
  37: { name: "Tỉnh Ninh Bình", lat: 20.250, lng: 105.974, zoom: 12, bounds: [[20.02, 105.53], [20.45, 106.17]] },
  38: { name: "Tỉnh Thanh Hóa", lat: 19.807, lng: 105.776, zoom: 11, bounds: [[19.23, 104.37], [20.67, 106.08]] },
  40: { name: "Tỉnh Nghệ An", lat: 18.673, lng: 105.681, zoom: 10, bounds: [[18.55, 103.87], [20.00, 105.80]] },
  42: { name: "Tỉnh Hà Tĩnh", lat: 18.343, lng: 105.906, zoom: 11, bounds: [[17.90, 105.10], [18.78, 106.52]] },
  44: { name: "Tỉnh Quảng Bình", lat: 17.469, lng: 106.622, zoom: 11, bounds: [[16.92, 105.62], [18.12, 106.98]] },
  45: { name: "Tỉnh Quảng Trị", lat: 16.816, lng: 107.100, zoom: 11, bounds: [[16.30, 106.50], [17.18, 107.40]] },
  46: { name: "Thành phố Huế", lat: 16.4637, lng: 107.5909, zoom: 12, bounds: [[15.98, 107.03], [16.80, 108.20]] },
  48: { name: "Thành phố Đà Nẵng", lat: 16.0544, lng: 108.2022, zoom: 12, bounds: [[15.92, 107.82], [16.23, 108.35]] },
  49: { name: "Tỉnh Quảng Nam", lat: 15.539, lng: 108.019, zoom: 10, bounds: [[14.95, 107.20], [16.08, 108.73]] },
  51: { name: "Tỉnh Quảng Ngãi", lat: 15.121, lng: 108.792, zoom: 11, bounds: [[14.53, 108.33], [15.42, 109.15]] },
  52: { name: "Tỉnh Bình Định", lat: 13.783, lng: 109.219, zoom: 11, bounds: [[13.50, 108.63], [14.70, 109.35]] },
  54: { name: "Tỉnh Phú Yên", lat: 13.088, lng: 109.308, zoom: 11, bounds: [[12.70, 108.68], [13.70, 109.52]] },
  56: { name: "Tỉnh Khánh Hòa", lat: 12.2388, lng: 109.1967, zoom: 11, bounds: [[11.75, 108.65], [12.87, 109.47]] },
  58: { name: "Tỉnh Ninh Thuận", lat: 11.567, lng: 108.989, zoom: 11, bounds: [[11.30, 108.65], [12.17, 109.23]] },
  60: { name: "Tỉnh Bình Thuận", lat: 10.933, lng: 108.100, zoom: 11, bounds: [[10.55, 107.40], [11.55, 108.90]] },
  62: { name: "Tỉnh Kon Tum", lat: 14.350, lng: 108.000, zoom: 10, bounds: [[13.92, 107.35], [15.48, 108.40]] },
  64: { name: "Tỉnh Gia Lai", lat: 13.983, lng: 108.000, zoom: 10, bounds: [[12.97, 107.45], [14.62, 108.92]] },
  66: { name: "Tỉnh Đắk Lắk", lat: 12.667, lng: 108.038, zoom: 10, bounds: [[12.18, 107.48], [13.42, 109.10]] },
  67: { name: "Tỉnh Đắk Nông", lat: 12.000, lng: 107.683, zoom: 11, bounds: [[11.75, 107.20], [12.80, 108.15]] },
  68: { name: "Tỉnh Lâm Đồng", lat: 11.9404, lng: 108.4583, zoom: 11, bounds: [[11.18, 107.27], [12.33, 108.77]] },
  70: { name: "Tỉnh Bình Phước", lat: 11.750, lng: 106.900, zoom: 11, bounds: [[11.32, 106.40], [12.30, 107.43]] },
  72: { name: "Tỉnh Tây Ninh", lat: 11.310, lng: 106.098, zoom: 11, bounds: [[10.95, 105.80], [11.78, 106.40]] },
  74: { name: "Tỉnh Bình Dương", lat: 10.980, lng: 106.652, zoom: 12, bounds: [[10.87, 106.37], [11.52, 106.97]] },
  75: { name: "Tỉnh Đồng Nai", lat: 10.957, lng: 106.843, zoom: 11, bounds: [[10.65, 106.75], [11.58, 107.58]] },
  77: { name: "Tỉnh Bà Rịa - Vũng Tàu", lat: 10.346, lng: 107.084, zoom: 12, bounds: [[8.60, 106.50], [10.75, 107.55]] },
  79: { name: "Thành phố Hồ Chí Minh", lat: 10.8231, lng: 106.6297, zoom: 12, bounds: [[10.35, 106.35], [11.16, 107.03]] },
  80: { name: "Tỉnh Long An", lat: 10.533, lng: 106.400, zoom: 11, bounds: [[10.35, 105.82], [11.05, 106.78]] },
  82: { name: "Tỉnh Tiền Giang", lat: 10.360, lng: 106.363, zoom: 11, bounds: [[10.22, 105.82], [10.60, 106.80]] },
  83: { name: "Tỉnh Bến Tre", lat: 10.243, lng: 106.375, zoom: 11, bounds: [[9.80, 106.13], [10.35, 106.80]] },
  84: { name: "Tỉnh Trà Vinh", lat: 9.935, lng: 106.345, zoom: 11, bounds: [[9.52, 106.05], [10.08, 106.62]] },
  86: { name: "Tỉnh Vĩnh Long", lat: 10.254, lng: 105.972, zoom: 11, bounds: [[9.87, 105.78], [10.30, 106.18]] },
  87: { name: "Tỉnh Đồng Tháp", lat: 10.457, lng: 105.632, zoom: 11, bounds: [[10.12, 105.18], [10.95, 106.03]] },
  89: { name: "Tỉnh An Giang", lat: 10.521, lng: 105.126, zoom: 11, bounds: [[10.18, 104.78], [10.95, 105.58]] },
  91: { name: "Tỉnh Kiên Giang", lat: 10.012, lng: 105.081, zoom: 10, bounds: [[9.38, 104.43], [10.53, 105.52]] },
  92: { name: "Thành phố Cần Thơ", lat: 10.0452, lng: 105.7469, zoom: 12, bounds: [[9.92, 105.35], [10.32, 105.85]] },
  93: { name: "Tỉnh Hậu Giang", lat: 9.784, lng: 105.470, zoom: 11, bounds: [[9.58, 105.23], [9.98, 105.85]] },
  94: { name: "Tỉnh Sóc Trăng", lat: 9.603, lng: 105.980, zoom: 11, bounds: [[9.23, 105.55], [9.93, 106.30]] },
  95: { name: "Tỉnh Bạc Liêu", lat: 9.294, lng: 105.724, zoom: 11, bounds: [[9.00, 105.25], [9.62, 105.87]] },
  96: { name: "Tỉnh Cà Mau", lat: 9.176, lng: 105.152, zoom: 11, bounds: [[8.55, 104.72], [9.55, 105.42]] },
};

// Cung đường mẫu thực tế tại Việt Nam (GPX Adventure Tracks)
export const SAMPLE_GPX_TRACKS = [
  {
    id: "hagiang-loop",
    name: "Cung Phượt Hà Giang - Đèo Mã Pí Lèng",
    category: "adventure",
    description: "Cung đường hiểm trở huyền thoại qua Đồng Văn, Mèo Vạc và hẻm vực Tu Sản sông Nho Quế.",
    distanceKm: 148.5,
    elevationGainM: 3250,
    elevationLossM: 3120,
    maxElevationM: 1540,
    minElevationM: 220,
    difficulty: "Khó",
    estimatedTime: "6 giờ 30 phút",
    coordinates: [
      [22.823, 104.983, 230],
      [22.950, 105.030, 480],
      [23.050, 105.150, 890],
      [23.130, 105.210, 1150],
      [23.210, 105.270, 1320],
      [23.280, 105.340, 1420],
      [23.278, 105.362, 1540], // Đèo Mã Pí Lèng đỉnh
      [23.250, 105.410, 1380],
      [23.160, 105.440, 960],
      [23.050, 105.320, 580],
      [22.910, 105.160, 390],
      [22.823, 104.983, 230]
    ]
  },
  {
    id: "haivan-pass",
    name: "Cung Đèo Hải Vân - Đà Nẵng đi Lăng Cô",
    category: "coastal",
    description: "Được mệnh danh 'Thiên hạ đệ nhất hùng quan' ngắm nhìn trọn vẹn biển Đông và vịnh Lăng Cô.",
    distanceKm: 28.4,
    elevationGainM: 496,
    elevationLossM: 485,
    maxElevationM: 496,
    minElevationM: 5,
    difficulty: "Trung bình",
    estimatedTime: "1 giờ 15 phút",
    coordinates: [
      [16.075, 108.150, 10],
      [16.105, 108.130, 85],
      [16.128, 108.125, 210],
      [16.136, 108.131, 350],
      [16.142, 108.128, 496], // Hải Vân Quan
      [16.155, 108.120, 360],
      [16.175, 108.105, 180],
      [16.205, 108.085, 40],
      [16.228, 108.070, 8]
    ]
  },
  {
    id: "west-lake-loop",
    name: "Cung Vòng Quanh Hồ Tây - Hà Nội",
    category: "city",
    description: "Lộ trình ngắm cảnh thơ mộng quanh lòng hồ Tây qua đường Thanh Niên, Phủ Tây Hồ, chùa Trấn Quốc.",
    distanceKm: 17.6,
    elevationGainM: 25,
    elevationLossM: 25,
    maxElevationM: 18,
    minElevationM: 8,
    difficulty: "Dễ",
    estimatedTime: "50 phút",
    coordinates: [
      [21.048, 105.836, 12],
      [21.055, 105.828, 11],
      [21.066, 105.820, 10],
      [21.072, 105.815, 11],
      [21.068, 105.808, 12],
      [21.056, 105.812, 13],
      [21.045, 105.819, 14],
      [21.040, 105.828, 12],
      [21.048, 105.836, 12]
    ]
  },
  {
    id: "ta-nang-phan-dung",
    name: "Cung Trekking Tà Năng - Phan Dũng",
    category: "trekking",
    description: "Cung trek băng rừng vượt đồi cỏ cháy đẹp nhất Việt Nam, nối cao nguyên Lâm Đồng xuống duyên hải.",
    distanceKm: 34.2,
    elevationGainM: 1100,
    elevationLossM: 1980,
    maxElevationM: 1160,
    minElevationM: 80,
    difficulty: "Khó",
    estimatedTime: "2 ngày (Đi bộ)",
    coordinates: [
      [11.690, 108.450, 1120],
      [11.660, 108.480, 1160],
      [11.630, 108.510, 1040],
      [11.600, 108.540, 870],
      [11.560, 108.570, 620],
      [11.510, 108.620, 310],
      [11.450, 108.680, 85]
    ]
  },
  {
    id: "bau-trang-coastal",
    name: "Cung Ven Biển Bàu Trắng - Phan Thiết",
    category: "coastal",
    description: "Cung đường xuyên đồi cát trắng ven biển ngoạn mục nối Mũi Né với Phan Rí Cửa.",
    distanceKm: 42.0,
    elevationGainM: 140,
    elevationLossM: 135,
    maxElevationM: 65,
    minElevationM: 5,
    difficulty: "Dễ",
    estimatedTime: "55 phút",
    coordinates: [
      [10.933, 108.283, 12],
      [10.985, 108.350, 25],
      [11.060, 108.420, 58],
      [11.120, 108.510, 42],
      [11.170, 108.580, 15],
      [11.230, 108.650, 8]
    ]
  }
];

// Danh mục POI mẫu tại các đô thị lớn Việt Nam
export const SAMPLE_POIS = [
  // Cây xăng (Gas)
  { id: "gas-1", name: "Cây xăng Petrolimex Số 1", category: "gas", lat: 21.0265, lng: 105.8505, address: "Trần Hưng Đạo, Hoàn Kiếm, Hà Nội", phone: "1900 2828", icon: "Fuel" },
  { id: "gas-2", name: "Cây xăng Petrolimex Số 31", category: "gas", lat: 10.7745, lng: 106.6985, address: "Nguyễn Thị Minh Khai, Q.1, TP.HCM", phone: "1900 2828", icon: "Fuel" },
  { id: "gas-3", name: "Cây xăng PV Oil Sông Hàn", category: "gas", lat: 16.0680, lng: 108.2230, address: "Bạch Đằng, Hải Châu, Đà Nẵng", phone: "1900 5588", icon: "Fuel" },
  { id: "gas-4", name: "Cây xăng Petrolimex QL1A", category: "gas", lat: 21.0110, lng: 105.8410, address: "Giải Phóng, Hai Bà Trưng, Hà Nội", phone: "1900 2828", icon: "Fuel" },

  // Quán ăn / Ẩm thực (Food)
  { id: "food-1", name: "Phở Gia Truyền Bát Đàn", category: "food", lat: 21.0335, lng: 105.8475, address: "49 Bát Đàn, Cửa Đông, Hoàn Kiếm, Hà Nội", phone: "024 3824 5555", icon: "Utensils" },
  { id: "food-2", name: "Cơm Tấm Ba Ghiền", category: "food", lat: 10.7925, lng: 106.6710, address: "84 Đặng Văn Ngữ, Phú Nhuận, TP.HCM", phone: "028 3846 1073", icon: "Utensils" },
  { id: "food-3", name: "Bánh Mì Phượng Hội An", category: "food", lat: 15.8790, lng: 108.3325, address: "2B Phan Chu Trinh, Cẩm Châu, Hội An", phone: "0905 743 773", icon: "Utensils" },
  { id: "food-4", name: "Bún Bò Huế Mụ Rơi", category: "food", lat: 16.4710, lng: 107.5890, address: "Nguyễn Chí Diểu, Phú Hậu, TP. Huế", phone: "0935 123 456", icon: "Utensils" },

  // Bệnh viện / Trạm y tế (Hospital)
  { id: "hosp-1", name: "Bệnh viện Bạch Mai", category: "hospital", lat: 21.0000, lng: 105.8398, address: "78 Giải Phóng, Phương Mai, Đống Đa, Hà Nội", phone: "024 3869 3731", icon: "Cross" },
  { id: "hosp-2", name: "Bệnh viện Chợ Rẫy", category: "hospital", lat: 10.7558, lng: 106.6598, address: "201B Nguyễn Chí Thanh, P.12, Q.5, TP.HCM", phone: "028 3855 4137", icon: "Cross" },
  { id: "hosp-3", name: "Bệnh viện Đa khoa Đà Nẵng", category: "hospital", lat: 16.0715, lng: 108.2165, address: "124 Hải Phòng, Thạch Thang, Hải Châu, Đà Nẵng", phone: "0236 3821 118", icon: "Cross" },

  // Cà phê & Nước (Cafe/Water)
  { id: "cafe-1", name: "Cà phê Giảng (Cà phê Trứng)", category: "water", lat: 21.0345, lng: 105.8530, address: "39 Nguyễn Hữu Huân, Lý Thái Tổ, Hoàn Kiếm, Hà Nội", phone: "0989 892 298", icon: "Coffee" },
  { id: "cafe-2", name: "Cà phê Vợt Phan Đình Phùng", category: "water", lat: 10.7960, lng: 106.6850, address: "330 Phan Đình Phùng, Phú Nhuận, TP.HCM", phone: "0908 123 789", icon: "Coffee" },
  { id: "cafe-3", name: "Cà phê Cheo Leo 1938", category: "water", lat: 10.7685, lng: 106.6795, address: "109/36 Nguyễn Thiện Thuật, Q.3, TP.HCM", phone: "028 3830 5579", icon: "Coffee" },

  // Sửa xe máy & Cứu hộ (Mechanic)
  { id: "mech-1", name: "Cứu Hộ & Sửa Xe Máy 24/7 Hà Nội", category: "mechanic", lat: 21.0210, lng: 105.8420, address: "Khâm Thiên, Đống Đa, Hà Nội", phone: "0988 567 890", icon: "Wrench" },
  { id: "mech-2", name: "Tiệm Sửa Xe Máy Chuyên Nghiệp Sài Gòn", category: "mechanic", lat: 10.7780, lng: 106.6910, address: "Cách Mạng Tháng 8, Q.3, TP.HCM", phone: "0903 456 789", icon: "Wrench" },

  // Khách sạn / Nhà nghỉ / Cắm trại (Hotel / Camping)
  { id: "hotel-1", name: "Khách Sạn Metropole Hà Nội", category: "hotel", lat: 21.0255, lng: 105.8560, address: "15 Ngô Quyền, Tràng Tiền, Hoàn Kiếm, Hà Nội", phone: "024 3826 6919", icon: "Hotel" },
  { id: "hotel-2", name: "Khách Sạn Rex Sài Gòn", category: "hotel", lat: 10.7760, lng: 106.7015, address: "141 Nguyễn Huệ, Bến Nghé, Q.1, TP.HCM", phone: "028 3829 2185", icon: "Hotel" },
  { id: "hotel-3", name: "Điểm Cắm Trại Thung Lũng Vàng Đà Lạt", category: "hotel", lat: 11.9860, lng: 108.4110, address: "Lạc Dương, Lâm Đồng", phone: "0263 355 2222", icon: "Tent" }
];

// Dữ liệu bách khoa toàn thư / Wikipedia ngoại tuyến các địa danh nổi tiếng
export const ENCYCLOPEDIA_DATA = [
  {
    id: "ho-hoan-kiem",
    title: "Hồ Hoàn Kiếm (Hồ Gươm)",
    location: "Hoàn Kiếm, Hà Nội",
    lat: 21.028511,
    lng: 105.854167,
    category: "Lịch sử & Danh lam",
    summary: "Hồ Hoàn Kiếm gắn liền với truyền thuyết vua Lê Lợi trả gươm báu cho Rùa Thần sau khi đánh tan giặc Minh xâm lược thế kỷ 15.",
    details: "Hồ Hoàn Kiếm nằm ở trung tâm thủ đô Hà Nội, là trái tim văn hóa lịch sử của cả nước. Xung quanh hồ có Tháp Rùa tọa lạc trên gò đất nổi giữa hồ, cầu Thê Húc màu đỏ son dẫn vào Đền Ngọc Sơn trên đảo Ngọc, Đài Nghiên, Tháp Bút và Đền Bà Kiệu. Vào các dịp cuối tuần, khu vực quanh bờ hồ trở thành tuyến phố đi bộ sầm uất với nhiều hoạt động nghệ thuật đường phố.",
    tips: "Nên ghé thăm vào sáng sớm để cảm nhận nét thanh bình của người dân tập dưỡng sinh hoặc buổi tối cuối tuần khi phố đi bộ sáng đèn lung linh."
  },
  {
    id: "dinh-doc-lap",
    title: "Dinh Độc Lập (Dinh Thống Nhất)",
    location: "Quận 1, TP. Hồ Chí Minh",
    lat: 10.7770,
    lng: 106.6953,
    category: "Di tích lịch sử Quốc gia đặc biệt",
    summary: "Công trình kiến trúc tiêu biểu chứng kiến thời khắc lịch sử kết thúc chiến tranh giải phóng miền Nam, thống nhất đất nước ngày 30/4/1975.",
    details: "Tọa lạc tại số 135 đường Nam Kỳ Khởi Nghĩa, Dinh được thiết kế bởi kiến trúc sư Ngô Viết Thụ theo phong cách hiện đại kết hợp triết lý Á Đông (chữ Cát, Khẩu, Trung, Tam, Chủ). Tòa nhà rộng 20.000m² gồm hơn 100 phòng trưng bày, phòng khánh tiết, phòng họp nội các và hệ thống hầm ngầm kiên cố dưới lòng đất.",
    tips: "Mở cửa từ 8:00 - 16:30 hàng ngày. Khuyên bạn nên thuê hướng dẫn viên hoặc tai nghe audio guide để nghe tường tận ý nghĩa các phòng làm việc lịch sử."
  },
  {
    id: "cau-rong-da-nang",
    title: "Cầu Rồng Đà Nẵng",
    location: "Hải Châu - Sơn Trà, Đà Nẵng",
    lat: 16.0610,
    lng: 108.2274,
    category: "Kiến trúc & Du lịch",
    summary: "Cây cầu hình rồng thép độc đáo bắc qua sông Hàn, có khả năng phun lửa và phun nước ấn tượng vào mỗi tối thứ Bảy và Chủ nhật.",
    details: "Khánh thành vào ngày 29/3/2013, Cầu Rồng dài 666 mét với 6 làn xe. Thiết kế mô phỏng hình tượng con rồng thời Lý vươn mình bay ra biển Đông, biểu trưng cho khát vọng phát triển vượt bậc của thành phố biển Đà Nẵng.",
    tips: "Chương trình phun lửa và nước diễn ra lúc 21:00 các tối thứ 7, Chủ Nhật và ngày lễ lớn. Vị trí ngắm đẹp nhất là ở đầu cầu đường Trần Hưng Đạo hoặc trên du thuyền sông Hàn."
  },
  {
    id: "deo-ma-pi-leng",
    title: "Đèo Mã Pí Lèng & Hẻm Tu Sản",
    location: "Mèo Vạc, Hà Giang",
    lat: 23.2785,
    lng: 105.3620,
    category: "Di sản địa chất & Cảnh quan",
    summary: "Được ca ngợi là 'Vua của các cung đèo hiểm trở nhất miền Bắc', nằm trên con đường Hạnh Phúc huyền thoại.",
    details: "Đèo dài khoảng 20 km vượt qua đỉnh núi Mã Pí Lèng ở độ cao khoảng 1.500m so với mực nước biển. Con đường được hàng vạn thanh niên xung phong và dân công đục đá khoét vách trong suốt những năm 1959-1965. Dưới chân đèo là hẻm vực Tu Sản sâu kỷ lục và dòng sông Nho Quế màu xanh ngọc bích tuyệt mỹ.",
    tips: "Nên lái xe số hoặc xe ga phân khối khỏe, giữ phanh an toàn. Thời điểm ngắm cảnh ngoạn mục nhất là vào tháng 10 - tháng 12 khi hoa tam giác mạch nở rộ."
  },
  {
    id: "fansipan-sa-pa",
    title: "Đỉnh Fansipan - Nóc Nhà Đông Dương",
    location: "Sa Pa, Lào Cai",
    lat: 22.3033,
    lng: 103.7753,
    category: "Đỉnh núi & Trekking",
    summary: "Đỉnh núi cao nhất Việt Nam và toàn cõi Đông Dương với độ cao 3.143 mét thuộc dãy Hoàng Liên Sơn hùng vĩ.",
    details: "Trước đây việc chinh phục đỉnh Fansipan đòi hỏi hành trình leo bộ xuyên rừng trúc 2-3 ngày đầy thử thách. Ngày nay, bên cạnh cung trekking nguyên bản cho người leo núi chuyên nghiệp, du khách có thể đi cáp treo Sun World Fansipan Legend để lên đỉnh chỉ trong 15 phút và chiêm bái quần thể tâm linh Đại tượng Phật A Di Đà trên đỉnh mây ngàn.",
    tips: "Nhiệt độ trên đỉnh thường thấp hơn chân núi từ 8-12°C. Hãy mang theo áo ấm, găng tay chống gió và kiểm tra thời tiết tránh ngày mù sương dày đặc."
  }
];

// Cảnh báo camera phạt nguội & giới hạn tốc độ mẫu
export const SPEED_CAMERAS = [
  { id: "cam-1", lat: 21.0290, lng: 105.8450, speedLimit: 50, road: "Tràng Thi, Hà Nội", type: "Camera phạt nguội vượt đèn đỏ & tốc độ" },
  { id: "cam-2", lat: 21.0150, lng: 105.8200, speedLimit: 60, road: "Nguyễn Trãi, Thanh Xuân, Hà Nội", type: "Camera bắn tốc độ tự động" },
  { id: "cam-3", lat: 10.7820, lng: 106.6920, speedLimit: 50, road: "Điện Biên Phủ, Q.3, TP.HCM", type: "Camera phạt nguội giao lộ" },
  { id: "cam-4", lat: 10.7420, lng: 106.7100, speedLimit: 60, road: "Nguyễn Văn Linh, Q.7, TP.HCM", type: "Camera giám sát tốc độ" },
  { id: "cam-5", lat: 16.0650, lng: 108.2150, speedLimit: 50, road: "Nguyễn Văn Linh, Hải Châu, Đà Nẵng", type: "Camera phạt nguội ngã tư" }
];

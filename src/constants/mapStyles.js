export const MAP_STYLES = [
  {
    id: "osm_standard",
    name: "OpenStreetMap Bản địa (Mặc định)",
    description: "Bản đồ OSM mã nguồn mở chính thức, miễn phí 100%, không cần API key",
    url: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
    attribution: "&copy; <a href='https://www.openstreetmap.org/copyright'>OpenStreetMap</a> contributors",
    maxZoom: 19
  },
  {
    id: "esri_streets",
    name: "Đường phố Chi tiết (Esri Streets)",
    description: "Bản đồ đường phố vệ tinh mượt mà, đầy đủ địa danh, miễn phí 100%",
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}",
    attribution: "&copy; Esri, HERE, Garmin, USGS",
    maxZoom: 18
  },
  {
    id: "outdoors",
    name: "Du lịch & Dã ngoại (CyclOSM)",
    description: "Chuyên biệt cho phượt, xe đạp, đường mòn trekking và đường ven sông",
    url: "https://{s}.tile-cyclosm.openstreetmap.fr/cyclosm/{z}/{x}/{y}.png",
    attribution: "&copy; CyclOSM contributors, OpenStreetMap",
    maxZoom: 18
  },
  {
    id: "topo",
    name: "Bản đồ Địa hình (Esri Topo)",
    description: "Độ cao đường đồng mức contour lines & cao độ núi đồi trực quan",
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}",
    attribution: "&copy; Esri, FAO, NOAA, USGS",
    maxZoom: 18
  },
  {
    id: "satellite",
    name: "Ảnh Vệ tinh (Satellite)",
    description: "Ảnh chụp viễn thám thực tế độ phân giải cao toàn lãnh thổ Việt Nam",
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    attribution: "&copy; Esri, Maxar, Earthstar Geographics",
    maxZoom: 18
  },
  {
    id: "dark",
    name: "Chế độ Ban đêm (Night Mode)",
    description: "Giao diện tối giúp dịu mắt và chống chói khi lái xe ban đêm",
    url: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
    attribution: "&copy; OpenStreetMap contributors",
    maxZoom: 19,
    isDarkFilter: true
  },
  {
    id: "carto_voyager",
    name: "CARTO Voyager (Yêu cầu API Key)",
    description: "Phong cách vector CARTO (cần dán API Key trong phần Cài đặt)",
    url: "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png",
    attribution: "&copy; OpenStreetMap contributors, &copy; CARTO",
    maxZoom: 19,
    subdomains: "abcd",
    requiresApiKey: true
  }
];

export const OVERLAYS = [
  {
    id: "hillshade",
    name: "Bóng đổ địa hình (Hillshade)",
    description: "Đổ bóng sườn núi 3D thể hiện độ dốc và thung lũng",
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/Elevation/World_Hillshade/MapServer/tile/{z}/{y}/{x}",
    attribution: "&copy; Esri, USGS",
    opacity: 0.6,
    maxZoom: 15
  },
  {
    id: "labels",
    name: "Nhãn tên đường & Địa danh",
    description: "Lớp nhãn nổi bật đè lên ảnh vệ tinh hoặc bản đồ",
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}",
    attribution: "&copy; Esri",
    opacity: 0.85,
    maxZoom: 18
  },
  {
    id: "seamarks",
    name: "Hải đồ Hàng hải (OpenSeaMap)",
    description: "Phao tiêu hàng hải, luồng tàu, ngọn hải đăng, đá ngầm & cảng biển",
    url: "https://tiles.openseamap.org/seamark/{z}/{x}/{y}.png",
    attribution: "&copy; OpenSeaMap contributors",
    opacity: 0.9,
    maxZoom: 18
  }
];

export const VEHICLE_PROFILES = [
  {
    id: "car",
    name: "Ô tô",
    icon: "Car",
    speed: 55, // km/h
    color: "#3b82f6",
    osrmProfile: "driving",
    description: "Ưu tiên đường lớn, đại lộ, tính lộ trình cao tốc"
  },
  {
    id: "motorbike",
    name: "Xe máy",
    icon: "Bike",
    speed: 40, // km/h
    color: "#f59e0b",
    osrmProfile: "driving",
    description: "Tối ưu đường giao thông Việt Nam, luồn lách ngõ hẻm"
  },
  {
    id: "bicycle",
    name: "Xe đạp",
    icon: "Activity",
    speed: 18, // km/h
    color: "#10b981",
    osrmProfile: "bike",
    description: "Ưu tiên đường vắng, ven sông hồ, tránh dốc cao"
  },
  {
    id: "walking",
    name: "Đi bộ",
    icon: "Footprints",
    speed: 5, // km/h
    color: "#8b5cf6",
    osrmProfile: "foot",
    description: "Đi qua phố đi bộ, vỉa hè, công viên, cầu vượt bộ hành"
  },
  {
    id: "offroad",
    name: "Địa hình (4x4)",
    icon: "ShieldAlert",
    speed: 30, // km/h
    color: "#f97316",
    osrmProfile: "driving",
    description: "Vượt đường đồi núi đất sỏi, rừng rậm, suối cạn"
  },
  {
    id: "boat",
    name: "Thuyền bè",
    icon: "Anchor",
    speed: 22, // km/h
    color: "#06b6d4",
    osrmProfile: "driving",
    description: "Định hướng luồng lạch, kênh rạch, vịnh biển và sông ngòi"
  }
];

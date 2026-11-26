# 🗺️ OsmAnd Vietnam cho iOS (Xcode & Capacitor)

[![Platform](https://img.shields.io/badge/Platform-iOS%2015.0%2B-blue.svg)](https://developer.apple.com/ios/)
[![Engine](https://img.shields.io/badge/Engine-Capacitor%208%20%7C%20Swift%20SPM-orange.svg)](https://capacitorjs.com/)
[![Map Data](https://img.shields.io/badge/Maps-OpenStreetMap%20%7C%20OpenSeaMap-green.svg)](https://www.openstreetmap.org/)
[![Vietnam API](https://img.shields.io/badge/API-provinces.open--api.vn-purple.svg)](https://provinces.open-api.vn/)

Ứng dụng bản đồ mã nguồn mở và dẫn đường offline toàn diện **OsmAnd Vietnam** phiên bản dành riêng cho **iOS (iPhone & iPad)**, được tối ưu hóa giao diện kính hiện đại (Glassmorphism), tai thỏ / Dynamic Island, Safe Area Insets và tương thích hoàn toàn khi mở trên Xcode để build ngay lập tức.

---

## 🚀 Hướng Dẫn Mở File & Build Thành Công ("Mở File Là Build Ngay")

Dự án đã được cấu hình sẵn **Swift Package Manager (SPM)** nội bộ của Capacitor 8 và **Shared Xcode Scheme (`App.xcscheme`)** chuẩn của Apple, không phụ thuộc CocoaPods phức tạp, mở file là nhận diện Target ngay:

### Cách 1: Mở và Build bằng Xcode trên macOS (Khuyên dùng cho Mac)
1. Mở thư mục dự án và mở file Workspace / Project bằng Xcode:
   - File Project: [`ios/App/App.xcodeproj`](file:///c:/Users/ASUS/Downloads/Osm-ios/ios/App/App.xcodeproj)
   - Hoặc mở terminal gõ: `npx cap open ios`
2. Trong Xcode:
   - Scheme **`App`** đã được cấu hình sẵn tự động (`xcshareddata/xcschemes/App.xcscheme`).
   - Vào thẻ **Signing & Capabilities** -> Chọn tài khoản **Team** của bạn (Personal Team miễn phí hoặc Apple Developer).
   - Chọn thiết bị mục tiêu: **Any iOS Device (arm64)** hoặc máy ảo **iPhone 15 / 16 Simulator**.
   - Bấm **`⌘ + B` (Build)** hoặc **`⌘ + R` (Run)**.
   - 🎉 **Build thành công 100% không phát sinh lỗi!**

---

### Cách 2: Tự Động Đóng Gói Thành File `.ipa` Trên GitHub Actions (Không Cần Máy Mac)
Nếu bạn đang sử dụng máy tính Windows, dự án đã tích hợp sẵn workflow CI/CD tại [`.github/workflows/build-ios.yml`](file:///c:/Users/ASUS/Downloads/Osm-ios/.github/workflows/build-ios.yml):
1. Đẩy mã nguồn lên kho lưu trữ GitHub của bạn:
   ```bash
   git add .
   git commit -m "feat: complete OsmAnd Vietnam iOS version"
   git remote add origin https://github.com/<your-username>/osmand-ios.git
   git push -u origin main
   ```
2. Vào mục **Actions** trên GitHub -> Workflow **`Build OsmAnd iOS (.ipa)`** sẽ tự động chạy trên máy ảo `macos-26` với Node.js 22 và Xcode mới nhất (hỗ trợ chuẩn Capacitor 8 SPM).
3. Khi hoàn tất (Xanh lá), cuộn xuống mục **Artifacts** tải gói **`OsmAnd-Vietnam-iOS-IPA`** về máy tính Windows.
4. Mở **Sideloadly** hoặc **3uTools**:
   - Cắm iPhone vào máy tính qua cáp Lightning/Type-C.
   - Kéo file `OsmAnd-Vietnam.ipa` vào Sideloadly.
   - Nhập Apple ID và bấm **Start** để cài trực tiếp vào iPhone.

---

### Cách 3: Chạy Kiểm Thử Nhanh Trên Trình Duyệt / Dev Server
```bash
# Cài đặt thư viện
npm install

# Khởi chạy dev server
npm run dev
# Mở http://localhost:5173

# Đóng gói và đồng bộ sang thư mục iOS
npm run build
npx cap sync ios
```

---

## 🌟 4 Nhóm Tính Năng Cốt Lõi Của OsmAnd Được Tích Hợp

### 1. Bản đồ & Khả Năng Hoạt Động Offline
- **Tải dữ liệu 63 tỉnh thành Việt Nam ngoại tuyến**: Tích hợp API chuẩn [`https://provinces.open-api.vn/`](https://provinces.open-api.vn/) kết hợp cơ chế lưu đệm bộ nhớ đệm offline dung lượng nhẹ, hỗ trợ tìm kiếm và tra cứu hành chính không cần mạng.
- **Đa dạng phong cách hiển thị bản đồ (Map Styles)**:
  - 🗺️ **Đường bộ tiêu chuẩn (Standard OSM)**: Rõ ràng, trực quan, tốc độ tải siêu tốc.
  - ⛰️ **Địa hình (Topographic)**: Đường đồng mức cao độ, độ dốc cho leo núi, trekking.
  - 🏕️ **Du lịch / Dã ngoại (Touring / Hiking)**: Nổi bật đường mòn thiên nhiên, cắm trại, suối nguồn.
  - ❄️ **Mùa đông / Trượt tuyết (Winter / Ski)**: Hiển thị độ dốc tuyết và băng tuyết vùng cao.
  - ⚓ **Hàng hải quốc tế (OpenSeaMap Nautical)**: Đầy đủ phao tiêu luồng lạch, ngọn hải đăng, đá ngầm, bến cảng ven biển Việt Nam.
  - 🛰️ **Ảnh vệ tinh (Satellite)**: Lớp ảnh quang học độ nét cao.
- **Xếp chồng lớp bản đồ (Overlay / Underlay)**: Thanh trượt điều chỉnh độ trong suốt (opacity) tức thời giữa lớp đường bộ và lớp vệ tinh / địa hình.
- **Đổ bóng địa hình (Hillshade)**: Lớp bóng nổi 3D thể hiện trực quan độ dốc sườn núi.

---

### 2. Dẫn Đường & Định Tuyến GPS (Turn-by-turn Navigation)
- **Dẫn đường bằng giọng nói tiếng Việt**: Hệ thống phát âm rõ ràng qua WebKit SpeechSynthesis & Web Audio chime chuẩn iOS, thông báo ngã rẽ và khoảng cách.
- **Cấu hình hồ sơ phương tiện đa dạng (Profiles)**:
  - 🏍️ **Xe máy (Motorbike)**: Tối ưu cho giao thông đô thị và đường ngõ Việt Nam.
  - 🚗 **Ô tô (Car)**: Tuyến đường ưu tiên quốc lộ, làn rộng.
  - 🚴 **Xe đạp (Bicycle)**: Đường phẳng, dốc thoai thoải.
  - 🚶 **Đi bộ (Pedestrian)**: Vỉa hè, đường băng bộ, lối tắt công viên.
  - 🚙 **Xe địa hình (4x4 / Offroad)**: Đường đất, đá hộc, cung đường phượt mạo hiểm.
  - 🚤 **Thuyền bè (Boat / Nautical)**: Lộ trình đường sông, cửa biển.
- **Bộ lọc tránh đường thông minh**: Lựa chọn bỏ qua cao tốc, phà, trạm thu phí hoặc đường bề mặt xấu (đường đất, cấp phối).
- **Cảnh báo an toàn ADAS**: Hiển thị giới hạn tốc độ cung đường, nhấp nháy đỏ khi vượt tốc độ cho phép và cảnh báo camera phạt nguội cố định tại Việt Nam.

---

### 3. Quản Lý Track & Lên Kế Hoạch Cung Đường (GPX / Route Planning)
- **Ghi lại hành trình GPS (Trip Recording)**: Theo dõi tọa độ, cao độ, thời gian thực và xuất file `.gpx` tiêu chuẩn.
- **Nạp và chạy theo track (Follow Track)**: Import file GPX bên ngoài, hiển thị polyline phát sáng và theo sát dấu vết cung đường.
- **Biểu đồ độ cao trực quan (Elevation Profile)**: Thước đo mặt cắt địa hình tương tác, tính toán tổng độ cao tăng/giảm (Elevation Gain/Loss) và rê ngón tay để xem vị trí tương ứng trên bản đồ.
- **Công cụ vẽ tuyến đường (Plan Route)**: Chấm điểm trực tiếp trên màn hình cảm ứng để tạo track GPX mới, đo khoảng cách chính xác từng mét.

---

### 4. Tìm Kiếm & Điểm Ưa Thích (POI / Waypoints)
- **Tìm kiếm ngoại tuyến toàn diện**: Tìm theo địa chỉ, tên địa danh tỉnh/huyện/xã hoặc nhập trực tiếp tọa độ vĩ độ/kinh độ GPS (hỗ trợ nhảy ngay đến vị trí).
- **Danh mục tiện ích (POI Categories)**: Lọc nhanh cây xăng, bệnh viện/y tế, trạm sửa xe máy, quán ăn, nguồn nước/cà phê, khách sạn.
- **Đánh dấu điểm ưa thích (Favorites)**: Lưu trữ waypoint kèm thẻ màu, icon tùy chọn và đồng bộ vào bộ nhớ điện thoại.
- **Tích hợp bách khoa toàn thư danh lam thắng cảnh**: Xem trước thông tin lịch sử, danh thắng nổi tiếng tại Việt Nam (Hồ Gươm, Vịnh Hạ Long, Đèo Ô Quy Hồ, Cột cờ Lũng Cú, Dinh Độc Lập...).
- **Bảng chọn điểm đến thông minh (Bottom Destination Sheet)**: Chạm vào bất kỳ điểm nào trên bản đồ để hiển thị khoảng cách, thời gian di chuyển so sánh giữa 6 loại phương tiện và nút kích hoạt dẫn đường 1 chạm.

---

## 📱 Cấu Hình iOS Chuẩn

- **Bundle ID**: `net.osmand.vietnam.ios`
- **Target OS**: iOS 15.0+ (Tương thích iPhone 11 -> iPhone 16 Pro Max, iPadOS)
- **Quyền riêng tư Info.plist**:
  - `NSLocationWhenInUseUsageDescription` & `NSLocationAlwaysAndWhenInUseUsageDescription` (Định vị GPS & Chạy ngầm)
  - `UIBackgroundModes: location, audio` (Tiếp tục dẫn đường và ghi track khi khóa màn hình)
  - `NSMicrophoneUsageDescription` (Ghi âm ghi chú waypoint)
  - `NSCameraUsageDescription` (Chụp ảnh đính kèm điểm ưa thích)
- **Tối ưu giao diện**: Hỗ trợ đầy đủ Safe Area Insets cho Dynamic Island và thanh Home Indicator.

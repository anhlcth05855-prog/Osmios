import React from "react";
import { 
  Crosshair, 
  Compass, 
  Layers, 
  DownloadCloud, 
  Mountain, 
  Pencil, 
  Search, 
  Bookmark, 
  BookOpen, 
  Settings, 
  Plus, 
  Minus,
  Navigation
} from "lucide-react";

export function ControlButtons({
  onRecenterGPS,
  onResetNorth,
  bearing = 0,
  isTrackingGPS,
  onZoomIn,
  onZoomOut,
  onOpenLayers,
  onOpenOfflineManager,
  onOpenTrackManager,
  onToggleRoutePlanner,
  isPlannerActive,
  onOpenSearchPOI,
  onOpenFavorites,
  onOpenEncyclopedia,
  onOpenSettings,
  isNavigating
}) {
  return (
    <>
      {/* Cụm nút nhanh góc phải trên/giữa: Bản đồ & Định vị (OsmAnd style) */}
      <div className="floating-ctrl-cluster right-top">
        {/* Nút La bàn / Hướng Bắc */}
        <button
          className="ctrl-btn compass-btn"
          onClick={onResetNorth}
          title="Khóa hướng Bắc"
        >
          <Compass 
            size={22} 
            style={{ transform: `rotate(${-bearing}deg)`, transition: "transform 0.3s ease" }}
            className="text-rose"
          />
        </button>

        {/* Nút Khóa vị trí GPS hiện tại */}
        <button
          className={`ctrl-btn gps-btn ${isTrackingGPS ? "tracking-active" : ""}`}
          onClick={onRecenterGPS}
          title="Định vị GPS vị trí của bạn"
        >
          <Crosshair size={22} className={isTrackingGPS ? "text-cyan" : ""} />
        </button>

        {/* Nút Zoom In */}
        <button className="ctrl-btn zoom-btn" onClick={onZoomIn} title="Phóng to">
          <Plus size={20} />
        </button>

        {/* Nút Zoom Out */}
        <button className="ctrl-btn zoom-btn" onClick={onZoomOut} title="Thu nhỏ">
          <Minus size={20} />
        </button>
      </div>

      {/* Cụm thanh công cụ chính cạnh trái hoặc cạnh đáy (OsmAnd Tool Drawer) */}
      <div className="floating-ctrl-cluster right-middle">
        {/* Nút Lớp bản đồ & Phong cách */}
        <button
          className="ctrl-btn action-tool-btn"
          onClick={onOpenLayers}
          title="Đổi kiểu bản đồ, bóng đổ & vệ tinh"
        >
          <Layers size={20} className="text-cyan" />
        </button>

        {/* Nút Tải bản đồ ngoại tuyến 63 tỉnh thành */}
        <button
          className="ctrl-btn action-tool-btn"
          onClick={onOpenOfflineManager}
          title="Tải bản đồ ngoại tuyến 63 Tỉnh Thành"
        >
          <DownloadCloud size={20} className="text-emerald" />
        </button>

        {/* Nút Quản lý Track GPX & Phân tích độ cao */}
        <button
          className="ctrl-btn action-tool-btn"
          onClick={onOpenTrackManager}
          title="Cung đường GPX & Mặt cắt độ cao"
        >
          <Mountain size={20} className="text-amber" />
        </button>

        {/* Nút Công cụ vẽ lộ trình Plan Route */}
        <button
          className={`ctrl-btn action-tool-btn ${isPlannerActive ? "tool-active" : ""}`}
          onClick={onToggleRoutePlanner}
          title="Vẽ & Lên kế hoạch lộ trình thủ công"
        >
          <Pencil size={20} className={isPlannerActive ? "text-emerald" : "text-purple"} />
        </button>

        {/* Nút Bách khoa toàn thư Wikipedia */}
        <button
          className="ctrl-btn action-tool-btn"
          onClick={onOpenEncyclopedia}
          title="Bách khoa toàn thư danh lam thắng cảnh"
        >
          <BookOpen size={20} className="text-blue" />
        </button>

        {/* Nút Cài đặt phương tiện */}
        <button
          className="ctrl-btn action-tool-btn"
          onClick={onOpenSettings}
          title="Cấu hình phương tiện & cảnh báo"
        >
          <Settings size={20} />
        </button>
      </div>

      {/* Cụm thanh tìm kiếm & Điểm ưa thích dưới đáy (Bottom bar) */}
      {!isNavigating && (
        <div className="floating-bottom-bar">
          <button className="bottom-search-pill" onClick={onOpenSearchPOI}>
            <Search size={18} className="text-cyan" />
            <span>Tìm địa chỉ, cây xăng, quán ăn...</span>
          </button>

          <button className="bottom-fav-btn" onClick={onOpenFavorites} title="Điểm ưa thích">
            <Bookmark size={20} className="text-amber" />
          </button>
        </div>
      )}
    </>
  );
}

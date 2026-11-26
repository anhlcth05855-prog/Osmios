import React, { useState } from "react";
import { 
  X, 
  Search, 
  Fuel, 
  Utensils, 
  Cross, 
  Coffee, 
  Wrench, 
  Hotel, 
  MapPin, 
  Navigation, 
  Compass, 
  Phone, 
  Layers,
  ArrowRight
} from "lucide-react";
import { SAMPLE_POIS } from "../data/vietnamGeoData.js";
import { GPXService } from "../services/gpxService.js";

const CATEGORIES = [
  { id: "all", name: "Tất cả POI", icon: Layers },
  { id: "gas", name: "Cây xăng", icon: Fuel, color: "#f59e0b" },
  { id: "food", name: "Quán ăn", icon: Utensils, color: "#ef4444" },
  { id: "hospital", name: "Bệnh viện/Y tế", icon: Cross, color: "#10b981" },
  { id: "water", name: "Cà phê & Nước", icon: Coffee, color: "#8b5cf6" },
  { id: "mechanic", name: "Sửa xe máy", icon: Wrench, color: "#06b6d4" },
  { id: "hotel", name: "Khách sạn", icon: Hotel, color: "#ec4899" }
];

export function SearchAndPOIModal({
  isOpen,
  onClose,
  userLocation,
  onSelectLocation,
  onNavigateToLocation
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [isSearchingOnline, setIsSearchingOnline] = useState(false);
  const [onlineResults, setOnlineResults] = useState([]);

  if (!isOpen) return null;

  // Xử lý tìm kiếm tọa độ trực tiếp (ví dụ: 21.0285, 105.8542)
  const isCoordSearch = /^\s*(-?\d+(\.\d+)?)\s*,\s*(-?\d+(\.\d+)?)\s*$/.test(searchTerm.trim());

  const handleCoordinateJump = () => {
    const match = searchTerm.trim().match(/(-?\d+(\.\d+)?)\s*,\s*(-?\d+(\.\d+)?)/);
    if (match) {
      const lat = parseFloat(match[1]);
      const lng = parseFloat(match[3]);
      onSelectLocation({ lat, lng, name: `Tọa độ: ${lat}, ${lng}` });
      onClose();
    }
  };

  const handleOnlineSearch = async () => {
    if (!searchTerm.trim()) return;
    setIsSearchingOnline(true);
    try {
      const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(searchTerm)}&countrycodes=vn&limit=5`;
      const res = await fetch(url, { headers: { "Accept-Language": "vi,en" } });
      if (res.ok) {
        const data = await res.json();
        setOnlineResults(data.map(item => ({
          id: `osm-${item.place_id}`,
          name: item.display_name.split(",")[0],
          address: item.display_name,
          lat: parseFloat(item.lat),
          lng: parseFloat(item.lon),
          category: "online"
        })));
      }
    } catch {
      // Offline fallback
    } finally {
      setIsSearchingOnline(false);
    }
  };

  const currentCoords = userLocation || [21.0285, 105.8542];

  // Lọc danh sách POI
  const filteredPOIs = SAMPLE_POIS.filter((poi) => {
    if (activeCategory !== "all" && poi.category !== activeCategory) return false;
    if (searchTerm) {
      const matchName = poi.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchAddr = poi.address.toLowerCase().includes(searchTerm.toLowerCase());
      return matchName || matchAddr;
    }
    return true;
  }).map(poi => {
    const dist = GPXService.getHaversineKm(currentCoords, [poi.lat, poi.lng]);
    return { ...poi, distanceKm: dist };
  }).sort((a, b) => a.distanceKm - b.distanceKm);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card wide-modal" onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="modal-header">
          <div className="modal-title-row">
            <Search size={22} className="text-cyan" />
            <div>
              <h3>Tìm kiếm & Điểm Tiện ích (POI)</h3>
              <p className="modal-subtitle">Tra cứu địa danh, tọa độ GPS và các điểm cứu hộ, cây xăng trên đường</p>
            </div>
          </div>
          <button className="modal-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* Search input box */}
        <div className="search-box-container">
          <div className="search-bar-input">
            <Search size={18} className="text-muted" />
            <input
              type="text"
              placeholder="Nhập tên đường, địa danh hoặc tọa độ GPS (ví dụ: 21.0285, 105.8542)..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleOnlineSearch()}
            />
            {searchTerm && (
              <button className="clear-btn" onClick={() => { setSearchTerm(""); setOnlineResults([]); }}>
                <X size={16} />
              </button>
            )}
            <button className="search-action-btn" onClick={handleOnlineSearch} disabled={isSearchingOnline}>
              <span>{isSearchingOnline ? "Đang tìm..." : "Tìm kiếm"}</span>
            </button>
          </div>

          {isCoordSearch && (
            <div className="coord-jump-banner" onClick={handleCoordinateJump}>
              <Compass size={16} className="text-emerald" />
              <span>Phát hiện tọa độ GPS hợp lệ. Bấm vào đây để bay tới vị trí ngay lập tức!</span>
              <ArrowRight size={16} />
            </div>
          )}
        </div>

        {/* POI Category Pills */}
        <div className="category-scroll-row">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                className={`cat-pill-btn ${isActive ? "active" : ""}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                <Icon size={15} style={{ color: isActive ? "#ffffff" : cat.color }} />
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* Results Scroll Area */}
        <div className="poi-results-scroll">
          {/* Online search results if any */}
          {onlineResults.length > 0 && (
            <div className="results-group">
              <span className="group-title">Kết quả tìm kiếm trực tuyến OpenStreetMap ({onlineResults.length})</span>
              {onlineResults.map((item) => (
                <div key={item.id} className="poi-card-item">
                  <div className="poi-main-info">
                    <span className="poi-name">{item.name}</span>
                    <span className="poi-address">{item.address}</span>
                  </div>
                  <div className="poi-actions">
                    <button
                      className="poi-btn view"
                      onClick={() => { onSelectLocation(item); onClose(); }}
                      title="Xem trên bản đồ"
                    >
                      <MapPin size={16} />
                    </button>
                    <button
                      className="poi-btn nav"
                      onClick={() => { onNavigateToLocation(item); onClose(); }}
                      title="Dẫn đường đến đây"
                    >
                      <Navigation size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Offline Curated POIs */}
          <div className="results-group">
            <span className="group-title">Điểm ưa thích & Tiện ích lân cận ({filteredPOIs.length})</span>
            {filteredPOIs.map((poi) => (
              <div key={poi.id} className="poi-card-item">
                <div className="poi-icon-box">
                  <MapPin size={20} className="text-emerald" />
                </div>
                <div className="poi-main-info">
                  <div className="poi-name-row">
                    <span className="poi-name">{poi.name}</span>
                    <span className="poi-dist-badge">{poi.distanceKm.toFixed(1)} km</span>
                  </div>
                  <span className="poi-address">{poi.address}</span>
                  {poi.phone && (
                    <div className="poi-phone-row">
                      <Phone size={12} className="text-muted" />
                      <span>{poi.phone}</span>
                    </div>
                  )}
                </div>
                <div className="poi-actions">
                  <button
                    className="poi-btn view"
                    onClick={() => { onSelectLocation(poi); onClose(); }}
                    title="Xem trên bản đồ"
                  >
                    <MapPin size={16} />
                  </button>
                  <button
                    className="poi-btn nav"
                    onClick={() => { onNavigateToLocation(poi); onClose(); }}
                    title="Dẫn đường đến điểm này"
                  >
                    <Navigation size={16} />
                    <span>Chỉ đường</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

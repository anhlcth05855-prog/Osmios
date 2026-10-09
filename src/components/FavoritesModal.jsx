import React, { useState } from "react";
import { 
  X, 
  Bookmark, 
  Star, 
  Heart, 
  Flag, 
  MapPin, 
  Home, 
  Car, 
  Plus, 
  Trash2, 
  Navigation, 
  Folder 
} from "lucide-react";

const ICON_OPTIONS = [
  { id: "star", icon: Star, label: "Sao" },
  { id: "heart", icon: Heart, label: "Tim" },
  { id: "flag", icon: Flag, label: "Cờ" },
  { id: "pin", icon: MapPin, label: "Ghim" },
  { id: "home", icon: Home, label: "Nhà" },
  { id: "car", icon: Car, label: "Xe" }
];

const COLOR_OPTIONS = [
  "#ef4444", "#f97316", "#eab308", "#10b981", "#06b6d4", "#3b82f6", "#8b5cf6", "#ec4899"
];

export function FavoritesModal({
  isOpen,
  onClose,
  favorites,
  onAddFavorite,
  onDeleteFavorite,
  onSelectFavorite,
  onNavigateToFavorite,
  userLocation
}) {
  const [isAdding, setIsAdding] = useState(false);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Du lịch");
  const [color, setColor] = useState("#10b981");
  const [icon, setIcon] = useState("star");
  const [notes, setNotes] = useState("");

  if (!isOpen) return null;

  const handleSave = () => {
    if (!name.trim()) return;
    const loc = userLocation || [21.0285, 105.8542];
    onAddFavorite({
      id: `fav-${Date.now()}`,
      name: name.trim(),
      category,
      color,
      icon,
      notes,
      lat: loc[0],
      lng: loc[1],
      createdAt: new Date().toLocaleDateString("vi-VN")
    });
    setName("");
    setNotes("");
    setIsAdding(false);
  };

  const renderIcon = (iconName, colorHex) => {
    const found = ICON_OPTIONS.find(i => i.id === iconName);
    const IconComp = found ? found.icon : Star;
    return <IconComp size={18} style={{ color: colorHex }} />;
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="modal-header">
          <div className="modal-title-row">
            <Bookmark size={22} className="text-amber" />
            <div>
              <h3>Điểm Ưa Thích & Đánh Dấu (Favorites)</h3>
              <p className="modal-subtitle">Lưu trữ các điểm waypoint, phân nhóm màu sắc và ghi chú</p>
            </div>
          </div>
          <button className="modal-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* Action Bar */}
        <div className="fav-top-bar">
          <button
            className={`add-fav-toggle-btn ${isAdding ? "active" : ""}`}
            onClick={() => setIsAdding(!isAdding)}
          >
            <Plus size={16} />
            <span>{isAdding ? "Đóng form" : "Lưu vị trí hiện tại thành Điểm Yêu Thích"}</span>
          </button>
        </div>

        {/* Add Form */}
        {isAdding && (
          <div className="fav-add-form animate-fade-in">
            <div className="form-group">
              <label>Tên điểm đánh dấu *</label>
              <input
                type="text"
                placeholder="Ví dụ: Khách sạn Mường Thanh, Quán phở quen..."
                value={name}
                onChange={e => setName(e.target.value)}
              />
            </div>

            <div className="form-row">
              <div className="form-group flex-1">
                <label>Phân nhóm thư mục</label>
                <select value={category} onChange={e => setCategory(e.target.value)}>
                  <option value="Du lịch">Du lịch</option>
                  <option value="Cá nhân">Cá nhân</option>
                  <option value="Công việc">Công việc</option>
                  <option value="Ẩm thực">Ẩm thực</option>
                </select>
              </div>

              <div className="form-group flex-1">
                <label>Biểu tượng</label>
                <div className="icon-selector-row">
                  {ICON_OPTIONS.map((item) => {
                    const IconComp = item.icon;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        className={`icon-pick-btn ${icon === item.id ? "selected" : ""}`}
                        onClick={() => setIcon(item.id)}
                      >
                        <IconComp size={16} />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="form-group">
              <label>Mã màu sắc</label>
              <div className="color-palette-row">
                {COLOR_OPTIONS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    className={`color-bubble ${color === c ? "selected" : ""}`}
                    style={{ backgroundColor: c }}
                    onClick={() => setColor(c)}
                  />
                ))}
              </div>
            </div>

            <div className="form-group">
              <label>Ghi chú địa điểm (Notes)</label>
              <textarea
                rows="2"
                placeholder="Ghi chú về giờ mở cửa, số điện thoại, kinh nghiệm..."
                value={notes}
                onChange={e => setNotes(e.target.value)}
              />
            </div>

            <button className="primary-btn full-width" onClick={handleSave}>
              Xác nhận Lưu Điểm Ưa Thích
            </button>
          </div>
        )}

        {/* List of favorites */}
        <div className="fav-list-scroll">
          {favorites.length === 0 ? (
            <div className="empty-fav-box">
              <Bookmark size={32} className="text-muted" />
              <span>Chưa có điểm ưa thích nào. Hãy thêm các địa điểm bạn thường lui tới!</span>
            </div>
          ) : (
            favorites.map((fav) => (
              <div key={fav.id} className="fav-item-card">
                <div className="fav-icon-wrapper" style={{ backgroundColor: `${fav.color}22`, borderColor: fav.color }}>
                  {renderIcon(fav.icon, fav.color)}
                </div>

                <div className="fav-content">
                  <div className="fav-name-row">
                    <span className="fav-name">{fav.name}</span>
                    <span className="fav-cat-tag">{fav.category}</span>
                  </div>
                  <span className="fav-coords">{fav.lat.toFixed(5)}, {fav.lng.toFixed(5)}</span>
                  {fav.notes && <p className="fav-note-text">{fav.notes}</p>}
                </div>

                <div className="fav-actions">
                  <button
                    className="fav-btn view"
                    onClick={() => { onSelectFavorite(fav); onClose(); }}
                    title="Xem trên bản đồ"
                  >
                    <MapPin size={16} />
                  </button>
                  <button
                    className="fav-btn nav"
                    onClick={() => { onNavigateToFavorite(fav); onClose(); }}
                    title="Dẫn đường tới đây"
                  >
                    <Navigation size={16} />
                  </button>
                  <button
                    className="fav-btn del"
                    onClick={() => onDeleteFavorite(fav.id)}
                    title="Xóa điểm này"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

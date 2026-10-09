import React from "react";
import { X, Layers, Eye, Mountain, Sliders, Check, Anchor } from "lucide-react";
import { MAP_STYLES, OVERLAYS } from "../constants/mapStyles.js";

export function LayersModal({
  isOpen,
  onClose,
  currentStyleId,
  onSelectStyle,
  hillshadeEnabled,
  onToggleHillshade,
  hillshadeOpacity,
  onChangeHillshadeOpacity,
  satelliteOverlayEnabled,
  onToggleSatelliteOverlay,
  satelliteOpacity,
  onChangeSatelliteOpacity,
  seamarksEnabled,
  onToggleSeamarks
}) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title-row">
            <Layers size={22} className="text-cyan" />
            <div>
              <h3>Lớp Bản đồ & Phong cách Hiển thị</h3>
              <p className="modal-subtitle">Tùy biến bản đồ OsmAnd theo từng mục đích di chuyển</p>
            </div>
          </div>
          <button className="modal-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="layers-modal-body">
          {/* Section 1: Phong cách bản đồ (Map Styles) */}
          <div className="layer-section">
            <h4 className="section-title">Phong cách Bản đồ (Map Style)</h4>
            <div className="style-grid">
              {MAP_STYLES.map((style) => {
                const isSelected = style.id === currentStyleId;
                return (
                  <div
                    key={style.id}
                    className={`style-card ${isSelected ? "selected" : ""}`}
                    onClick={() => onSelectStyle(style.id)}
                  >
                    <div className="style-header">
                      <span className="style-name">{style.name}</span>
                      {isSelected && <Check size={16} className="text-emerald" />}
                    </div>
                    <p className="style-desc">{style.description}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Section 2: Lớp phủ địa hình & Bóng đổ (Contour & Hillshade) */}
          <div className="layer-section">
            <h4 className="section-title">Lớp phủ Địa hình & Bóng đổ (Hillshade)</h4>
            <div className="overlay-toggle-card">
              <div className="overlay-toggle-row">
                <div className="overlay-info">
                  <div className="toggle-label-row">
                    <Mountain size={18} className="text-amber" />
                    <span className="font-semibold">Bóng đổ sườn núi 3D (Hillshade)</span>
                  </div>
                  <p className="sub-hint">Thể hiện độ dốc và thung lũng (phù hợp chạy trail, leo núi)</p>
                </div>
                <label className="switch">
                  <input
                    type="checkbox"
                    checked={hillshadeEnabled}
                    onChange={e => onToggleHillshade(e.target.checked)}
                  />
                  <span className="slider round"></span>
                </label>
              </div>

              {hillshadeEnabled && (
                <div className="opacity-slider-box">
                  <div className="opacity-label-row">
                    <span>Độ trong suốt bóng đổ (Relief Opacity)</span>
                    <span className="opacity-val">{Math.round(hillshadeOpacity * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min="0.1"
                    max="1.0"
                    step="0.05"
                    value={hillshadeOpacity}
                    onChange={e => onChangeHillshadeOpacity(parseFloat(e.target.value))}
                    className="range-input"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Section 3: Xếp chồng lớp bản đồ (Overlay / Underlay) */}
          <div className="layer-section">
            <h4 className="section-title">Xếp chồng lớp bản đồ (Overlay / Underlay)</h4>
            <div className="overlay-toggle-card">
              <div className="overlay-toggle-row">
                <div className="overlay-info">
                  <div className="toggle-label-row">
                    <Sliders size={18} className="text-emerald" />
                    <span className="font-semibold">Phủ thêm lớp Nhãn địa danh & Tên đường</span>
                  </div>
                  <p className="sub-hint">Lớp chữ nổi cao độ hiển thị rõ ràng trên nền bản đồ tối hoặc ảnh vệ tinh</p>
                </div>
                <label className="switch">
                  <input
                    type="checkbox"
                    checked={satelliteOverlayEnabled}
                    onChange={e => onToggleSatelliteOverlay(e.target.checked)}
                  />
                  <span className="slider round"></span>
                </label>
              </div>

              {satelliteOverlayEnabled && (
                <div className="opacity-slider-box">
                  <div className="opacity-label-row">
                    <span>Độ mờ đục lớp nhãn (Opacity)</span>
                    <span className="opacity-val">{Math.round(satelliteOpacity * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min="0.1"
                    max="1.0"
                    step="0.05"
                    value={satelliteOpacity}
                    onChange={e => onChangeSatelliteOpacity(parseFloat(e.target.value))}
                    className="range-input"
                  />
                </div>
              )}
            </div>

            {/* Hải đồ hàng hải OpenSeaMap */}
            <div className="overlay-toggle-card" style={{ marginTop: "10px" }}>
              <div className="overlay-toggle-row">
                <div className="overlay-info">
                  <div className="toggle-label-row">
                    <Anchor size={18} className="text-cyan" />
                    <span className="font-semibold">Hải đồ Hàng hải (OpenSeaMap)</span>
                  </div>
                  <p className="sub-hint">Phao tiêu, luồng lạch, ngọn hải đăng, đá ngầm & cảng biển</p>
                </div>
                <label className="switch">
                  <input
                    type="checkbox"
                    checked={seamarksEnabled}
                    onChange={e => onToggleSeamarks(e.target.checked)}
                  />
                  <span className="slider round"></span>
                </label>
              </div>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="primary-btn full-width" onClick={onClose}>
            Áp dụng và Đóng
          </button>
        </div>
      </div>
    </div>
  );
}

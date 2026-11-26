import React from "react";
import { 
  X, 
  Settings, 
  Car, 
  Bike, 
  Activity, 
  Footprints, 
  ShieldAlert, 
  Anchor 
} from "lucide-react";
import { VEHICLE_PROFILES } from "../constants/mapStyles.js";

export function SettingsModal({
  isOpen,
  onClose,
  vehicleProfile,
  onChangeVehicleProfile,
  avoidOptions,
  onChangeAvoidOptions,
  voiceEnabled,
  onToggleVoice,
  speedLimitAlertEnabled,
  onToggleSpeedLimitAlert,
  cameraAlertEnabled,
  onToggleCameraAlert,
  cartoApiKey,
  onChangeCartoApiKey
}) {
  if (!isOpen) return null;

  const getProfileIcon = (id) => {
    switch (id) {
      case "car": return <Car size={20} />;
      case "motorbike": return <Bike size={20} />;
      case "bicycle": return <Activity size={20} />;
      case "walking": return <Footprints size={20} />;
      case "offroad": return <ShieldAlert size={20} />;
      case "boat": return <Anchor size={20} />;
      default: return <Car size={20} />;
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="modal-header">
          <div className="modal-title-row">
            <Settings size={22} className="text-cyan" />
            <div>
              <h3>Cấu hình Phương tiện & Dẫn đường</h3>
              <p className="modal-subtitle">Tùy biến hồ sơ định tuyến xe, thông số tránh đường và cảnh báo</p>
            </div>
          </div>
          <button className="modal-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="settings-modal-body">
          {/* Section 1: Hồ sơ phương tiện (Profiles) */}
          <div className="settings-section">
            <h4 className="section-title">Hồ sơ Phương tiện (Profiles)</h4>
            <div className="profile-selector-grid">
              {VEHICLE_PROFILES.map((prof) => {
                const isSelected = prof.id === vehicleProfile;
                return (
                  <div
                    key={prof.id}
                    className={`profile-card ${isSelected ? "selected" : ""}`}
                    onClick={() => onChangeVehicleProfile(prof.id)}
                  >
                    <div className="profile-icon" style={{ color: prof.color }}>
                      {getProfileIcon(prof.id)}
                    </div>
                    <span className="profile-name">{prof.name}</span>
                    <span className="profile-sub">{prof.speed} km/h TB</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Section 2: Tùy chỉnh thông số tránh đường */}
          <div className="settings-section">
            <h4 className="section-title">Thông số Tránh đường (Avoid Roads)</h4>
            <div className="avoid-switches-list">
              <div className="avoid-switch-row">
                <div className="avoid-info">
                  <span className="font-semibold">Tránh đường cao tốc (Highways)</span>
                  <span className="sub-hint">Ưu tiên đi quốc lộ, tỉnh lộ thông thường</span>
                </div>
                <label className="switch">
                  <input
                    type="checkbox"
                    checked={avoidOptions.avoidHighways}
                    onChange={e => onChangeAvoidOptions({ ...avoidOptions, avoidHighways: e.target.checked })}
                  />
                  <span className="slider round"></span>
                </label>
              </div>

              <div className="avoid-switch-row">
                <div className="avoid-info">
                  <span className="font-semibold">Tránh trạm thu phí (Toll booths)</span>
                  <span className="sub-hint">Tìm đường tránh các trạm BOT thu phí cầu đường</span>
                </div>
                <label className="switch">
                  <input
                    type="checkbox"
                    checked={avoidOptions.avoidTolls}
                    onChange={e => onChangeAvoidOptions({ ...avoidOptions, avoidTolls: e.target.checked })}
                  />
                  <span className="slider round"></span>
                </label>
              </div>

              <div className="avoid-switch-row">
                <div className="avoid-info">
                  <span className="font-semibold">Tránh bến phà (Ferries)</span>
                  <span className="sub-hint">Tránh lộ trình phải qua các chuyến phà vượt sông</span>
                </div>
                <label className="switch">
                  <input
                    type="checkbox"
                    checked={avoidOptions.avoidFerries}
                    onChange={e => onChangeAvoidOptions({ ...avoidOptions, avoidFerries: e.target.checked })}
                  />
                  <span className="slider round"></span>
                </label>
              </div>

              <div className="avoid-switch-row">
                <div className="avoid-info">
                  <span className="font-semibold">Tránh đường xấu / đường đất (Unpaved)</span>
                  <span className="sub-hint">Ưu tiên đường nhựa asphalt, tránh đường sỏi đá ghồ ghề</span>
                </div>
                <label className="switch">
                  <input
                    type="checkbox"
                    checked={avoidOptions.avoidUnpaved}
                    onChange={e => onChangeAvoidOptions({ ...avoidOptions, avoidUnpaved: e.target.checked })}
                  />
                  <span className="slider round"></span>
                </label>
              </div>
            </div>
          </div>

          {/* Section 3: Cảnh báo an toàn (Safety alerts) */}
          <div className="settings-section">
            <h4 className="section-title">Cảnh báo An toàn & Giọng nói</h4>
            <div className="avoid-switches-list">
              <div className="avoid-switch-row">
                <div className="avoid-info">
                  <span className="font-semibold">Cảnh báo camera phạt nguội</span>
                  <span className="sub-hint">Báo trước camera tốc độ và camera phạt nguội ngã tư</span>
                </div>
                <label className="switch">
                  <input
                    type="checkbox"
                    checked={cameraAlertEnabled}
                    onChange={e => onToggleCameraAlert(e.target.checked)}
                  />
                  <span className="slider round"></span>
                </label>
              </div>

              <div className="avoid-switch-row">
                <div className="avoid-info">
                  <span className="font-semibold">Cảnh báo chạy quá tốc độ</span>
                  <span className="sub-hint">Nhấp nháy đỏ và phát âm thanh cảnh báo khi vượt giới hạn</span>
                </div>
                <label className="switch">
                  <input
                    type="checkbox"
                    checked={speedLimitAlertEnabled}
                    onChange={e => onToggleSpeedLimitAlert(e.target.checked)}
                  />
                  <span className="slider round"></span>
                </label>
              </div>

              <div className="avoid-switch-row">
                <div className="avoid-info">
                  <span className="font-semibold">Chỉ dẫn giọng nói tiếng Việt (TTS)</span>
                  <span className="sub-hint">Tự động phát âm thanh thông báo trước mỗi ngã rẽ</span>
                </div>
                <label className="switch">
                  <input
                    type="checkbox"
                    checked={voiceEnabled}
                    onChange={e => onToggleVoice(e.target.checked)}
                  />
                  <span className="slider round"></span>
                </label>
              </div>
            </div>
          </div>

          {/* Section 4: Cấu hình Khóa API (Map API Key) */}
          <div className="settings-section">
            <h4 className="section-title">Khóa API Bản đồ (Map API Key)</h4>
            <div className="api-config-card">
              <p className="sub-hint" style={{ marginBottom: "8px" }}>
                💡 <b>Mẹo:</b> Các kiểu bản đồ như <b>OpenStreetMap Bản địa</b>, <b>Esri Streets</b>, <b>CyclOSM</b>, <b>Bản đồ Địa hình</b> và <b>Ảnh Vệ tinh</b> là <b>hoàn toàn miễn phí 100%</b> và không cần bất kỳ API key nào!
              </p>
              <div className="form-group">
                <label>CARTO Basemaps API Key (Tùy chọn):</label>
                <div style={{ display: "flex", gap: "8px", marginTop: "4px" }}>
                  <input
                    type="text"
                    placeholder="Dán mã API key nếu dùng CARTO..."
                    value={cartoApiKey || ""}
                    onChange={e => onChangeCartoApiKey(e.target.value)}
                    style={{ flex: 1 }}
                  />
                </div>
                <span className="sub-hint" style={{ marginTop: "4px" }}>
                  Lấy API key miễn phí tại: <a href="https://carto.com/basemaps/apikey" target="_blank" rel="noreferrer" style={{ color: "#38bdf8" }}>carto.com/basemaps/apikey</a>
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="primary-btn full-width" onClick={onClose}>
            Lưu cài đặt và Đóng
          </button>
        </div>
      </div>
    </div>
  );
}

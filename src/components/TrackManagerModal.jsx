import React, { useState } from "react";
import { 
  X, 
  Upload, 
  Compass, 
  Mountain, 
  MapPin, 
  Navigation, 
  ArrowUpRight, 
  ArrowDownRight, 
  Clock, 
  Check, 
  FileText 
} from "lucide-react";
import { SAMPLE_GPX_TRACKS } from "../data/vietnamGeoData.js";
import { ElevationChart } from "./ElevationChart.jsx";
import { GPXService } from "../services/gpxService.js";

export function TrackManagerModal({
  isOpen,
  onClose,
  activeTrack,
  onSelectTrack,
  onStartFollowTrack,
  onHoverTrackCoord
}) {
  const [selectedTrack, setSelectedTrack] = useState(activeTrack || SAMPLE_GPX_TRACKS[0]);
  const [customTracks, setCustomTracks] = useState([]);
  const [uploadError, setUploadError] = useState("");

  if (!isOpen) return null;

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const text = event.target.result;
        const parsed = GPXService.parseGPX(text);
        if (parsed.coordinates.length < 2) {
          setUploadError("File GPX không chứa đủ điểm tọa độ hợp lệ.");
          return;
        }

        const newTrack = {
          id: `custom-${Date.now()}`,
          name: parsed.name || file.name.replace(".gpx", ""),
          category: "custom",
          description: "Track GPX nhập từ thiết bị của bạn",
          distanceKm: parsed.distanceKm,
          elevationGainM: parsed.elevationGainM,
          elevationLossM: parsed.elevationLossM,
          maxElevationM: parsed.maxElevationM,
          minElevationM: parsed.minElevationM,
          difficulty: "Tùy biến",
          estimatedTime: `${Math.round((parsed.distanceKm / 35) * 60)} phút`,
          coordinates: parsed.coordinates
        };

        setCustomTracks(prev => [newTrack, ...prev]);
        setSelectedTrack(newTrack);
        setUploadError("");
      } catch (err) {
        setUploadError("Không thể phân tích file GPX. Vui lòng kiểm tra định dạng.");
      }
    };
    reader.readAsText(file);
  };

  const allTracks = [...customTracks, ...SAMPLE_GPX_TRACKS];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card wide-modal" onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="modal-header">
          <div className="modal-title-row">
            <Compass size={24} className="text-amber" />
            <div>
              <h3>Quản lý Track GPX & Phân tích Lộ trình</h3>
              <p className="modal-subtitle">Nạp file GPX hoặc chọn các cung phượt & trekking đẹp nhất Việt Nam</p>
            </div>
          </div>
          <button className="modal-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* Upload Button bar */}
        <div className="track-upload-bar">
          <label className="upload-btn-label">
            <Upload size={18} />
            <span>Nạp file GPX từ máy (.gpx)</span>
            <input type="file" accept=".gpx,application/gpx+xml" onChange={handleFileUpload} style={{ display: "none" }} />
          </label>
          <span className="upload-note">Hỗ trợ track xuất từ OsmAnd, Garmin, Strava, Wikiloc</span>
        </div>

        {uploadError && (
          <div className="upload-error-alert">
            <span>{uploadError}</span>
          </div>
        )}

        <div className="track-modal-layout">
          {/* Left Column: Track List */}
          <div className="track-list-col">
            <h4 className="col-title">Danh sách Tuyến đường GPX</h4>
            <div className="track-items-scroll">
              {allTracks.map((track) => {
                const isSelected = selectedTrack?.id === track.id;
                return (
                  <div
                    key={track.id}
                    className={`track-card-item ${isSelected ? "selected" : ""}`}
                    onClick={() => {
                      setSelectedTrack(track);
                      onSelectTrack(track);
                    }}
                  >
                    <div className="track-header-row">
                      <span className="track-name">{track.name}</span>
                      {isSelected && <Check size={16} className="text-emerald" />}
                    </div>
                    <div className="track-meta-row">
                      <span>{track.distanceKm} km</span>
                      <span>•</span>
                      <span>{track.estimatedTime}</span>
                      <span>•</span>
                      <span className="difficulty-tag">{track.difficulty}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Track Details & Elevation Chart */}
          <div className="track-detail-col">
            {selectedTrack ? (
              <div className="track-detail-content">
                <div className="track-title-card">
                  <h4>{selectedTrack.name}</h4>
                  <p>{selectedTrack.description}</p>
                </div>

                <div className="track-stats-grid">
                  <div className="stat-box">
                    <span className="stat-label">Tổng cự ly</span>
                    <span className="stat-value">{selectedTrack.distanceKm} km</span>
                  </div>
                  <div className="stat-box">
                    <span className="stat-label">Thời gian ước tính</span>
                    <span className="stat-value">{selectedTrack.estimatedTime}</span>
                  </div>
                  <div className="stat-box">
                    <span className="stat-label">Độ cao tối đa</span>
                    <span className="stat-value">{selectedTrack.maxElevationM} m</span>
                  </div>
                  <div className="stat-box">
                    <span className="stat-label">Độ cao tối thiểu</span>
                    <span className="stat-value">{selectedTrack.minElevationM} m</span>
                  </div>
                </div>

                {/* Elevation Profile Chart */}
                <div className="elevation-section">
                  <div className="section-title-row">
                    <Mountain size={18} className="text-emerald" />
                    <span className="font-semibold">Biểu đồ Mặt cắt Độ cao & Địa hình</span>
                  </div>
                  <ElevationChart
                    data={selectedTrack.coordinates}
                    onHoverCoord={onHoverTrackCoord}
                  />
                </div>

                <div className="track-action-footer">
                  <button
                    className="primary-btn follow-track-btn"
                    onClick={() => {
                      onStartFollowTrack(selectedTrack);
                      onClose();
                    }}
                  >
                    <Navigation size={18} />
                    <span>Nạp và Chạy theo Track này (Follow Track)</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="no-track-selected">
                <span>Chọn một track để xem phân tích chi tiết</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

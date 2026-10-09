import React from "react";
import { 
  X, 
  MapPin, 
  Plus, 
  Trash2, 
  Download, 
  Navigation, 
  RotateCw, 
  Undo2, 
  CheckCircle,
  HelpCircle
} from "lucide-react";
import { GPXService } from "../services/gpxService.js";

export function RoutePlannerModal({
  isOpen,
  onClose,
  planPoints,
  onRemovePoint,
  onClearPoints,
  onReversePoints,
  onStartNavigatePlannedRoute
}) {
  if (!isOpen) return null;

  // Tính tổng cự ly vẽ đường
  let totalKm = 0;
  for (let i = 1; i < planPoints.length; i++) {
    totalKm += GPXService.getHaversineKm(
      [planPoints[i - 1].lat, planPoints[i - 1].lng],
      [planPoints[i].lat, planPoints[i].lng]
    );
  }

  const handleExportGPX = () => {
    if (planPoints.length < 2) return;
    const gpxStr = GPXService.exportToGPX("Lo_trinh_ve_OsmAnd", planPoints, {
      desc: `Lộ trình vẽ thủ công, cự ly ${totalKm.toFixed(2)} km`
    });
    GPXService.downloadGPXFile(`OsmAnd_Planned_${Date.now()}`, gpxStr);
  };

  return (
    <div className="planner-sheet-overlay">
      <div className="planner-sheet-card">
        {/* Header */}
        <div className="planner-header">
          <div className="planner-title-row">
            <MapPin size={20} className="text-emerald" />
            <div>
              <h4>Công cụ Lên kế hoạch Tuyến đường (Plan Route)</h4>
              <p className="planner-subtitle">Chạm trực tiếp vào bản đồ để nối các mốc lộ trình</p>
            </div>
          </div>
          <button className="modal-close-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        {/* Stats bar */}
        <div className="planner-summary-bar">
          <div className="summary-item">
            <span className="summary-val">{planPoints.length}</span>
            <span className="summary-lbl">Điểm mốc</span>
          </div>
          <div className="summary-divider"></div>
          <div className="summary-item">
            <span className="summary-val">{totalKm.toFixed(2)} km</span>
            <span className="summary-lbl">Tổng cự ly</span>
          </div>
          <div className="summary-divider"></div>
          <div className="summary-item">
            <span className="summary-val">{Math.max(5, Math.round((totalKm / 35) * 60))} ph</span>
            <span className="summary-lbl">Dự kiến xe</span>
          </div>
        </div>

        {/* List of waypoints */}
        <div className="planner-points-list">
          {planPoints.length === 0 ? (
            <div className="planner-empty-hint">
              <HelpCircle size={28} className="text-muted" />
              <span>Chưa có điểm nào. Hãy chạm vào màn hình bản đồ để tạo điểm Waypoint đầu tiên!</span>
            </div>
          ) : (
            planPoints.map((pt, idx) => (
              <div key={idx} className="planner-point-item">
                <div className="point-badge">#{idx + 1}</div>
                <div className="point-coord-info">
                  <span className="point-coord-text">
                    {pt.lat.toFixed(5)}, {pt.lng.toFixed(5)}
                  </span>
                  {idx > 0 && (
                    <span className="point-seg-dist">
                      +{GPXService.getHaversineKm([planPoints[idx - 1].lat, planPoints[idx - 1].lng], [pt.lat, pt.lng]).toFixed(2)} km
                    </span>
                  )}
                </div>
                <button 
                  className="point-del-btn" 
                  onClick={() => onRemovePoint(idx)}
                  title="Xóa điểm này"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Action buttons */}
        <div className="planner-actions-grid">
          <button 
            className="planner-tool-btn" 
            disabled={planPoints.length < 2}
            onClick={onReversePoints}
            title="Đảo ngược thứ tự điểm đi và về"
          >
            <RotateCw size={16} />
            <span>Đảo ngược</span>
          </button>

          <button 
            className="planner-tool-btn" 
            disabled={planPoints.length === 0}
            onClick={onClearPoints}
            title="Xóa tất cả các điểm"
          >
            <Trash2 size={16} />
            <span>Xóa hết</span>
          </button>

          <button 
            className="planner-tool-btn" 
            disabled={planPoints.length < 2}
            onClick={handleExportGPX}
            title="Xuất file GPX lưu vào điện thoại"
          >
            <Download size={16} />
            <span>Xuất GPX</span>
          </button>

          <button 
            className="planner-start-btn" 
            disabled={planPoints.length < 2}
            onClick={() => {
              onStartNavigatePlannedRoute();
              onClose();
            }}
          >
            <Navigation size={18} />
            <span>Dẫn đường theo Lộ trình</span>
          </button>
        </div>
      </div>
    </div>
  );
}

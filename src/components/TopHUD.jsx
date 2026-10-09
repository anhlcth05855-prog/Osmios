import React from "react";
import { 
  ArrowUp, 
  ArrowUpRight, 
  ArrowUpLeft, 
  CornerUpRight, 
  CornerUpLeft, 
  RotateCcw, 
  Flag, 
  Volume2, 
  VolumeX, 
  X, 
  Camera, 
  AlertTriangle,
  Play,
  Pause
} from "lucide-react";

export function TopHUD({
  currentStep,
  nextStep,
  distanceToTurnM,
  etaTime,
  remainingTimeMin,
  remainingDistanceKm,
  speedLimit,
  isMuted,
  onToggleMute,
  onRepeatVoice,
  onStopNavigation,
  isSimulating,
  onToggleSimulation,
  activeCamera
}) {
  const getTurnIcon = (modifier, type) => {
    if (type === "arrive") return <Flag size={32} className="text-emerald" />;
    if (type === "roundabout") return <RotateCcw size={32} className="text-cyan" />;

    switch (modifier) {
      case "right":
        return <CornerUpRight size={32} className="text-amber" />;
      case "left":
        return <CornerUpLeft size={32} className="text-amber" />;
      case "slight right":
        return <ArrowUpRight size={32} className="text-amber" />;
      case "slight left":
        return <ArrowUpLeft size={32} className="text-amber" />;
      case "sharp right":
        return <CornerUpRight size={32} strokeWidth={3} className="text-rose" />;
      case "sharp left":
        return <CornerUpLeft size={32} strokeWidth={3} className="text-rose" />;
      case "uturn":
        return <RotateCcw size={32} className="text-rose" />;
      default:
        return <ArrowUp size={32} className="text-emerald" />;
    }
  };

  const formatDistance = (m) => {
    if (m === undefined || m === null) return "0 m";
    if (m < 1000) return `${Math.round(m)} m`;
    return `${(m / 1000).toFixed(1)} km`;
  };

  return (
    <div className="top-hud-container">
      {/* Cảnh báo camera phạt nguội / tốc độ nổi bật nếu có */}
      {activeCamera && (
        <div className="camera-alert-bar animate-pulse">
          <Camera size={18} className="text-rose" />
          <span>{activeCamera.type} - Giới hạn {activeCamera.speedLimit} km/h ({activeCamera.road})</span>
        </div>
      )}

      {/* Main HUD Banner */}
      <div className="hud-banner">
        <div className="hud-turn-icon-box">
          {getTurnIcon(currentStep?.modifier, currentStep?.type)}
        </div>

        <div className="hud-instruction-content">
          <div className="hud-distance-row">
            <span className="hud-turn-distance">{formatDistance(distanceToTurnM)}</span>
            {speedLimit && (
              <div className="hud-speed-limit-badge" title="Giới hạn tốc độ">
                <span>{speedLimit}</span>
              </div>
            )}
          </div>
          <div className="hud-street-name">
            {currentStep?.street || currentStep?.instruction || "Đang tính toán tuyến đường..."}
          </div>
          {nextStep && (
            <div className="hud-next-step-hint">
              <span>Sau đó: {nextStep.instruction}</span>
            </div>
          )}
        </div>

        <div className="hud-actions-box">
          <button 
            className={`hud-icon-btn ${isMuted ? "muted" : ""}`} 
            onClick={onToggleMute}
            title={isMuted ? "Bật âm thanh" : "Tắt âm thanh"}
          >
            {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
          </button>
          
          <button 
            className="hud-icon-btn" 
            onClick={onRepeatVoice}
            title="Đọc lại chỉ dẫn giọng nói"
          >
            <Volume2 size={20} className="pulse-icon" />
          </button>

          <button 
            className="hud-icon-btn exit-btn" 
            onClick={onStopNavigation}
            title="Dừng dẫn đường"
          >
            <X size={20} />
          </button>
        </div>
      </div>

      {/* Sub Info Bar: ETA, Thời gian còn lại, Khoảng cách & nút Mô phỏng */}
      <div className="hud-sub-bar">
        <div className="hud-trip-metrics">
          <div className="metric-item">
            <span className="metric-val">{etaTime || "--:--"}</span>
            <span className="metric-label">Dự kiến</span>
          </div>
          <div className="metric-divider"></div>
          <div className="metric-item">
            <span className="metric-val">{remainingTimeMin || 0} ph</span>
            <span className="metric-label">Thời gian</span>
          </div>
          <div className="metric-divider"></div>
          <div className="metric-item">
            <span className="metric-val">{remainingDistanceKm || 0} km</span>
            <span className="metric-label">Còn lại</span>
          </div>
        </div>

        <button 
          className={`simulation-toggle-btn ${isSimulating ? "active" : ""}`}
          onClick={onToggleSimulation}
          title="Chạy mô phỏng di chuyển thực tế"
        >
          {isSimulating ? <Pause size={15} /> : <Play size={15} />}
          <span>{isSimulating ? "Tạm dừng" : "Mô phỏng xe"}</span>
        </button>
      </div>
    </div>
  );
}

import React from "react";
import { AlertCircle, Mountain } from "lucide-react";

export function Speedometer({ currentSpeed = 0, speedLimit = 50, altitude = 15, alertEnabled = true }) {
  const isOverSpeed = Boolean(alertEnabled && speedLimit && currentSpeed > speedLimit);

  return (
    <div className={`speedometer-widget ${isOverSpeed ? "speed-warning animate-bounce-subtle" : ""}`}>
      {/* Vòng tròn giới hạn tốc độ chuẩn biển báo Việt Nam */}
      {speedLimit && (
        <div className={`speed-limit-sign ${isOverSpeed ? "border-pulse-danger" : ""}`}>
          <div className="limit-inner">
            <span className="limit-number">{speedLimit}</span>
          </div>
        </div>
      )}

      {/* Hiển thị tốc độ hiện tại */}
      <div className="speed-reading-box">
        <div className="speed-value-row">
          <span className="speed-number">{Math.round(currentSpeed)}</span>
          <span className="speed-unit">km/h</span>
        </div>
        <div className="speed-alt-row">
          <Mountain size={11} className="text-muted" />
          <span>{Math.round(altitude)}m</span>
        </div>
      </div>

      {isOverSpeed && (
        <div className="overspeed-badge">
          <AlertCircle size={12} />
          <span>Quá tốc độ!</span>
        </div>
      )}
    </div>
  );
}

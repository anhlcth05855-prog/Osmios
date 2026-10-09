import React, { useState, useEffect } from "react";
import { Circle, Square, Play, Pause, Download, Trash2, Clock, Navigation, Gauge } from "lucide-react";
import { GPXService } from "../services/gpxService.js";

export function TripRecorder({ isRecording, onToggleRecord, recordedPoints, onClearPoints }) {
  const [seconds, setSeconds] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    let interval = null;
    if (isRecording && !isPaused) {
      interval = setInterval(() => {
        setSeconds((s) => s + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRecording, isPaused]);

  // Tính toán khoảng cách từ các điểm đã ghi
  let distanceKm = 0;
  for (let i = 1; i < recordedPoints.length; i++) {
    distanceKm += GPXService.getHaversineKm(
      [recordedPoints[i - 1].lat, recordedPoints[i - 1].lng],
      [recordedPoints[i].lat, recordedPoints[i].lng]
    );
  }

  const avgSpeed = seconds > 0 ? ((distanceKm / (seconds / 3600)) || 0).toFixed(1) : "0.0";

  const formatTimer = (totalSec) => {
    const hrs = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    return `${hrs > 0 ? `${hrs}:` : ""}${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleExport = () => {
    if (recordedPoints.length === 0) return;
    const gpxStr = GPXService.exportToGPX("Hanh_trinh_OsmAnd", recordedPoints, {
      desc: `Ghi lại ${formatTimer(seconds)}, cự ly ${distanceKm.toFixed(2)} km`
    });
    GPXService.downloadGPXFile(`OsmAnd_Track_${Date.now()}`, gpxStr);
  };

  if (!isRecording && recordedPoints.length === 0) {
    return (
      <button 
        className="record-pill-start-btn" 
        onClick={() => { setSeconds(0); onToggleRecord(true); }}
        title="Bắt đầu ghi lại hành trình GPS (file GPX)"
      >
        <span className="rec-dot"></span>
        <span>REC GPX</span>
      </button>
    );
  }

  return (
    <div className="trip-recorder-bar">
      <div className="recorder-status">
        <span className={`rec-dot ${isRecording && !isPaused ? "blinking" : "paused"}`}></span>
        <span className="rec-title">{isRecording ? "ĐANG GHI TRACK" : "ĐÃ DỪNG"}</span>
        <span className="rec-timer">{formatTimer(seconds)}</span>
      </div>

      <div className="recorder-metrics">
        <div className="metric-box">
          <Navigation size={13} className="text-cyan" />
          <span>{distanceKm.toFixed(2)} km</span>
        </div>
        <div className="metric-box">
          <Gauge size={13} className="text-amber" />
          <span>{avgSpeed} km/h TB</span>
        </div>
        <div className="metric-box">
          <span>{recordedPoints.length} điểm</span>
        </div>
      </div>

      <div className="recorder-actions">
        {isRecording ? (
          <>
            <button 
              className="rec-action-btn"
              onClick={() => setIsPaused(!isPaused)}
              title={isPaused ? "Tiếp tục ghi" : "Tạm dừng"}
            >
              {isPaused ? <Play size={16} /> : <Pause size={16} />}
            </button>
            <button 
              className="rec-action-btn stop"
              onClick={() => { onToggleRecord(false); }}
              title="Dừng ghi hành trình"
            >
              <Square size={16} />
            </button>
          </>
        ) : (
          <>
            <button 
              className="rec-action-btn success"
              onClick={handleExport}
              title="Xuất và tải file GPX"
            >
              <Download size={16} />
              <span>Xuất GPX</span>
            </button>
            <button 
              className="rec-action-btn trash"
              onClick={() => { setSeconds(0); onClearPoints(); }}
              title="Xóa bản ghi"
            >
              <Trash2 size={16} />
            </button>
          </>
        )}
      </div>
    </div>
  );
}

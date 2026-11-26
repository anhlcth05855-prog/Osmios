import React from "react";
import { 
  Navigation, 
  Bookmark, 
  X, 
  MapPin, 
  Car, 
  Bike, 
  Activity, 
  Footprints, 
  ShieldAlert, 
  Anchor 
} from "lucide-react";
import { GPXService } from "../services/gpxService.js";

export function BottomDestinationSheet({
  destination,
  userLocation,
  onStartNavigation,
  onAddToFavorites,
  onClose,
  vehicleProfile,
  onSelectProfile
}) {
  if (!destination) return null;

  const userCoord = userLocation || [21.028511, 105.854167];
  const destCoord = [destination.lat, destination.lng];
  const distanceKm = +(GPXService.getHaversineKm(userCoord, destCoord) * 1.3).toFixed(1);

  // Tính thời gian cho các loại phương tiện
  const times = {
    car: Math.max(2, Math.round((distanceKm / 50) * 60)),
    motorbike: Math.max(2, Math.round((distanceKm / 40) * 60)),
    bicycle: Math.max(5, Math.round((distanceKm / 16) * 60)),
    walking: Math.max(10, Math.round((distanceKm / 4.8) * 60)),
    offroad: Math.max(3, Math.round((distanceKm / 30) * 60)),
    boat: Math.max(4, Math.round((distanceKm / 22) * 60))
  };

  const formatMins = (mins) => {
    if (mins < 60) return `${mins} ph`;
    const hrs = Math.floor(mins / 60);
    const m = mins % 60;
    return `${hrs}h ${m}p`;
  };

  return (
    <div className="dest-sheet-wrapper animate-slide-up">
      <div className="dest-sheet-card">
        {/* Header */}
        <div className="dest-header-row">
          <div className="dest-pin-icon-wrap">
            <MapPin size={22} className="text-rose" />
          </div>
          <div className="dest-info-col">
            <h4 className="dest-title">{destination.name || "Vị trí đã chọn"}</h4>
            <span className="dest-coords-sub">
              {destination.address || `Tọa độ: ${destination.lat.toFixed(5)}, ${destination.lng.toFixed(5)}`}
            </span>
          </div>
          <button className="dest-close-btn" onClick={onClose} title="Đóng">
            <X size={18} />
          </button>
        </div>

        {/* Distance and Vehicle Profile selector pills */}
        <div className="dest-profiles-scroll">
          <div className="dest-distance-pill">
            <span className="dist-num">{distanceKm}</span>
            <span className="dist-unit">km</span>
          </div>

          <button 
            className={`dest-profile-pill ${vehicleProfile === "motorbike" ? "active" : ""}`}
            onClick={() => onSelectProfile("motorbike")}
          >
            <Bike size={16} />
            <span>{formatMins(times.motorbike)}</span>
          </button>

          <button 
            className={`dest-profile-pill ${vehicleProfile === "car" ? "active" : ""}`}
            onClick={() => onSelectProfile("car")}
          >
            <Car size={16} />
            <span>{formatMins(times.car)}</span>
          </button>

          <button 
            className={`dest-profile-pill ${vehicleProfile === "bicycle" ? "active" : ""}`}
            onClick={() => onSelectProfile("bicycle")}
          >
            <Activity size={16} />
            <span>{formatMins(times.bicycle)}</span>
          </button>

          <button 
            className={`dest-profile-pill ${vehicleProfile === "walking" ? "active" : ""}`}
            onClick={() => onSelectProfile("walking")}
          >
            <Footprints size={16} />
            <span>{formatMins(times.walking)}</span>
          </button>

          <button 
            className={`dest-profile-pill ${vehicleProfile === "offroad" ? "active" : ""}`}
            onClick={() => onSelectProfile("offroad")}
          >
            <ShieldAlert size={16} />
            <span>{formatMins(times.offroad)}</span>
          </button>

          <button 
            className={`dest-profile-pill ${vehicleProfile === "boat" ? "active" : ""}`}
            onClick={() => onSelectProfile("boat")}
          >
            <Anchor size={16} />
            <span>{formatMins(times.boat)}</span>
          </button>
        </div>

        {/* Action Buttons */}
        <div className="dest-actions-row">
          <button 
            className="dest-fav-btn" 
            onClick={() => onAddToFavorites(destination)}
            title="Lưu vào mục ưa thích"
          >
            <Bookmark size={18} className="text-amber" />
            <span>Lưu lại</span>
          </button>

          <button 
            className="dest-start-nav-btn" 
            onClick={() => onStartNavigation(destination)}
          >
            <Navigation size={20} />
            <span>Bắt đầu Dẫn đường</span>
          </button>
        </div>
      </div>
    </div>
  );
}

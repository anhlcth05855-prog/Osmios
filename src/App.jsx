import React, { useState, useEffect, useRef, useCallback } from "react";
import { MapView } from "./components/MapView.jsx";
import { TopHUD } from "./components/TopHUD.jsx";
import { Speedometer } from "./components/Speedometer.jsx";
import { ControlButtons } from "./components/ControlButtons.jsx";
import { TripRecorder } from "./components/TripRecorder.jsx";
import { LayersModal } from "./components/LayersModal.jsx";
import { OfflineManagerModal } from "./components/OfflineManagerModal.jsx";
import { TrackManagerModal } from "./components/TrackManagerModal.jsx";
import { RoutePlannerModal } from "./components/RoutePlannerModal.jsx";
import { SearchAndPOIModal } from "./components/SearchAndPOIModal.jsx";
import { FavoritesModal } from "./components/FavoritesModal.jsx";
import { EncyclopediaModal } from "./components/EncyclopediaModal.jsx";
import { SettingsModal } from "./components/SettingsModal.jsx";
import { BottomDestinationSheet } from "./components/BottomDestinationSheet.jsx";

import { RoutingService } from "./services/routingService.js";
import { ttsService } from "./services/ttsService.js";
import { SAMPLE_POIS, SPEED_CAMERAS } from "./data/vietnamGeoData.js";
import { GPXService } from "./services/gpxService.js";
import { nativeBridge } from "./services/nativeBridge.js";

export default function App() {
  // Bản đồ & Vị trí người dùng
  const [mapInstance, setMapInstance] = useState(null);
  const [userLocation, setUserLocation] = useState([21.028511, 105.854167]); // Mặc định Hà Nội
  const [bearing, setBearing] = useState(45);
  const [currentSpeed, setCurrentSpeed] = useState(0);
  const [altitude, setAltitude] = useState(15);
  const [isTrackingGPS, setIsTrackingGPS] = useState(true);

  // Cấu hình Lớp bản đồ (Mặc định: OpenStreetMap hoàn toàn miễn phí 100%, không cần API key)
  const [currentStyleId, setCurrentStyleId] = useState("osm_standard");
  const [cartoApiKey, setCartoApiKey] = useState(() => localStorage.getItem("carto_api_key") || "");
  const [hillshadeEnabled, setHillshadeEnabled] = useState(false);
  const [hillshadeOpacity, setHillshadeOpacity] = useState(0.65);
  const [satelliteOverlayEnabled, setSatelliteOverlayEnabled] = useState(false);
  const [satelliteOpacity, setSatelliteOpacity] = useState(0.85);
  const [seamarksEnabled, setSeamarksEnabled] = useState(false);

  // Định tuyến & Dẫn đường
  const [targetDestination, setTargetDestination] = useState(null);
  const [routeData, setRouteData] = useState(null);
  const [isNavigating, setIsNavigating] = useState(false);
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [isSimulating, setIsSimulating] = useState(false);
  const [isVoiceMuted, setIsVoiceMuted] = useState(false);
  const [activeCamera, setActiveCamera] = useState(null);
  const [etaClockMs, setEtaClockMs] = useState(() => Date.now());
  const simulationTimerRef = useRef(null);
  const activeCameraRef = useRef(null);

  // Cấu hình Phương tiện & Tránh đường
  const [vehicleProfile, setVehicleProfile] = useState("motorbike"); // Tối ưu xe máy Việt Nam
  const [avoidOptions, setAvoidOptions] = useState({
    avoidHighways: false,
    avoidTolls: false,
    avoidFerries: false,
    avoidUnpaved: true
  });
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [speedLimitAlertEnabled, setSpeedLimitAlertEnabled] = useState(true);
  const [cameraAlertEnabled, setCameraAlertEnabled] = useState(true);

  // Ghi lại hành trình GPX (Trip Recording)
  const [isRecordingTrip, setIsRecordingTrip] = useState(false);
  const [isRecordingPaused, setIsRecordingPaused] = useState(false);
  const [recordedPoints, setRecordedPoints] = useState([]);

  // Công cụ vẽ lộ trình (Plan Route)
  const [isPlannerActive, setIsPlannerActive] = useState(false);
  const [planPoints, setPlanPoints] = useState([]);

  // Track & Follow Track
  const [activeTrack, setActiveTrack] = useState(null);
  const [hoveredTrackCoord, setHoveredTrackCoord] = useState(null);

  // Điểm ưa thích (Favorites)
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem("osmand_favorites");
      return saved ? JSON.parse(saved) : [
        { id: "fav-1", name: "Hồ Hoàn Kiếm", category: "Du lịch", color: "#10b981", icon: "star", notes: "Khu vực đi bộ cuối tuần", lat: 21.0285, lng: 105.8542, createdAt: "10/10/2026" },
        { id: "fav-2", name: "Dinh Độc Lập", category: "Du lịch", color: "#0ea5e9", icon: "flag", notes: "Di tích lịch sử TP.HCM", lat: 10.7770, lng: 106.6953, createdAt: "10/10/2026" }
      ];
    } catch {
      return [];
    }
  });

  // State các Modals
  const [isLayersModalOpen, setIsLayersModalOpen] = useState(false);
  const [isOfflineManagerOpen, setIsOfflineManagerOpen] = useState(false);
  const [isTrackManagerOpen, setIsTrackManagerOpen] = useState(false);
  const [isSearchPOIOpen, setIsSearchPOIOpen] = useState(false);
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
  const [isEncyclopediaOpen, setIsEncyclopediaOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const hasAutoCenteredRef = useRef(false);
  const isSimulatingRef = useRef(isSimulating);
  const isRecordingTripRef = useRef(isRecordingTrip);
  const isRecordingPausedRef = useRef(isRecordingPaused);
  const [locationToast, setLocationToast] = useState("");

  useEffect(() => {
    isSimulatingRef.current = isSimulating;
    isRecordingTripRef.current = isRecordingTrip;
    isRecordingPausedRef.current = isRecordingPaused;
  }, [isSimulating, isRecordingTrip, isRecordingPaused]);

  const speakGuide = useCallback((text, isWarning = false) => {
    if (voiceEnabled && !isVoiceMuted) {
      ttsService.speak(text, isWarning);
    }
  }, [voiceEnabled, isVoiceMuted]);

  // Hàm tự động căn giữa vào vị trí người dùng
  const centerOnUser = useCallback((lat, lng, zoom = 16, toastText = "📍 Đã định vị vị trí hiện tại của bạn") => {
    setUserLocation([lat, lng]);
    if (mapInstance) {
      mapInstance.flyTo([lat, lng], zoom, {
        animate: true,
        duration: 1.2
      });
    }
    if (toastText) {
      setLocationToast(toastText);
      setTimeout(() => setLocationToast(""), 3500);
    }
  }, [mapInstance]);

  // Giữ màn hình sáng và bật GPS nền native iOS khi đang dẫn đường hoặc ghi GPX
  useEffect(() => {
    const active = isNavigating || isRecordingTrip;
    nativeBridge.setKeepAwake(active);
    nativeBridge.setBackgroundTracking(active);
    return () => {
      nativeBridge.setKeepAwake(false);
      nativeBridge.setBackgroundTracking(false);
    };
  }, [isNavigating, isRecordingTrip]);

  // Lắng nghe dữ liệu GPS & file GPX từ Native iOS Swift bridge
  useEffect(() => {
    const handleNativeLocation = (event) => {
      const detail = event.detail;
      if (!detail || isSimulatingRef.current) return;

      const { lat, lng, speed = 0, altitude: alt = 18, heading = 0 } = detail;
      setUserLocation([lat, lng]);
      setCurrentSpeed(speed);
      setAltitude(alt);
      if (heading) setBearing(heading);

      if (!hasAutoCenteredRef.current) {
        hasAutoCenteredRef.current = true;
        centerOnUser(lat, lng, 16, "📍 Đã định vị GPS chính xác");
      }

      if (isRecordingTripRef.current && !isRecordingPausedRef.current) {
        setRecordedPoints(prev => [...prev, { lat, lng, ele: alt, time: new Date().toISOString() }]);
      }
    };

    const handleNativeOpenGPX = (event) => {
      const content = event.detail?.content;
      if (!content) return;
      try {
        const parsedTrack = GPXService.parseGPX(content);
        if (parsedTrack?.coordinates?.length > 0) {
          setActiveTrack(parsedTrack);
          const firstPt = parsedTrack.coordinates[0];
          if (mapInstance) {
            mapInstance.flyTo([firstPt[0], firstPt[1]], 14);
          }
          setLocationToast(`📂 Đã mở track: ${parsedTrack.name}`);
          setTimeout(() => setLocationToast(""), 3500);
        }
      } catch {
        // Ignore malformed GPX file
      }
    };

    window.addEventListener("osmNativeLocation", handleNativeLocation);
    window.addEventListener("osmNativeOpenGPX", handleNativeOpenGPX);
    if (nativeBridge.isAvailable()) {
      nativeBridge.requestLocation();
    }

    return () => {
      window.removeEventListener("osmNativeLocation", handleNativeLocation);
      window.removeEventListener("osmNativeOpenGPX", handleNativeOpenGPX);
    };
  }, [centerOnUser, mapInstance]);

  // Tự động định vị ngay khi khởi động ứng dụng
  useEffect(() => {
    // 1. Thử lấy vị trí GPS chính xác từ thiết bị
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const lat = pos.coords.latitude;
          const lng = pos.coords.longitude;
          hasAutoCenteredRef.current = true;
          centerOnUser(lat, lng, 16, "📍 Đã định vị chính xác vị trí của bạn");
        },
        (_err) => {
          // Nếu người dùng chưa cấp quyền GPS, thử định vị nhanh qua IP
          if (!hasAutoCenteredRef.current) {
            fetch("https://ipwho.is/")
              .then(r => r.json())
              .then(data => {
                if (data && data.latitude && data.longitude && !hasAutoCenteredRef.current) {
                  hasAutoCenteredRef.current = true;
                  centerOnUser(data.latitude, data.longitude, 13, `📍 Khu vực: ${data.city || data.region || "Việt Nam"}`);
                }
              })
              .catch(() => {});
          }
        },
        { enableHighAccuracy: true, timeout: 8000, maximumAge: 0 }
      );

      const watchId = navigator.geolocation.watchPosition(
        (pos) => {
          const lat = pos.coords.latitude;
          const lng = pos.coords.longitude;
          const spd = pos.coords.speed ? Math.round(pos.coords.speed * 3.6) : 0;
          const alt = pos.coords.altitude || 18;
          const heading = pos.coords.heading || 0;

          if (!isSimulating) {
            setUserLocation([lat, lng]);
            setCurrentSpeed(spd);
            setAltitude(alt);
            if (heading) setBearing(heading);

            // Nếu chưa được căn giữa lần nào, căn giữa ngay lập tức
            if (!hasAutoCenteredRef.current) {
              hasAutoCenteredRef.current = true;
              centerOnUser(lat, lng, 16);
            }

            // Ghi nhận điểm vào track nếu đang REC và không tạm dừng
            if (isRecordingTrip && !isRecordingPaused) {
              setRecordedPoints(prev => [...prev, { lat, lng, ele: alt, time: new Date().toISOString() }]);
            }
          }
        },
        () => {},
        { enableHighAccuracy: true, maximumAge: 2000, timeout: 10000 }
      );

      return () => navigator.geolocation.clearWatch(watchId);
    } else {
      // Fallback cho trình duyệt không có geolocation
      fetch("https://ipwho.is/")
        .then(r => r.json())
        .then(data => {
          if (data && data.latitude && data.longitude) {
            centerOnUser(data.latitude, data.longitude, 13);
          }
        })
        .catch(() => {});
    }
  }, [centerOnUser, isRecordingTrip, isRecordingPaused, isSimulating]);

  // Cập nhật đồng hồ ETA định kỳ khi đang dẫn đường
  useEffect(() => {
    if (!isNavigating) return;
    const timer = setInterval(() => {
      setEtaClockMs(Date.now());
    }, 30000);
    return () => clearInterval(timer);
  }, [isNavigating]);

  // Lưu Favorites vào localStorage khi thay đổi
  useEffect(() => {
    localStorage.setItem("osmand_favorites", JSON.stringify(favorites));
  }, [favorites]);

  // Lưu Khóa API CARTO khi thay đổi
  useEffect(() => {
    localStorage.setItem("carto_api_key", cartoApiKey);
  }, [cartoApiKey]);

  // Khởi động chỉ dẫn dẫn đường khi tuyến đường thay đổi
  const startNavigationTo = async (destination) => {
    setTargetDestination(destination);
    const start = userLocation;
    const end = [destination.lat, destination.lng];

    const result = await RoutingService.calculateRoute(start, end, vehicleProfile, avoidOptions);
    setRouteData(result);
    setEtaClockMs(Date.now());
    setIsNavigating(true);
    setCurrentStepIdx(0);

    speakGuide(`Bắt đầu hành trình đến ${destination.name || "điểm đích"}. ${result.steps[0]?.instruction || ""}`);
  };

  // Dừng chế độ dẫn đường
  const handleStopNavigation = () => {
    setIsNavigating(false);
    setIsSimulating(false);
    if (simulationTimerRef.current) clearInterval(simulationTimerRef.current);
    activeCameraRef.current = null;
    setActiveCamera(null);
    setRouteData(null);
    setTargetDestination(null);
    ttsService.stop();
  };

  // Chế độ mô phỏng lộ trình xe chạy tự động (Simulation Mode)
  const handleToggleSimulation = () => {
    if (isSimulating) {
      setIsSimulating(false);
      if (simulationTimerRef.current) clearInterval(simulationTimerRef.current);
    } else {
      if (!routeData || !routeData.coordinates || routeData.coordinates.length < 2) return;
      setIsSimulating(true);

      let currentCoordIdx = 0;
      const coords = routeData.coordinates;
      const speedBase = vehicleProfile === "car" ? 60 : vehicleProfile === "motorbike" ? 45 : 20;

      if (simulationTimerRef.current) clearInterval(simulationTimerRef.current);

      simulationTimerRef.current = setInterval(() => {
        if (currentCoordIdx >= coords.length - 1) {
          clearInterval(simulationTimerRef.current);
          setIsSimulating(false);
          setCurrentSpeed(0);
          speakGuide("Bạn đã đến điểm đích an toàn!");
          return;
        }

        currentCoordIdx++;
        const nextPt = coords[currentCoordIdx];
        const prevPt = coords[currentCoordIdx - 1];

        // Tính góc xoay (heading bearing)
        const dLng = (nextPt[1] - prevPt[1]) * Math.cos((prevPt[0] * Math.PI) / 180);
        const dLat = nextPt[0] - prevPt[0];
        const rad = Math.atan2(dLng, dLat);
        const deg = (rad * 180) / Math.PI;

        setUserLocation(nextPt);
        setBearing((deg + 360) % 360);
        const dynamicSpeed = Math.round(speedBase + (Math.sin(currentCoordIdx) * 8));
        setCurrentSpeed(dynamicSpeed);
        setEtaClockMs(Date.now());

        // Pan map cùng với xe
        if (mapInstance) {
          mapInstance.panTo(nextPt, { animate: true, duration: 0.8 });
        }

        // Cập nhật bước rẽ tiếp theo
        const progressPct = currentCoordIdx / coords.length;
        const totalSteps = routeData.steps.length;
        const stepIdx = Math.min(totalSteps - 1, Math.floor(progressPct * totalSteps));
        setCurrentStepIdx(stepIdx);

        // Kiểm tra camera phạt nguội gần xe
        if (cameraAlertEnabled) {
          const nearCam = SPEED_CAMERAS.find(cam => {
            const d = GPXService.getHaversineKm(nextPt, [cam.lat, cam.lng]);
            return d < 0.25; // Trong bán kính 250m
          });
          if (nearCam && activeCameraRef.current?.id !== nearCam.id) {
            activeCameraRef.current = nearCam;
            setActiveCamera(nearCam);
            speakGuide(`Chú ý: Phía trước có camera phạt nguội, tốc độ giới hạn ${nearCam.speedLimit} km/h`, true);
          } else if (!nearCam && activeCameraRef.current) {
            activeCameraRef.current = null;
            setActiveCamera(null);
          }
        }
      }, 1000);
    }
  };

  // Xử lý click trên bản đồ
  const handleMapClick = (latlng) => {
    if (isPlannerActive) {
      setPlanPoints(prev => [...prev, latlng]);
    } else if (!isNavigating) {
      // Đặt điểm đến nhanh
      setTargetDestination({ lat: latlng.lat, lng: latlng.lng, name: `Tọa độ: ${latlng.lat.toFixed(4)}, ${latlng.lng.toFixed(4)}` });
    }
  };

  // Bắt đầu dẫn đường theo cung đường vẽ thủ công (Planned Route)
  const handleStartNavigatePlanned = () => {
    if (planPoints.length < 2) return;
    setIsPlannerActive(false);
    const destination = {
      lat: planPoints[planPoints.length - 1].lat,
      lng: planPoints[planPoints.length - 1].lng,
      name: `Lộ trình vẽ (${planPoints.length} mốc)`
    };
    startNavigationTo(destination);
  };

  // Nạp và chạy theo track GPX
  const handleStartFollowTrack = (track) => {
    setActiveTrack(track);
    if (track.coordinates && track.coordinates.length > 0) {
      const firstPt = track.coordinates[0];
      setUserLocation([firstPt[0], firstPt[1]]);
      if (mapInstance) {
        mapInstance.flyTo([firstPt[0], firstPt[1]], 14);
      }
      speakGuide(`Đã nạp cung đường: ${track.name}. Bắt đầu theo dõi track!`);
    }
  };

  // Chọn tỉnh thành và bay tới trên bản đồ
  const handleSelectProvinceOnMap = (province) => {
    if (province.geo && mapInstance) {
      mapInstance.flyTo([province.geo.lat, province.geo.lng], province.geo.zoom || 11, {
        animate: true,
        duration: 1.5
      });
      speakGuide(`Đang xem bản đồ ${province.name}`);
    }
  };

  const currentStep = routeData?.steps[currentStepIdx] || null;
  const nextStep = routeData?.steps[currentStepIdx + 1] || null;
  const etaDate = new Date(etaClockMs + (routeData?.durationMin || 15) * 60000);
  const etaTime = `${etaDate.getHours()}:${etaDate.getMinutes().toString().padStart(2, "0")}`;

  return (
    <div className="osmand-app-root">
      {/* Toast thông báo vị trí hiện tại */}
      {locationToast && !isNavigating && (
        <div className="location-toast-banner animate-fade-in">
          <span>{locationToast}</span>
        </div>
      )}

      {/* Bản đồ Leaflet tương tác trung tâm */}
      <MapView
        userLocation={userLocation}
        bearing={bearing}
        currentStyleId={currentStyleId}
        hillshadeEnabled={hillshadeEnabled}
        hillshadeOpacity={hillshadeOpacity}
        satelliteOverlayEnabled={satelliteOverlayEnabled}
        satelliteOpacity={satelliteOpacity}
        routeCoordinates={routeData?.coordinates}
        trackCoordinates={activeTrack?.coordinates}
        planPoints={planPoints}
        isPlannerActive={isPlannerActive}
        onMapClick={handleMapClick}
        hoveredTrackCoord={hoveredTrackCoord}
        pois={SAMPLE_POIS}
        speedCameras={SPEED_CAMERAS}
        onSelectPOI={(poi) => {
          setTargetDestination(poi);
        }}
        targetDestination={targetDestination}
        onMapReady={setMapInstance}
        cartoApiKey={cartoApiKey}
        onUserLocationFound={(coords) => centerOnUser(coords[0], coords[1], 16, "📍 Đã định vị chính xác vị trí của bạn")}
        seamarksEnabled={seamarksEnabled}
      />

      {/* Top Navigation HUD (Khi đang dẫn đường Turn-by-Turn) */}
      {isNavigating && (
        <TopHUD
          currentStep={currentStep}
          nextStep={nextStep}
          distanceToTurnM={currentStep?.distance || 150}
          etaTime={etaTime}
          remainingTimeMin={routeData?.durationMin || 15}
          remainingDistanceKm={routeData?.distanceKm || 4.2}
          speedLimit={activeCamera ? activeCamera.speedLimit : 50}
          isMuted={isVoiceMuted}
          onToggleMute={() => setIsVoiceMuted(ttsService.toggleMute())}
          onRepeatVoice={() => currentStep && speakGuide(currentStep.instruction)}
          onStopNavigation={handleStopNavigation}
          isSimulating={isSimulating}
          onToggleSimulation={handleToggleSimulation}
          activeCamera={activeCamera}
        />
      )}

      {/* Đồng hồ tốc độ & Giới hạn tốc độ góc dưới trái */}
      <Speedometer
        currentSpeed={currentSpeed}
        speedLimit={activeCamera ? activeCamera.speedLimit : 50}
        altitude={altitude}
        alertEnabled={speedLimitAlertEnabled}
      />

      {/* Ghi lại hành trình GPS (Trip Recording) */}
      <TripRecorder
        isRecording={isRecordingTrip}
        isPaused={isRecordingPaused}
        onTogglePause={setIsRecordingPaused}
        onToggleRecord={(val) => {
          setIsRecordingTrip(val);
          if (!val) setIsRecordingPaused(false);
        }}
        recordedPoints={recordedPoints}
        onClearPoints={() => setRecordedPoints([])}
      />

      {/* Cụm nút điều khiển nổi (Floating Control Buttons OsmAnd) */}
      <ControlButtons
        onRecenterGPS={() => {
          setIsTrackingGPS(true);
          if (mapInstance) mapInstance.flyTo(userLocation, 16);
        }}
        onResetNorth={() => {
          setBearing(0);
          if (mapInstance) mapInstance.flyTo(userLocation, mapInstance.getZoom());
        }}
        bearing={bearing}
        isTrackingGPS={isTrackingGPS}
        onZoomIn={() => mapInstance && mapInstance.zoomIn()}
        onZoomOut={() => mapInstance && mapInstance.zoomOut()}
        onOpenLayers={() => setIsLayersModalOpen(true)}
        onOpenOfflineManager={() => setIsOfflineManagerOpen(true)}
        onOpenTrackManager={() => setIsTrackManagerOpen(true)}
        onToggleRoutePlanner={() => setIsPlannerActive(!isPlannerActive)}
        isPlannerActive={isPlannerActive}
        onOpenSearchPOI={() => setIsSearchPOIOpen(true)}
        onOpenFavorites={() => setIsFavoritesOpen(true)}
        onOpenEncyclopedia={() => setIsEncyclopediaOpen(true)}
        onOpenSettings={() => setIsSettingsOpen(true)}
        isNavigating={isNavigating}
      />

      {/* Modal Quản lý Lớp bản đồ & Phong cách */}
      <LayersModal
        isOpen={isLayersModalOpen}
        onClose={() => setIsLayersModalOpen(false)}
        currentStyleId={currentStyleId}
        onSelectStyle={setCurrentStyleId}
        hillshadeEnabled={hillshadeEnabled}
        onToggleHillshade={setHillshadeEnabled}
        hillshadeOpacity={hillshadeOpacity}
        onChangeHillshadeOpacity={setHillshadeOpacity}
        satelliteOverlayEnabled={satelliteOverlayEnabled}
        onToggleSatelliteOverlay={setSatelliteOverlayEnabled}
        satelliteOpacity={satelliteOpacity}
        onChangeSatelliteOpacity={setSatelliteOpacity}
        seamarksEnabled={seamarksEnabled}
        onToggleSeamarks={setSeamarksEnabled}
      />

      {/* Modal Quản lý Bản đồ Ngoại tuyến 63 Tỉnh Thành API */}
      <OfflineManagerModal
        isOpen={isOfflineManagerOpen}
        onClose={() => setIsOfflineManagerOpen(false)}
        onSelectProvinceOnMap={handleSelectProvinceOnMap}
      />

      {/* Modal Quản lý Track GPX & Phân tích Độ cao */}
      <TrackManagerModal
        isOpen={isTrackManagerOpen}
        onClose={() => setIsTrackManagerOpen(false)}
        activeTrack={activeTrack}
        onSelectTrack={setActiveTrack}
        onStartFollowTrack={handleStartFollowTrack}
        onHoverTrackCoord={setHoveredTrackCoord}
      />

      {/* Sheet Công cụ Lên kế hoạch lộ trình (Plan Route) */}
      <RoutePlannerModal
        isOpen={isPlannerActive}
        onClose={() => setIsPlannerActive(false)}
        planPoints={planPoints}
        onRemovePoint={(idx) => setPlanPoints(prev => prev.filter((_, i) => i !== idx))}
        onClearPoints={() => setPlanPoints([])}
        onReversePoints={() => setPlanPoints(prev => [...prev].reverse())}
        onStartNavigatePlannedRoute={handleStartNavigatePlanned}
      />

      {/* Modal Tìm kiếm Địa chỉ & Danh mục POI */}
      <SearchAndPOIModal
        isOpen={isSearchPOIOpen}
        onClose={() => setIsSearchPOIOpen(false)}
        userLocation={userLocation}
        onSelectLocation={(loc) => {
          if (mapInstance) mapInstance.flyTo([loc.lat, loc.lng], 16);
          setTargetDestination(loc);
        }}
        onNavigateToLocation={(loc) => {
          startNavigationTo(loc);
        }}
      />

      {/* Modal Điểm ưa thích & Bookmarks */}
      <FavoritesModal
        isOpen={isFavoritesOpen}
        onClose={() => setIsFavoritesOpen(false)}
        favorites={favorites}
        onAddFavorite={(newFav) => setFavorites(prev => [newFav, ...prev])}
        onDeleteFavorite={(favId) => setFavorites(prev => prev.filter(f => f.id !== favId))}
        onSelectFavorite={(fav) => {
          if (mapInstance) mapInstance.flyTo([fav.lat, fav.lng], 16);
          setTargetDestination(fav);
        }}
        onNavigateToFavorite={(fav) => {
          startNavigationTo(fav);
        }}
        userLocation={userLocation}
      />

      {/* Modal Bách khoa toàn thư Wikipedia ngoại tuyến */}
      <EncyclopediaModal
        isOpen={isEncyclopediaOpen}
        onClose={() => setIsEncyclopediaOpen(false)}
        onSelectLandmark={(landmark) => {
          if (mapInstance) mapInstance.flyTo([landmark.lat, landmark.lng], 15);
          setTargetDestination(landmark);
        }}
        onNavigateToLandmark={(landmark) => {
          startNavigationTo(landmark);
        }}
      />

      {/* Modal Cài đặt Phương tiện & Cảnh báo an toàn */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        vehicleProfile={vehicleProfile}
        onChangeVehicleProfile={setVehicleProfile}
        avoidOptions={avoidOptions}
        onChangeAvoidOptions={setAvoidOptions}
        voiceEnabled={voiceEnabled}
        onToggleVoice={setVoiceEnabled}
        speedLimitAlertEnabled={speedLimitAlertEnabled}
        onToggleSpeedLimitAlert={setSpeedLimitAlertEnabled}
        cameraAlertEnabled={cameraAlertEnabled}
        onToggleCameraAlert={setCameraAlertEnabled}
        cartoApiKey={cartoApiKey}
        onChangeCartoApiKey={setCartoApiKey}
      />

      {/* Bottom Sheet xem trước & chọn điểm đến khi chạm bản đồ */}
      {targetDestination && !isNavigating && (
        <BottomDestinationSheet
          destination={targetDestination}
          userLocation={userLocation}
          onStartNavigation={startNavigationTo}
          onAddToFavorites={(dest) => {
            setFavorites(prev => [{
              id: `fav-${Date.now()}`,
              name: dest.name || "Điểm đã lưu",
              category: "Cá nhân",
              color: "#f59e0b",
              icon: "star",
              notes: dest.address || "",
              lat: dest.lat,
              lng: dest.lng,
              createdAt: new Date().toLocaleDateString("vi-VN")
            }, ...prev]);
            setLocationToast("⭐ Đã lưu vào Điểm ưa thích!");
            setTimeout(() => setLocationToast(""), 3000);
          }}
          onClose={() => setTargetDestination(null)}
          vehicleProfile={vehicleProfile}
          onSelectProfile={setVehicleProfile}
        />
      )}
    </div>
  );
}

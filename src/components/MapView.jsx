import React, { useEffect, useRef } from "react";
import L from "leaflet";
import { MAP_STYLES, OVERLAYS } from "../constants/mapStyles.js";

export function MapView({
  userLocation,
  bearing = 0,
  currentStyleId,
  hillshadeEnabled,
  hillshadeOpacity,
  satelliteOverlayEnabled,
  satelliteOpacity,
  routeCoordinates,
  trackCoordinates,
  planPoints,
  isPlannerActive,
  onMapClick,
  hoveredTrackCoord,
  pois = [],
  speedCameras = [],
  onSelectPOI,
  onSelectCamera,
  targetDestination,
  onMapReady,
  cartoApiKey,
  seamarksEnabled
}) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const hasAutoCenteredRef = useRef(false);
  const baseLayerRef = useRef(null);
  const hillshadeLayerRef = useRef(null);
  const labelsLayerRef = useRef(null);
  const seamarksLayerRef = useRef(null);
  const userMarkerRef = useRef(null);
  const routePolylineRef = useRef(null);
  const trackPolylineRef = useRef(null);
  const planPolylineRef = useRef(null);
  const planMarkersRef = useRef([]);
  const poiMarkersRef = useRef([]);
  const cameraMarkersRef = useRef([]);
  const hoverMarkerRef = useRef(null);
  const destMarkerRef = useRef(null);
  const onMapClickRef = useRef(onMapClick);
  const onSelectPOIRef = useRef(onSelectPOI);
  const onSelectCameraRef = useRef(onSelectCamera);
  const onMapReadyRef = useRef(onMapReady);
  const initialUserLocationRef = useRef(userLocation);

  useEffect(() => {
    onMapClickRef.current = onMapClick;
    onSelectPOIRef.current = onSelectPOI;
    onSelectCameraRef.current = onSelectCamera;
    onMapReadyRef.current = onMapReady;
  }, [onMapClick, onSelectPOI, onSelectCamera, onMapReady]);

  // Khởi tạo Leaflet Map (tối ưu cho iOS WKWebView: tắt fadeAnimation, zoomSnap nguyên, Canvas renderer)
  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container || mapInstanceRef.current) return;

    const initialPos = initialUserLocationRef.current || [21.028511, 105.854167];
    const map = L.map(container, {
      center: initialPos,
      zoom: 15,
      zoomControl: false,
      attributionControl: false,
      zoomSnap: 1,
      zoomDelta: 1,
      fadeAnimation: false,
      preferCanvas: true
    });

    mapInstanceRef.current = map;
    if (onMapReadyRef.current) onMapReadyRef.current(map);

    // Đảm bảo Leaflet luôn cập nhật đúng kích thước viewport trên iOS WKWebView
    const syncMapSize = () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.invalidateSize({ animate: false });
      }
    };
    const rafId = requestAnimationFrame(syncMapSize);
    const timerId = setTimeout(syncMapSize, 180);

    let resizeObserver = null;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(syncMapSize);
      resizeObserver.observe(container);
    }

    // Xử lý sự kiện click trên bản đồ (luôn dùng callback mới nhất qua ref)
    map.on("click", (e) => {
      if (onMapClickRef.current) {
        onMapClickRef.current({ lat: e.latlng.lat, lng: e.latlng.lng });
      }
    });

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(timerId);
      if (resizeObserver) resizeObserver.disconnect();
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  // Cập nhật Base Layer theo Style (kèm retry & fallback Esri khi OSM bị rate-limit trên iOS)
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    if (baseLayerRef.current) {
      map.removeLayer(baseLayerRef.current);
    }

    const style = MAP_STYLES.find(s => s.id === currentStyleId) || MAP_STYLES[0];
    let tileUrl = style.url;
    if (style.requiresApiKey && cartoApiKey) {
      tileUrl = `${tileUrl}?api_key=${encodeURIComponent(cartoApiKey)}`;
    }

    const layer = L.tileLayer(tileUrl, {
      maxZoom: style.maxZoom || 19,
      subdomains: style.subdomains || "abc",
      className: style.isDarkFilter ? "dark-tile-filter" : "",
      keepBuffer: 4,
      updateWhenIdle: false,
      updateWhenZooming: false,
      detectRetina: false
    });

    layer.on("tileerror", (event) => {
      const tile = event.tile;
      const coords = event.coords;
      if (!tile || !coords) return;

      const stage = Number(tile.dataset.retryStage || "0");
      if (stage === 0) {
        tile.dataset.retryStage = "1";
        setTimeout(() => {
          tile.src = `https://a.basemaps.cartocdn.com/rastertiles/voyager/${coords.z}/${coords.x}/${coords.y}.png`;
        }, 120);
      } else if (stage === 1) {
        tile.dataset.retryStage = "2";
        setTimeout(() => {
          tile.src = `https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/${coords.z}/${coords.y}/${coords.x}`;
        }, 200);
      }
    });

    layer.addTo(map);
    baseLayerRef.current = layer;
  }, [currentStyleId, cartoApiKey]);

  // Cập nhật Lớp bóng đổ Hillshade
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    if (hillshadeLayerRef.current) {
      map.removeLayer(hillshadeLayerRef.current);
      hillshadeLayerRef.current = null;
    }

    if (hillshadeEnabled) {
      const hillshade = OVERLAYS.find(o => o.id === "hillshade");
      if (hillshade) {
        const layer = L.tileLayer(hillshade.url, {
          opacity: hillshadeOpacity,
          maxZoom: 15
        });
        layer.addTo(map);
        hillshadeLayerRef.current = layer;
      }
    }
  }, [hillshadeEnabled, hillshadeOpacity]);

  // Cập nhật Lớp nhãn phủ Overlay
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    if (labelsLayerRef.current) {
      map.removeLayer(labelsLayerRef.current);
      labelsLayerRef.current = null;
    }

    if (satelliteOverlayEnabled) {
      const labels = OVERLAYS.find(o => o.id === "labels");
      if (labels) {
        const layer = L.tileLayer(labels.url, {
          opacity: satelliteOpacity,
          maxZoom: 19,
          subdomains: "abcd"
        });
        layer.addTo(map);
        labelsLayerRef.current = layer;
      }
    }
  }, [satelliteOverlayEnabled, satelliteOpacity]);

  // Cập nhật Lớp hải đồ hàng hải OpenSeaMap
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    if (seamarksLayerRef.current) {
      map.removeLayer(seamarksLayerRef.current);
      seamarksLayerRef.current = null;
    }

    if (seamarksEnabled) {
      const seamarks = OVERLAYS.find(o => o.id === "seamarks");
      if (seamarks) {
        const layer = L.tileLayer(seamarks.url, {
          opacity: seamarks.opacity || 0.9,
          maxZoom: 18
        });
        layer.addTo(map);
        seamarksLayerRef.current = layer;
      }
    }
  }, [seamarksEnabled]);

  // Cập nhật Marker vị trí người dùng & Hướng di chuyển (Heading/Bearing)
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || !userLocation) return;

    const userHtml = `
      <div class="user-gps-marker" style="transform: rotate(${bearing}deg);">
        <div class="gps-beam-cone"></div>
        <div class="gps-core-circle">
          <div class="gps-direction-arrow"></div>
        </div>
      </div>
    `;

    const icon = L.divIcon({
      html: userHtml,
      className: "custom-user-div-icon",
      iconSize: [44, 44],
      iconAnchor: [22, 22]
    });

    if (!userMarkerRef.current) {
      userMarkerRef.current = L.marker(userLocation, { icon, zIndexOffset: 1000 }).addTo(map);
    } else {
      userMarkerRef.current.setLatLng(userLocation);
      userMarkerRef.current.setIcon(icon);
    }

    // Tự động căn giữa vị trí người dùng trong lần đầu tiên nhận được tọa độ
    if (!hasAutoCenteredRef.current) {
      hasAutoCenteredRef.current = true;
      map.flyTo(userLocation, 16, { animate: true, duration: 1.2 });
    }
  }, [userLocation, bearing]);

  // Cập nhật Tuyến đường định tuyến (Route Polyline)
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    if (routePolylineRef.current) {
      map.removeLayer(routePolylineRef.current);
      routePolylineRef.current = null;
    }

    if (routeCoordinates && routeCoordinates.length > 1) {
      // Viền ngoài phát sáng Neon
      const glowLine = L.polyline(routeCoordinates, {
        color: "#0284c7",
        weight: 9,
        opacity: 0.45,
        lineCap: "round",
        lineJoin: "round"
      });

      // Đường chính
      const mainLine = L.polyline(routeCoordinates, {
        color: "#0ea5e9",
        weight: 6,
        opacity: 0.95,
        lineCap: "round",
        lineJoin: "round"
      });

      const routeGroup = L.featureGroup([glowLine, mainLine]).addTo(map);
      routePolylineRef.current = routeGroup;

      map.fitBounds(mainLine.getBounds(), { padding: [60, 60], maxZoom: 16 });
    }
  }, [routeCoordinates]);

  // Cập nhật Tuyến đường GPX Track (Follow Track)
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    if (trackPolylineRef.current) {
      map.removeLayer(trackPolylineRef.current);
      trackPolylineRef.current = null;
    }

    if (trackCoordinates && trackCoordinates.length > 1) {
      const latlngs = trackCoordinates.map(c => [c[0], c[1]]);
      const trackLine = L.polyline(latlngs, {
        color: "#10b981",
        weight: 5,
        opacity: 0.9,
        dashArray: "4, 6",
        lineCap: "round"
      }).addTo(map);

      trackPolylineRef.current = trackLine;
      map.fitBounds(trackLine.getBounds(), { padding: [50, 50] });
    }
  }, [trackCoordinates]);

  // Cập nhật các điểm vẽ lộ trình (Plan Route)
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    // Clear old plan markers
    planMarkersRef.current.forEach(m => map.removeLayer(m));
    planMarkersRef.current = [];

    if (planPolylineRef.current) {
      map.removeLayer(planPolylineRef.current);
      planPolylineRef.current = null;
    }

    if (planPoints && planPoints.length > 0) {
      const latlngs = planPoints.map(p => [p.lat, p.lng]);

      if (latlngs.length > 1) {
        planPolylineRef.current = L.polyline(latlngs, {
          color: "#8b5cf6",
          weight: 4,
          opacity: 0.9
        }).addTo(map);
      }

      planPoints.forEach((pt, idx) => {
        const markerHtml = `
          <div class="plan-waypoint-marker">
            <span>${idx + 1}</span>
          </div>
        `;
        const icon = L.divIcon({
          html: markerHtml,
          className: "custom-plan-div-icon",
          iconSize: [28, 28],
          iconAnchor: [14, 14]
        });

        const marker = L.marker([pt.lat, pt.lng], { icon }).addTo(map);
        planMarkersRef.current.push(marker);
      });
    }
  }, [planPoints]);

  // Cập nhật POIs trên bản đồ
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    poiMarkersRef.current.forEach(m => map.removeLayer(m));
    poiMarkersRef.current = [];

    pois.forEach((poi) => {
      const getCategoryColor = (cat) => {
        if (cat === "gas") return "#f59e0b";
        if (cat === "food") return "#ef4444";
        if (cat === "hospital") return "#10b981";
        if (cat === "water") return "#8b5cf6";
        if (cat === "mechanic") return "#06b6d4";
        return "#ec4899";
      };

      const color = getCategoryColor(poi.category);
      const iconHtml = `
        <div class="poi-map-pin" style="background-color: ${color}">
          <div class="poi-pin-inner"></div>
        </div>
      `;

      const icon = L.divIcon({
        html: iconHtml,
        className: "custom-poi-div-icon",
        iconSize: [26, 26],
        iconAnchor: [13, 26]
      });

      const marker = L.marker([poi.lat, poi.lng], { icon }).addTo(map);
      marker.bindPopup(`
        <div style="font-family: inherit; font-size: 13px;">
          <b style="color: #0f172a;">${poi.name}</b><br/>
          <span style="color: #64748b; font-size: 12px;">${poi.address}</span>
        </div>
      `);
      marker.on("click", () => {
        if (onSelectPOIRef.current) onSelectPOIRef.current(poi);
      });
      poiMarkersRef.current.push(marker);
    });
  }, [pois]);

  // Cập nhật Camera phạt nguội trên bản đồ
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    cameraMarkersRef.current.forEach(m => map.removeLayer(m));
    cameraMarkersRef.current = [];

    speedCameras.forEach((cam) => {
      const iconHtml = `
        <div class="camera-map-badge">
          <span class="cam-limit">${cam.speedLimit}</span>
        </div>
      `;

      const icon = L.divIcon({
        html: iconHtml,
        className: "custom-cam-div-icon",
        iconSize: [28, 28],
        iconAnchor: [14, 14]
      });

      const marker = L.marker([cam.lat, cam.lng], { icon }).addTo(map);
      marker.bindPopup(`
        <div style="font-family: inherit; font-size: 12px;">
          <b style="color: #ef4444;">${cam.type}</b><br/>
          <span>Giới hạn tốc độ: <b>${cam.speedLimit} km/h</b></span><br/>
          <span style="color: #64748b;">${cam.road}</span>
        </div>
      `);
      marker.on("click", () => {
        if (onSelectCameraRef.current) onSelectCameraRef.current(cam);
      });
      cameraMarkersRef.current.push(marker);
    });
  }, [speedCameras]);

  // Con trỏ hiển thị vị trí khi rê chuột trên Biểu đồ độ cao
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    if (hoverMarkerRef.current) {
      map.removeLayer(hoverMarkerRef.current);
      hoverMarkerRef.current = null;
    }

    if (hoveredTrackCoord) {
      const icon = L.divIcon({
        html: `<div class="ele-scrubber-marker"></div>`,
        className: "custom-scrubber-icon",
        iconSize: [16, 16],
        iconAnchor: [8, 8]
      });
      hoverMarkerRef.current = L.marker(hoveredTrackCoord, { icon, zIndexOffset: 2000 }).addTo(map);
    }
  }, [hoveredTrackCoord]);

  // Điểm đến Target Destination Marker
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    if (destMarkerRef.current) {
      map.removeLayer(destMarkerRef.current);
      destMarkerRef.current = null;
    }

    if (targetDestination) {
      const icon = L.divIcon({
        html: `
          <div class="dest-target-pin">
            <div class="dest-target-pulse"></div>
            <div class="dest-pin-head">★</div>
          </div>
        `,
        className: "custom-dest-div-icon",
        iconSize: [34, 42],
        iconAnchor: [17, 42]
      });

      destMarkerRef.current = L.marker([targetDestination.lat, targetDestination.lng], { icon, zIndexOffset: 990 })
        .addTo(map)
        .bindPopup(`<b>${targetDestination.name || "Điểm đến"}</b>`);
    }
  }, [targetDestination]);

  return (
    <div className="map-view-wrapper">
      <div ref={mapContainerRef} className="leaflet-map-element" />
      {isPlannerActive && (
        <div className="planner-map-watermark">
          <span>Chạm vào bản đồ để thêm mốc lộ trình mới</span>
        </div>
      )}
    </div>
  );
}

export class RoutingService {
  /**
   * Tính toán lộ trình định tuyến giữa 2 điểm
   * @param {[number, number]} start [lat, lng]
   * @param {[number, number]} end [lat, lng]
   * @param {string} profile 'car' | 'motorbike' | 'bicycle' | 'walking'
   * @param {object} avoidOptions { avoidHighways, avoidTolls, avoidFerries, avoidUnpaved }
   */
  static async calculateRoute(start, end, profile = "motorbike", avoidOptions = {}) {
    const osrmProfile = profile === "walking" ? "foot" : profile === "bicycle" ? "bike" : "driving";
    const excludes = [];
    if (osrmProfile === "driving") {
      if (avoidOptions.avoidHighways) excludes.push("motorway");
      if (avoidOptions.avoidTolls) excludes.push("toll");
      if (avoidOptions.avoidFerries) excludes.push("ferry");
    }
    const excludeQuery = excludes.length > 0 ? `&exclude=${excludes.join(",")}` : "";
    const baseUrl = `https://router.project-osrm.org/route/v1/${osrmProfile}/${start[1]},${start[0]};${end[1]},${end[0]}?overview=full&geometries=geojson&steps=true`;

    for (const url of excludeQuery ? [baseUrl + excludeQuery, baseUrl] : [baseUrl]) {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 6000);

        const res = await fetch(url, { signal: controller.signal });
        clearTimeout(timeoutId);

        if (res.ok) {
          const json = await res.json();
          if (json.routes && json.routes.length > 0) {
            return this.processOSRMResult(json.routes[0], start, end, profile, avoidOptions);
          }
        }
      } catch {
        // Fallback to next URL or offline synthetic routing
      }
    }

    return this.generateOfflineRoute(start, end, profile, avoidOptions);
  }

  static processOSRMResult(route, _start, _end, profile, avoidOptions = {}) {
    const coords = route.geometry.coordinates.map(([lng, lat]) => [lat, lng]);
    let distanceM = route.distance;
    let durationS = route.duration;

    // Hiệu chỉnh tốc độ theo phương tiện và tùy chọn tránh đường ở Việt Nam
    if (profile === "motorbike") {
      durationS = Math.round(durationS * 0.9);
    } else if (profile === "bicycle") {
      durationS = Math.round((distanceM / 1000) / 16 * 3600);
    } else if (profile === "walking") {
      durationS = Math.round((distanceM / 1000) / 4.8 * 3600);
    } else if (profile === "offroad") {
      durationS = Math.round((distanceM / 1000) / 30 * 3600);
    } else if (profile === "boat") {
      durationS = Math.round((distanceM / 1000) / 22 * 3600);
    }

    if (avoidOptions.avoidUnpaved) {
      durationS = Math.round(durationS * 0.98);
    }

    const steps = (route.legs[0]?.steps || []).map((step, idx) => {
      const maneuver = step.maneuver || {};
      const type = maneuver.type || "turn";
      const modifier = maneuver.modifier || "straight";
      const distM = Math.round(step.distance);
      const street = step.name || "tuyến đường";

      return {
        id: `step-${idx}`,
        distance: distM,
        duration: Math.round(step.duration),
        street,
        type,
        modifier,
        instruction: this.translateManeuver(type, modifier, street, distM),
        location: maneuver.location ? [maneuver.location[1], maneuver.location[0]] : null
      };
    });

    // Tạo mảng độ cao giả lập phù hợp địa hình
    const elevations = this.generateElevationProfile(coords);

    return {
      coordinates: coords,
      distanceKm: +(distanceM / 1000).toFixed(2),
      durationMin: Math.max(1, Math.round(durationS / 60)),
      steps: steps.length > 0 ? steps : this.generateDefaultSteps(coords, distanceM),
      elevations,
      isOfflineCalculated: false
    };
  }

  static generateOfflineRoute(start, end, profile, avoidOptions = {}) {
    // Thuật toán nội suy đường offline thực tế mô phỏng khúc cua
    const [lat1, lng1] = start;
    const [lat2, lng2] = end;
    const dLat = lat2 - lat1;
    const dLng = lng2 - lng1;

    // Ước tính khoảng cách đường chim bay * hệ số uốn lượn đường sá đô thị
    const detourFactor = 1.32 + (avoidOptions.avoidHighways ? 0.08 : 0) + (avoidOptions.avoidTolls ? 0.05 : 0);
    const straightKm = this.getHaversineKm(start, end);
    const distanceKm = +(straightKm * detourFactor).toFixed(2);
    const speedKmH =
      profile === "car" ? 45 :
      profile === "motorbike" ? 38 :
      profile === "offroad" ? 28 :
      profile === "boat" ? 22 :
      profile === "bicycle" ? 15 : 4.5;
    const durationMin = Math.max(2, Math.round((distanceKm / speedKmH) * 60));

    // Tạo các điểm uốn khúc trung gian
    const numPoints = Math.max(8, Math.min(30, Math.round(straightKm * 4)));
    const coordinates = [];

    for (let i = 0; i <= numPoints; i++) {
      const t = i / numPoints;
      // Thêm độ lệch nhẹ mô phỏng mạng lưới ô bàn cờ và khúc cong
      const jitterLat = Math.sin(t * Math.PI * 3) * (dLng * 0.15);
      const jitterLng = Math.cos(t * Math.PI * 2) * (dLat * 0.12);
      coordinates.push([
        +(lat1 + dLat * t + jitterLat).toFixed(6),
        +(lng1 + dLng * t + jitterLng).toFixed(6)
      ]);
    }

    const steps = [
      { id: "s-1", distance: Math.round(distanceKm * 250), street: "Đường khởi hành", type: "depart", modifier: "straight", instruction: "Xuất phát, đi thẳng", location: start },
      { id: "s-2", distance: Math.round(distanceKm * 400), street: "Đại lộ chính", type: "turn", modifier: "right", instruction: "Rẽ phải vào đại lộ chính", location: coordinates[Math.floor(coordinates.length * 0.3)] },
      { id: "s-3", distance: Math.round(distanceKm * 300), street: "Đường tiếp nối", type: "turn", modifier: "left", instruction: "Rẽ trái tại ngã tư", location: coordinates[Math.floor(coordinates.length * 0.6)] },
      { id: "s-4", distance: Math.round(distanceKm * 50), street: "Điểm đến", type: "arrive", modifier: "straight", instruction: "Bạn đã đến điểm đích", location: end }
    ];

    const elevations = this.generateElevationProfile(coordinates);

    return {
      coordinates,
      distanceKm,
      durationMin,
      steps,
      elevations,
      isOfflineCalculated: true
    };
  }

  static translateManeuver(type, modifier, street, distanceM) {
    const distText = distanceM < 1000 ? `${distanceM}m` : `${(distanceM / 1000).toFixed(1)}km`;

    if (type === "arrive") return "Bạn đã đến nơi đích";
    if (type === "depart") return `Xuất phát theo ${street}`;
    if (type === "roundabout") return `Đi vào vòng xuyến, theo ${street}`;

    switch (modifier) {
      case "right":
        return `Rẽ phải vào ${street} (${distText})`;
      case "left":
        return `Rẽ trái vào ${street} (${distText})`;
      case "slight right":
        return `Chếch sang phải vào ${street}`;
      case "slight left":
        return `Chếch sang trái vào ${street}`;
      case "sharp right":
        return `Cua gắt sang phải vào ${street}`;
      case "sharp left":
        return `Cua gắt sang trái vào ${street}`;
      case "uturn":
        return `Quay đầu xe tại điểm mở dải phân cách`;
      default:
        return `Tiếp tục đi thẳng theo ${street} (${distText})`;
    }
  }

  static generateDefaultSteps(coords, distanceM) {
    return [
      { id: "d-1", distance: Math.round(distanceM * 0.4), street: "Tuyến đường", type: "depart", modifier: "straight", instruction: "Bắt đầu lộ trình" },
      { id: "d-2", distance: Math.round(distanceM * 0.6), street: "Đoạn tiếp theo", type: "arrive", modifier: "straight", instruction: "Tiến đến điểm đến" }
    ];
  }

  static generateElevationProfile(coords) {
    let accumDist = 0;
    const profile = [];
    const baseAlt = 15 + Math.random() * 20;

    for (let i = 0; i < coords.length; i++) {
      if (i > 0) {
        accumDist += this.getHaversineKm(coords[i - 1], coords[i]);
      }
      // Độ cao uốn lượn tự nhiên
      const alt = Math.max(5, Math.round(baseAlt + Math.sin(i * 0.5) * 18 + Math.cos(i * 0.3) * 12));
      profile.push({
        distanceKm: +accumDist.toFixed(2),
        elevationM: alt,
        coord: coords[i]
      });
    }
    return profile;
  }

  static getHaversineKm([lat1, lon1], [lat2, lon2]) {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }
}

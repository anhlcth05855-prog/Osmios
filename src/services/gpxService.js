import { nativeBridge } from "./nativeBridge.js";

export class GPXService {
  /**
   * Chuyển đổi mảng tọa độ thành file GPX chuẩn
   */
  static exportToGPX(trackName, points, metadata = {}) {
    const creator = "OsmAnd Vietnam Mobile - Organic Maps Engine";
    const timeIso = new Date().toISOString();

    let trkptsXml = "";
    points.forEach((pt) => {
      const lat = pt.lat !== undefined ? pt.lat : pt[0];
      const lng = pt.lng !== undefined ? pt.lng : pt[1];
      const ele = pt.ele !== undefined ? pt.ele : pt[2] || 15;
      const time = pt.time || timeIso;
      trkptsXml += `      <trkpt lat="${lat}" lon="${lng}">
        <ele>${ele}</ele>
        <time>${time}</time>
      </trkpt>\n`;
    });

    return `<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1" creator="${creator}" xmlns="http://www.topografix.com/GPX/1/1">
  <metadata>
    <name>${this.escapeXml(trackName)}</name>
    <desc>${this.escapeXml(metadata.desc || "Track ghi lại bởi OsmAnd Vietnam")}</desc>
    <time>${timeIso}</time>
  </metadata>
  <trk>
    <name>${this.escapeXml(trackName)}</name>
    <trkseg>
${trkptsXml}    </trkseg>
  </trk>
</gpx>`;
  }

  /**
   * Phân tích nội dung file GPX XML tải lên
   */
  static parseGPX(xmlText) {
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xmlText, "application/xml");

    const trackName = xmlDoc.querySelector("trk > name")?.textContent ||
      xmlDoc.querySelector("metadata > name")?.textContent || "Track nhập vào";

    const trkpts = xmlDoc.querySelectorAll("trkpt");
    const coordinates = [];
    let prevPoint = null;
    let totalDistKm = 0;
    let gainM = 0;
    let lossM = 0;
    let maxAlt = -Infinity;
    let minAlt = Infinity;

    trkpts.forEach((pt) => {
      const lat = parseFloat(pt.getAttribute("lat"));
      const lon = parseFloat(pt.getAttribute("lon"));
      const eleEl = pt.querySelector("ele");
      const ele = eleEl ? parseFloat(eleEl.textContent) : 20;

      if (!isNaN(lat) && !isNaN(lon)) {
        coordinates.push([lat, lon, ele]);
        if (ele > maxAlt) maxAlt = ele;
        if (ele < minAlt) minAlt = ele;

        if (prevPoint) {
          const d = this.getHaversineKm(prevPoint, [lat, lon]);
          totalDistKm += d;
          const dEle = ele - prevPoint[2];
          if (dEle > 0) gainM += dEle;
          else lossM += Math.abs(dEle);
        }
        prevPoint = [lat, lon, ele];
      }
    });

    if (maxAlt === -Infinity) maxAlt = 50;
    if (minAlt === Infinity) minAlt = 10;

    return {
      name: trackName,
      coordinates,
      distanceKm: +totalDistKm.toFixed(2),
      elevationGainM: Math.round(gainM),
      elevationLossM: Math.round(lossM),
      maxElevationM: Math.round(maxAlt),
      minElevationM: Math.round(minAlt)
    };
  }

  static downloadGPXFile(prefixOrFilename, gpxContent) {
    const baseName = prefixOrFilename || `OsmAnd_Track_${Date.now()}`;
    const safeName = baseName.endsWith(".gpx") ? baseName : `${baseName}_${Date.now()}.gpx`;

    if (nativeBridge.isAvailable()) {
      nativeBridge.exportGPX(safeName, gpxContent);
      return;
    }

    const blob = new Blob([gpxContent], { type: "application/gpx+xml;charset=utf-8" });

    if (typeof navigator !== "undefined" && typeof File !== "undefined" && navigator.canShare) {
      try {
        const file = new File([blob], safeName, { type: "application/gpx+xml" });
        if (navigator.canShare({ files: [file] })) {
          navigator.share({ files: [file], title: safeName }).catch(() => {});
          return;
        }
      } catch {
        // Fallback to anchor download
      }
    }

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = safeName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  static escapeXml(unsafe) {
    return (unsafe || "").replace(/[<>&'"]/g, (c) => {
      switch (c) {
        case "<": return "&lt;";
        case ">": return "&gt;";
        case "&": return "&amp;";
        case "'": return "&apos;";
        case '"': return "&quot;";
        default: return c;
      }
    });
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

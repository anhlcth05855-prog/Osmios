import bundledProvinces from "../data/vietnamProvinces.json";
import { PROVINCE_COORDINATES } from "../data/vietnamGeoData.js";

const STORAGE_KEY = "osmand_downloaded_provinces";

export class ProvinceService {
  static cachedProvinces = null;

  static async loadProvinces() {
    if (this.cachedProvinces) {
      return this.cachedProvinces;
    }

    try {
      // Thử gọi live API trước
      const res = await fetch("https://provinces.open-api.vn/api/?depth=2", { cache: "force-cache" });
      if (res.ok) {
        const data = await res.json();
        this.cachedProvinces = this.enrichProvinces(data);
        return this.cachedProvinces;
      }
    } catch {
      // Fallback về dữ liệu offline đóng gói sẵn
    }

    this.cachedProvinces = this.enrichProvinces(bundledProvinces);
    return this.cachedProvinces;
  }

  static enrichProvinces(provinces) {
    const downloadedMap = this.getDownloadedMap();
    return provinces.map((p) => {
      const geo = PROVINCE_COORDINATES[p.code] || {
        lat: 16.0 + (p.code % 5),
        lng: 106.0 + (p.code % 3),
        zoom: 11,
        bounds: [[15.5, 105.5], [16.5, 106.5]]
      };
      const isDownloaded = Boolean(downloadedMap[p.code]);
      const estimatedSizeMb = Math.round(35 + ((p.districts ? p.districts.length : 10) * 3.8));

      return {
        ...p,
        geo,
        isDownloaded,
        downloadedAt: downloadedMap[p.code]?.date || null,
        sizeMb: isDownloaded ? downloadedMap[p.code].sizeMb : estimatedSizeMb
      };
    });
  }

  static getDownloadedMap() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : { 1: { date: "2026-10-09", sizeMb: 68 } }; // Default Hà Nội downloaded
    } catch {
      return { 1: { date: "2026-10-09", sizeMb: 68 } };
    }
  }

  static saveDownloadedMap(map) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  }

  static async downloadProvinceOffline(code, onProgress) {
    const downloadedMap = this.getDownloadedMap();
    const province = (await this.loadProvinces()).find(p => p.code === code);
    const totalMb = province?.sizeMb || 45;

    // Tiến trình mô phỏng tải các gói tile vector & POI database
    for (let percent = 5; percent <= 100; percent += 15) {
      if (onProgress) onProgress(percent);
      await new Promise(r => setTimeout(r, 200));
    }

    downloadedMap[code] = {
      date: new Date().toISOString().split("T")[0],
      sizeMb: totalMb
    };
    this.saveDownloadedMap(downloadedMap);

    // Refresh memory cache
    if (this.cachedProvinces) {
      const target = this.cachedProvinces.find(p => p.code === code);
      if (target) {
        target.isDownloaded = true;
        target.downloadedAt = downloadedMap[code].date;
        target.sizeMb = totalMb;
      }
    }
    return true;
  }

  static async removeDownloadedProvince(code) {
    const downloadedMap = this.getDownloadedMap();
    delete downloadedMap[code];
    this.saveDownloadedMap(downloadedMap);

    if (this.cachedProvinces) {
      const target = this.cachedProvinces.find(p => p.code === code);
      if (target) {
        target.isDownloaded = false;
        target.downloadedAt = null;
      }
    }
    return true;
  }

  static getTotalDownloadedSizeMb(provinces) {
    return provinces
      .filter(p => p.isDownloaded)
      .reduce((acc, curr) => acc + (curr.sizeMb || 0), 0);
  }
}

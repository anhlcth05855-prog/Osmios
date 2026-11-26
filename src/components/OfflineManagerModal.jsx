import React, { useState, useEffect } from "react";
import { 
  X, 
  DownloadCloud, 
  CheckCircle2, 
  Trash2, 
  Search, 
  HardDrive, 
  MapPin, 
  AlertCircle,
  RefreshCw
} from "lucide-react";
import { ProvinceService } from "../services/provinceService.js";

export function OfflineManagerModal({ isOpen, onClose, onSelectProvinceOnMap }) {
  const [provinces, setProvinces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("all"); // 'all' | 'downloaded'
  const [downloadProgressMap, setDownloadProgressMap] = useState({});

  useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;
    ProvinceService.loadProvinces().then((data) => {
      if (!cancelled) {
        setProvinces(data);
        setLoading(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [isOpen]);

  const handleDownload = async (province) => {
    const code = province.code;
    setDownloadProgressMap(prev => ({ ...prev, [code]: 10 }));

    await ProvinceService.downloadProvinceOffline(code, (pct) => {
      setDownloadProgressMap(prev => ({ ...prev, [code]: pct }));
    });

    setDownloadProgressMap(prev => {
      const copy = { ...prev };
      delete copy[code];
      return copy;
    });

    // Refresh list
    const updated = await ProvinceService.loadProvinces();
    setProvinces([...updated]);
  };

  const handleRemove = async (code) => {
    await ProvinceService.removeDownloadedProvince(code);
    const updated = await ProvinceService.loadProvinces();
    setProvinces([...updated]);
  };

  if (!isOpen) return null;

  const filteredProvinces = provinces.filter((p) => {
    const matchName = p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (p.codename || "").toLowerCase().includes(searchTerm.toLowerCase());
    if (!matchName) return false;
    if (activeTab === "downloaded") return p.isDownloaded;
    return true;
  });

  const totalDownloadedMb = ProvinceService.getTotalDownloadedSizeMb(provinces);
  const downloadedCount = provinces.filter(p => p.isDownloaded).length;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card wide-modal" onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="modal-header">
          <div className="modal-title-row">
            <DownloadCloud size={24} className="text-emerald" />
            <div>
              <h3>Quản lý Bản đồ Ngoại tuyến Việt Nam</h3>
              <p className="modal-subtitle">Nguồn dữ liệu mở API 63 Tỉnh/Thành & OpenStreetMap vector</p>
            </div>
          </div>
          <button className="modal-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* Stats banner */}
        <div className="offline-stats-banner">
          <div className="stat-card">
            <HardDrive size={20} className="text-cyan" />
            <div>
              <span className="stat-num">{totalDownloadedMb} MB</span>
              <span className="stat-lbl">Bộ nhớ đã lưu</span>
            </div>
          </div>
          <div className="stat-card">
            <CheckCircle2 size={20} className="text-emerald" />
            <div>
              <span className="stat-num">{downloadedCount} / {provinces.length}</span>
              <span className="stat-lbl">Tỉnh/thành đã tải</span>
            </div>
          </div>
          <div className="api-badge">
            <span>API: provinces.open-api.vn</span>
          </div>
        </div>

        {/* Search & Tabs */}
        <div className="offline-filter-row">
          <div className="search-input-box">
            <Search size={16} className="text-muted" />
            <input
              type="text"
              placeholder="Tìm kiếm tỉnh, thành phố..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button className="clear-btn" onClick={() => setSearchTerm("")}>
                <X size={14} />
              </button>
            )}
          </div>

          <div className="tab-pill-group">
            <button
              className={`tab-pill ${activeTab === "all" ? "active" : ""}`}
              onClick={() => setActiveTab("all")}
            >
              Tất cả ({provinces.length})
            </button>
            <button
              className={`tab-pill ${activeTab === "downloaded" ? "active" : ""}`}
              onClick={() => setActiveTab("downloaded")}
            >
              Đã tải ({downloadedCount})
            </button>
          </div>
        </div>

        {/* Province List */}
        <div className="province-list-scroll">
          {loading ? (
            <div className="loading-state">
              <RefreshCw size={24} className="spin-icon text-cyan" />
              <span>Đang đồng bộ dữ liệu tỉnh thành từ API...</span>
            </div>
          ) : filteredProvinces.length === 0 ? (
            <div className="empty-state">
              <AlertCircle size={28} className="text-muted" />
              <span>Không tìm thấy tỉnh thành phù hợp</span>
            </div>
          ) : (
            filteredProvinces.map((prov) => {
              const isDownloading = downloadProgressMap[prov.code] !== undefined;
              const progress = downloadProgressMap[prov.code] || 0;

              return (
                <div key={prov.code} className={`province-item ${prov.isDownloaded ? "downloaded" : ""}`}>
                  <div className="prov-info">
                    <div className="prov-name-row">
                      <span className="prov-name">{prov.name}</span>
                      <span className="prov-type-tag">{prov.division_type}</span>
                    </div>
                    <div className="prov-meta-row">
                      <span>Mã vùng: {prov.phone_code}</span>
                      <span>•</span>
                      <span>{prov.districts ? `${prov.districts.length} quận/huyện` : "Bản đồ chi tiết"}</span>
                      <span>•</span>
                      <span className="prov-size">{prov.sizeMb} MB</span>
                    </div>
                    {prov.downloadedAt && (
                      <span className="prov-date">Đã lưu: {prov.downloadedAt}</span>
                    )}

                    {isDownloading && (
                      <div className="download-progress-bar-bg">
                        <div className="download-progress-bar-fill" style={{ width: `${progress}%` }}></div>
                        <span className="progress-text">Đang tải: {progress}%</span>
                      </div>
                    )}
                  </div>

                  <div className="prov-actions">
                    <button
                      className="prov-action-btn view-map"
                      onClick={() => {
                        onSelectProvinceOnMap(prov);
                        onClose();
                      }}
                      title="Xem vị trí tỉnh trên bản đồ"
                    >
                      <MapPin size={16} />
                    </button>

                    {prov.isDownloaded ? (
                      <button
                        className="prov-action-btn remove"
                        onClick={() => handleRemove(prov.code)}
                        title="Xóa bản đồ ngoại tuyến để giải phóng bộ nhớ"
                      >
                        <Trash2 size={16} />
                      </button>
                    ) : (
                      <button
                        className="prov-action-btn download"
                        disabled={isDownloading}
                        onClick={() => handleDownload(prov)}
                        title="Tải gói bản đồ & POI về máy"
                      >
                        <DownloadCloud size={16} />
                        <span>{isDownloading ? `${progress}%` : "Tải về"}</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="modal-footer">
          <div className="note-text">
            * Dữ liệu vector offline được nén tối ưu, hoạt động mượt mà không cần 4G/Wifi.
          </div>
          <button className="primary-btn" onClick={onClose}>
            Đóng
          </button>
        </div>
      </div>
    </div>
  );
}

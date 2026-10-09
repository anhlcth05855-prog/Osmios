import React, { useState } from "react";
import { 
  X, 
  BookOpen, 
  MapPin, 
  Navigation, 
  Sparkles, 
  Info, 
  ExternalLink 
} from "lucide-react";
import { ENCYCLOPEDIA_DATA } from "../data/vietnamGeoData.js";

export function EncyclopediaModal({
  isOpen,
  onClose,
  onSelectLandmark,
  onNavigateToLandmark
}) {
  const [selectedItem, setSelectedItem] = useState(ENCYCLOPEDIA_DATA[0]);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card wide-modal" onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="modal-header">
          <div className="modal-title-row">
            <BookOpen size={22} className="text-emerald" />
            <div>
              <h3>Bách Khoa Toàn Thư Du Lịch Ngoại Tuyến</h3>
              <p className="modal-subtitle">Dữ liệu Wikipedia & Wikivoyage tra cứu lịch sử và danh lam thắng cảnh</p>
            </div>
          </div>
          <button className="modal-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="wiki-modal-layout">
          {/* Left: List of landmarks */}
          <div className="wiki-sidebar-list">
            <span className="wiki-list-heading">Địa danh Lịch sử & Thắng cảnh</span>
            {ENCYCLOPEDIA_DATA.map((item) => {
              const isSelected = selectedItem?.id === item.id;
              return (
                <div
                  key={item.id}
                  className={`wiki-list-item ${isSelected ? "selected" : ""}`}
                  onClick={() => setSelectedItem(item)}
                >
                  <span className="item-title">{item.title}</span>
                  <span className="item-loc">{item.location}</span>
                </div>
              );
            })}
          </div>

          {/* Right: Detailed article */}
          <div className="wiki-article-view">
            {selectedItem && (
              <div className="article-content">
                <div className="article-header-box">
                  <div className="article-badge">{selectedItem.category}</div>
                  <h3 className="article-title">{selectedItem.title}</h3>
                  <div className="article-loc-row">
                    <MapPin size={14} className="text-cyan" />
                    <span>{selectedItem.location}</span>
                  </div>
                </div>

                <div className="article-summary-callout">
                  <p>{selectedItem.summary}</p>
                </div>

                <div className="article-body-text">
                  <h4>Lịch sử & Ý nghĩa Văn hóa</h4>
                  <p>{selectedItem.details}</p>
                </div>

                {selectedItem.tips && (
                  <div className="article-tips-box">
                    <div className="tips-title-row">
                      <Sparkles size={16} className="text-amber" />
                      <span>Kinh nghiệm tham quan (Wikivoyage Tips)</span>
                    </div>
                    <p>{selectedItem.tips}</p>
                  </div>
                )}

                <div className="article-footer-actions">
                  <button
                    className="secondary-btn"
                    onClick={() => {
                      onSelectLandmark(selectedItem);
                      onClose();
                    }}
                  >
                    <MapPin size={16} />
                    <span>Xem vị trí trên bản đồ</span>
                  </button>

                  <button
                    className="primary-btn"
                    onClick={() => {
                      onNavigateToLandmark(selectedItem);
                      onClose();
                    }}
                  >
                    <Navigation size={16} />
                    <span>Dẫn đường đến đây</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

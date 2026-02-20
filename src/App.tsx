import React, { useState, type ChangeEvent } from 'react';
import './App.css';

const App: React.FC = () => {
  const [isUploadVisible, setIsUploadVisible] = useState<boolean>(false);
  
  const [images, setImages] = useState<(string | null)[]>(Array(5).fill(null));

  const handleImageUpload = (index: number, event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      const updatedImages = [...images];
      updatedImages[index] = imageUrl;
      setImages(updatedImages);
    }
  };

  return (
    <div className="app-container">
      {}
      <div className="diagram-section">
        <div className="main-circle">
          <span>البيع</span>
        </div>
        
        <div className="connection-ring"></div>

        {}
        <div 
          className={`node node-top clickable ${isUploadVisible ? 'active' : ''}`}
          onClick={() => setIsUploadVisible(!isUploadVisible)}
        >
          5 صور لسيارة
        </div>

        <div className="node node-right">نموذج البيع</div>
        <div className="node node-bottom">المدينة</div>
        <div className="node node-left">الموافقة على الشروط</div>
      </div>

      {}
      {isUploadVisible && (
        <div className="upload-viewer fade-in">
          <div className="header-row">
            <h2 className="title">تحميل صور السيارة</h2>
            <button className="close-btn" onClick={() => setIsUploadVisible(false)}>إغلاق ×</button>
          </div>
          
          <div className="images-grid">
            {images.map((img, index) => (
              <div key={index} className="image-card">
                <input 
                  type="file" 
                  id={`file-input-${index}`} 
                  accept="image/*" 
                  onChange={(e) => handleImageUpload(index, e)} 
                  hidden 
                />
                <label htmlFor={`file-input-${index}`} className="upload-label">
                  {img ? (
                    <img src={img} alt={`car-${index}`} className="preview" />
                  ) : (
                    <div className="placeholder">
                      <span className="plus-icon">+</span>
                      <span>صورة {index + 1}</span>
                    </div>
                  )}
                </label>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
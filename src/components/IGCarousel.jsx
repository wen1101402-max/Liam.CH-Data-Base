import React, { useState, useRef } from 'react';
import './IGCarousel.css';

const IGCarousel = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const scrollRef = useRef(null);

  const handleScroll = () => {
    if (scrollRef.current) {
      const index = Math.round(scrollRef.current.scrollLeft / scrollRef.current.clientWidth);
      setCurrentIndex(index);
    }
  };

  const scrollTo = (index) => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        left: index * scrollRef.current.clientWidth,
        behavior: 'smooth'
      });
      setCurrentIndex(index);
    }
  };

  const getImageUrl = (path) => {
    if (path.startsWith('http')) return path;
    const base = import.meta.env.BASE_URL;
    return path.startsWith('/') ? base + path.slice(1) : base + path;
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  return (
    <>
      <div className="carousel-container">
      <div 
        className="carousel-track" 
        ref={scrollRef}
        onScroll={handleScroll}
      >
        {images.map((src, idx) => (
          <div className="carousel-slide" key={idx}>
            <img 
              src={getImageUrl(src)} 
              alt={`Slide ${idx + 1}`} 
              loading="lazy" 
              onClick={toggleFullscreen}
              style={{ cursor: 'pointer' }}
            />
            <div className="watermark">
              <img src={getImageUrl('/logo.svg')} alt="Liam.CH Watermark" style={{ height: '35px', filter: 'drop-shadow(0px 1px 3px rgba(0,0,0,0.8))' }} />
            </div>
          </div>
        ))}
      </div>
      
            {/* Pagination Dots */}
      <div className="carousel-pagination">
        {images.map((_, idx) => (
          <span 
            key={idx} 
            className={`dot ${idx === currentIndex ? 'active' : ''}`}
            onClick={() => scrollTo(idx)}
          />
        ))}
      </div>
      
      {/* Swipe Indicator (Mobile Only) */}
      <div className="mobile-swipe-indicator">
        <span className="swipe-text">⟵ 左右滑動 ⟶</span>
      </div>
      
      {/* Navigation Arrows (Optional for desktop) */}
      {currentIndex > 0 && (
        <button className="carousel-btn prev" onClick={() => scrollTo(currentIndex - 1)}>‹</button>
      )}
      {currentIndex < images.length - 1 && (
        <button className="carousel-btn next" onClick={() => scrollTo(currentIndex + 1)}>›</button>
      )}
    </div>

    {isFullscreen && (
      <div className="fullscreen-overlay" onClick={toggleFullscreen}>
        <button className="fullscreen-close" onClick={toggleFullscreen}>✕</button>
        <img 
          src={getImageUrl(images[currentIndex])} 
          className="fullscreen-image" 
          alt={`Fullscreen ${currentIndex + 1}`} 
        />
        <div className="watermark" style={{ bottom: '30px', right: '30px' }}>
          <img src={getImageUrl('/logo.svg')} alt="Liam.CH Watermark" style={{ height: '50px', filter: 'drop-shadow(0px 1px 3px rgba(0,0,0,0.8))' }} />
        </div>
      </div>
    )}
    </>
  );
};

export default IGCarousel;

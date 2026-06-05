import React, { useState } from 'react';

const ImageSlider = ({ images, title }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  if (!images.length) return null;

  return (
    <div className="slider-container">
      <h3 className="slider-title">{title}</h3>
      <div className="slider">
        <button className="slider-btn prev" onClick={prevSlide}>‹</button>
        <div className="slider-image-wrapper">
          <img 
            src={images[currentIndex]} 
            alt={`${title} ${currentIndex + 1}`} 
            className="slider-image"
            loading="lazy"
          />
          <div className="slider-counter">
            {currentIndex + 1} / {images.length}
          </div>
        </div>
        <button className="slider-btn next" onClick={nextSlide}>›</button>
      </div>
    </div>
  );
};

export default ImageSlider;
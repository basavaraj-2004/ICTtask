import React, { useState, useEffect } from 'react';
import './ImageCarousel.css';

const ImageCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Add your 3 images here - replace with your photo paths
  // You can use:
  // 1. URLs: 'https://example.com/photo.jpg'
  // 2. Public folder: '/images/photo1.jpg' (add images to public/images/)
  // 3. Relative paths: require('../images/photo1.jpg')
  const images = [
    '/images/photo1.jpeg', // Your photo
    'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&h=600&fit=crop', // Replace with your photo 2
    '/images/photo3.jpeg', // Your photo
  ];

  // Auto-rotate images every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 4000); // Change image every 4 seconds

    return () => clearInterval(interval);
  }, [images.length]);

  const handlePrevious = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  return (
    <div className="carousel-container">
      <div className="carousel-track">
        {images.map((image, index) => (
          <div
            key={index}
            className={`carousel-slide ${
              index === currentIndex ? 'active' : ''
            }`}
            style={{
              backgroundImage: `url('${image}')`,
            }}
          >
            <div className="carousel-overlay"></div>
          </div>
        ))}
      </div>

      {/* Navigation Buttons */}
      <button className="carousel-button prev" onClick={handlePrevious}>
        ❮
      </button>
      <button className="carousel-button next" onClick={handleNext}>
        ❯
      </button>

      {/* Indicators */}
      <div className="carousel-indicators">
        {images.map((_, index) => (
          <button
            key={index}
            className={`indicator ${index === currentIndex ? 'active' : ''}`}
            onClick={() => setCurrentIndex(index)}
            aria-label={`Go to slide ${index + 1}`}
          ></button>
        ))}
      </div>
    </div>
  );
};

export default ImageCarousel;

import React, { useState, useEffect } from 'react';
import bannerImage1 from '../assets/img/banner-bg.png'; // Adjust paths accordingly
import bannerImage2 from '../assets/img/logoo2.png';
import bannerImage3 from '../assets/img/logoo3.png'; // Assuming you have 3 images

const Nav = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const images = [bannerImage1, bannerImage2, bannerImage3]; // Array of banner images

  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentSlide((prevSlide) => (prevSlide + 1) % images.length); // Loop through images
    }, 3000); // Slide changes every 3 seconds

    return () => clearInterval(slideInterval); // Cleanup interval on component unmount
  }, [images.length]);

  return (
    <>
      {/* Slider Section */}
      <div style={{ position: 'relative', width: '100vw', height: '500px', overflow: 'hidden' }}>
        <div
          style={{
            display: 'flex',
            width: `${images.length * 100}%`, // Adjust the width dynamically based on the number of images
            height: '100%',
            transition: 'transform 0.5s ease',
            transform: `translateX(-${currentSlide * (100 / images.length)}%)`, // Slide effect
          }}
        >
          {images.map((image, index) => (
            <img
              key={index}
              src={image}
              alt={`Banner ${index + 1}`}
              style={{ width: '100vw', height: '500px', objectFit: 'cover' }} // Full viewport width and height
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default Nav;

import React, { useEffect, useState } from 'react';
import '../styles/Header.css';

const slides = [
  {
    title: "Navgurukul: Empowering Change",
    image: 'ngo.jpg',
    caption: "Transforming lives through education and opportunity. Join us in making a difference! ",
  },
  {
    title: "Students' Projects",
    image: '/campusLifejpg.jpg',
    caption: "Innovative apps and websites built by our learners.",
  },
  {
    title: "Hackathons",
    image: '/hackathon.jpg',
    caption: "Real-time coding battles and creative problem solving.",
  },
  {
    title: "Campus Life",
    image: '/campus.jpg',
    caption: "A vibrant and supportive community environment.",
  },
  {
    title: "Exploring Opportunities",
    image: 'reward1.webp',
    caption: "Transforming lives through education and opportunity.",
  }
];

function Header() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="carousel">
      <div className="carousel-slide">
        <img
          src={slides[currentSlide].image}
          alt={slides[currentSlide].title}
          className="carousel-image"
        />
        <div className="carousel-overlay" />
        <div className="carousel-text">
          <h2 style={{color:'orange'}}>{slides[currentSlide].title}</h2>
          <p>{slides[currentSlide].caption}</p>
        </div>
      </div>
    </div>
  );
}

export default Header;

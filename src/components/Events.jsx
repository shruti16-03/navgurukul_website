import React, { useState } from 'react';
import '../styles/Events.css';

const Events = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const openModal = (imageSrc) => {
    setSelectedImage(imageSrc);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  return (
    <div className="events-wrapper">
      <h1 className="events-heading">NavGurukul Campus Life </h1>

      {/* 1. Daily Exercises */}
      <section className="event-section">
        <h2>Daily Exercises</h2>
        <p>
          At NavGurukul, we recognize the importance of physical well-being alongside academic growth. That's why we conduct daily exercise sessions for all campus members. These sessions include stretching, yoga, and basic fitness routines designed to energize the body and mind. By making exercise a regular part of our daily schedule, we help everyone develop healthy habits, reduce stress, and improve overall focus and productivity throughout the day, we believe that a healthy body supports a healthy mind, which is essential for effective learning and personal development.
        </p>
        <div className="event-images">
          {["exerc.jpg", "exerc1.jpg", "exerc2.jpg", "exerc3.jpg"].map((img, i) => (
            <div className="image-placeholder" key={i} onClick={() => openModal(img)}>
              <img src={img} alt={`Exercise ${i}`} />
            </div>
          ))}
        </div>
      </section>

      {/* 2. Growing Microgreens */}
      <section className="event-section">
        <h2>Growing Microgreens</h2>
        <p>
          At NavGurukul, the focus extends beyond academics to holistic well-being. We believe that health is as important as education, whether it’s through nutritious food or connecting with nature. Growing microgreens on campus is one such initiative—students learn to cultivate fresh, healthy greens that enrich their meals and promote better eating habits. This hands-on activity not only provides valuable knowledge about sustainable food practices but also encourages everyone to make mindful choices for their health and the environment.
        </p>
        <div className="event-images">
          {["microg2.jpg", "microg3.jpg", "microg1.jpg", "microg.jpg"].map((img, i) => (
            <div className="image-placeholder" key={i} onClick={() => openModal(img)}>
              <img src={img} alt={`Microgreen ${i}`} />
            </div>
          ))}
        </div>
      </section>
      <section className="event-section">
        <h2>Plantation for the Environment</h2>
        <p>
          Plantation activities at NavGurukul are a cornerstone of our commitment to environmental sustainability and ecological awareness. By organizing regular plantation drives, we aim to instill a sense of responsibility towards nature among all campus members. These initiatives involve planting a variety of trees, shrubs, and other greenery around the campus, which not only beautifies our surroundings but also contributes to cleaner air and a healthier ecosystem. Through hands-on participation, students and staff learn about the importance of trees in combating climate change, conserving biodiversity, and maintaining soil health. The plantation drives foster teamwork, patience, and a deep connection with the environment, encouraging everyone to adopt greener habits in their daily lives. By nurturing these plants and watching them grow, we are reminded of our ongoing role in protecting the planet for future generations, making plantation an integral part of our campus culture and environmental education.
        </p>
        <div className="event-images">
          {["plant.jpg", "plant1.jpg", "plant2.jpg", "plant3.jpg"].map((img, i) => (
            <div className="image-placeholder" key={i} onClick={() => openModal(img)}>
              <img src={img} alt={`Plantation ${i}`} />
            </div>
          ))}
        </div>
      </section>
      <section className="event-section">
        <h2>Sharing Circles</h2>
        <p>
          Sharing Circles are a vital part of our campus culture, providing a safe and supportive space for everyone to express their thoughts, feelings, and experiences. In these circles, participants gather in a respectful and non-judgmental environment, taking turns to share personal stories, challenges, achievements, or simply how their day went. The primary purpose of conducting Sharing Circles is to foster a sense of community, empathy, and mutual understanding among all members. By listening to each other, we build trust, break down barriers, and create deeper connections. These sessions help individuals feel heard and valued, encourage open communication, and promote emotional well-being. Sharing Circles also serve as a platform for conflict resolution, collective problem-solving, and celebrating successes together, making them an essential initiative for nurturing a positive and inclusive campus atmosphere.
        </p>
        <div className="event-images">
          {["sharingcircle.jpg", "sharingcircle1.jpg", "sharingcircle2.jpg", "sharingcircle3.jpg"].map((img, i) => (
            <div className="image-placeholder" key={i} onClick={() => openModal(img)}>
              <img src={img} alt={`Sharing Circle ${i}`} />
            </div>
          ))}
        </div>
      </section>
      {selectedImage && (
        <div className="modal" onClick={closeModal}>
          <span className="close-button">&times;</span>
          <img src={selectedImage} alt="Full view" className="modal-image" />
        </div>
      )}
    </div>
  );
};

export default Events;

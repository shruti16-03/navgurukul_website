import React from 'react';
import '../styles/Courses.css';

const Courses = () => {
return (
  // Courses Section
  
  <div className="courses-container">
    <h2 className="section-heading">Courses We Offer</h2>
     <p className="courses-intro">
        At Navgurukul, we offer 3 transformative, career-focused learning tracks that prepare students for the real world —
        from coding and data analytics to entrepreneurship.
     </p>
     <hr className="courses-divider" />
     
    <div className="course-row">
      <div className="course-text">
        <h3>School of Programming</h3>
        <p>
          Students learn web development, software engineering, data structures, and algorithms.
          The focus is on building real-world applications and becoming job-ready for tech roles.
        </p>
      </div>
      <div className="course-image">
        <img src="programming.webp" alt="School of Programming" />
      </div>
    </div>

    <div className="course-row reverse">
      <div className="course-text">
        <h3>School of Business</h3>
        <p>
          A space to explore entrepreneurship, personal finance, and investing. Learners gain
          exposure to the stock market, business models, and startup fundamentals.
        </p>
      </div>
      <div className="course-image">
        <img src="bussiness.png" alt="School of Business" />
      </div>
    </div>

    <div className="course-row">
      <div className="course-text">
        <h3>School of Data Analytics</h3>
        <p>
          Students are introduced to the world of data — learning Excel, SQL, Python, and basic
          statistics to become skilled data analysts or data-driven thinkers.
        </p>
      </div>
      <div className="course-image">
        <img src="dataA.jpg" alt="School of Data Analytics" />
      </div>
    </div>
  </div>
);
};

export default Courses;

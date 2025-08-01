import React from 'react';
import '../styles/AboutUs.css';
import Overview from '../components/Overview';
import Courses from '../components/Courses';

const AboutUs = () => {
  return (
    <>
      <div className="about-container" >
        {/* Hero Image with Quote */}
        <div className="hero-section">
          <img src="campus2.jpg" alt="NavGurukul Campus" className="hero-img" />
          <div className="quote-overlay">
            <h1>"Education is not a privilege, it’s a right — NavGurukul makes it reachable."</h1>
          </div>
        </div>

        <Overview />
      </div>

      {/* Key Facilities Section */}
  <div className="facilities-section">
  <h2 className="facilities-heading">Key Facilities at NavGurukul</h2>
  <div className="facilities-content">
    <div className="facilities-img">
      <img src="keyRes.png" alt="Facilities at NavGurukul" />
    </div>
    <div className="facilities-text">
       <ul className="facilities-list">
      <li>✔️ All expenses are paid by NavGurukul and free for the student</li>
      <li>✔️ Equipped with shared dorms, fully functional kitchen and other amenities of daily use</li>
      <li>✔️ Classrooms and large residential spaces</li>
      <li>✔️ Provision of laptop, internet, mentors, English classes, and mental health counselling</li>
    </ul>
    </div>
  </div>
</div>


      {/* Founder Section: outside the container for full width */}
      <div className="founder-section">
        <div className="inner">
          <h2 style={{ fontSize: '33px', fontFamily: 'inherit', color:'white' }}>How NavGurukul Was Founded</h2>
          <img src="/founder_img.jpeg" alt="Abhishek Gupta" className="founder-img" />
          <p style={{ fontSize: '30px' }}>Founder: <strong>Abhishek Gupta ( IIT Delhi )</strong></p>
          <div className="founder-text">
            <p>
              NavGurukul was founded by <strong>Abhishek Gupta</strong> with a vision to democratize education and empower
              youth from underserved communities. Having experienced the gaps in the traditional education system, Abhishek
              believed in creating an inclusive ecosystem where learning is free, relevant, and accessible to all.
            </p>
            <p>
              Starting with just a few students and a strong belief in the power of peer learning, NavGurukul has now grown
              into a national movement transforming hundreds of lives through residential programs in technology and personal
              development. His dedication to breaking the cycle of poverty through education continues to inspire many.
            </p>
          </div>
        </div>
      </div>

      {/* CEO Section */}
      <div className="about-container">
        <div className="ceo-section">
          <h2 style={{ fontSize: '33px', fontFamily: 'inherit', color : '#110b31ff' }}>Meet Our CEO: Nidhi Anarkat</h2>
          <div className="ceo-content">
            <img src="Nidhi.jpg" alt="Nidhi Anarkat" className="ceo-img" />
            <div className="ceo-text">
              <p>
                <strong>Nidhi Anarkat</strong> is the CEO of NavGurukul and plays a pivotal role in driving the organization's mission forward.
                With a strong background in education and social innovation, she believes deeply in the power of accessible, inclusive learning.
              </p>
              <p>
                Nidhi focuses on building safe and empowering environments where students — especially young women — can thrive emotionally,
                intellectually, and professionally. Under her leadership, NavGurukul has expanded its campuses, developed more
                learner-driven curricula, and emphasized gender inclusion at all levels.
              </p>
              <p>
                Her compassionate leadership and sharp vision are transforming how we think about education and opportunity in India.
              </p>
            </div>
          </div>
        </div>
      </div>
      <Courses />
    </>
  );
};

export default AboutUs;

import React from 'react';
import '../styles/Home.css';
import Header from '../components/Header';

const Home = () => {
  return (
    <>
      <Header />

      {/* Problem Section */}
      <section className="problem-section">
        <h2>The Problem</h2>
        <hr className="styled-hr" />
        <p style={{ marginBottom: '1rem', fontSize: '1.2rem' }}>
          In India, millions of youth from low-income backgrounds lack access to quality education and employment opportunities.
          Gender disparities further widen this gap, especially for young women who are often denied the chance to pursue higher education
          or professional careers due to socio-economic constraints.
          According to the 2021 National Sample Survey, only about 27% of rural girls aged 18-23 are enrolled in higher education, compared to 37% of boys. 
          Many government schools face teacher shortages and lack digital infrastructure, making it difficult for students to gain essential 21st-century skills.
          The digital divide is stark: less than 15% of rural households have access to a computer, and only 25% have internet connectivity (NFHS-5, 2019-21). 
          As a result, youth from marginalized communities are underrepresented in the technology sector, which offers some of the fastest-growing and best-paying jobs in India.
        </p>
      </section>
      <section className="mission-vision-section">
        <h2>Our Mission & Vision</h2>
        <hr className="styled-hr" />

        <div className="mission-content">
    <div className="mission-text">
      <p>
          <strong>Mission:</strong> To provide quality education and life skills to underprivileged youth, especially girls, through a free
          one-year residential program in software engineering. We are committed to nurturing holistic growth by fostering critical thinking, leadership, and digital literacy, enabling our students to become confident, self-reliant, and socially responsible individuals. Our mission extends beyond academics, aiming to create a supportive community that encourages lifelong learning and empowers youth to drive positive change in their families and society.
        </p>
      <p>
          <strong>Vision:</strong> A world where everyone has the opportunity to learn, grow, and lead—regardless of their background. We envision an inclusive society where education and leadership are accessible to all, empowering individuals to break the cycle of poverty and become changemakers in their communities.
        </p>
    </div>
    
    <div className="mission-image">
      {/* Add your image below */}
      <img src="campus.jpg" alt="Mission Illustration" />
    </div>
  </div>
</section>

        

      {/* Programs Section */}
      <section className="programs-section">
  <h2>Digital Initiatives</h2>
  <hr className="styled-hr" />
  <div className="program-list">

    <div className="program-card">
      <h3>Meraki Program</h3>
      <p>Self-paced digital foundation course delivered in rural and semi-urban schools to introduce students to basic coding and life skills.</p>
      <a href="https://navgurukul.org/meraki" target="_blank" rel="noopener noreferrer">Explore Meraki</a>
    </div>

    <div className="program-card">
      <h3>Zuvy</h3>
      <p>Zuvy is an online platform where students can continue their learning journey after Meraki or residential programs with structured content and mentorship.</p>
      <a href="https://zuvy.org" target="_blank" rel="noopener noreferrer">Explore Zuvy</a>
    </div>

    <div className="program-card">
      <h3>Code India Fellowship</h3>
      <p>A prestigious fellowship where passionate individuals work with government schools to bring digital education to underserved regions of India.</p>
      <a href="https://www.codeindiafellowship.org/" target="_blank" rel="noopener noreferrer">Explore CIF</a>
    </div>
  </div>
</section>

      {/* Impact Section */}
<section className="impact-new-section">
  <div className="impact-container">
    {/* Left Text */}
    <div className="impact-text">
  <h2>Empowering Youth, Transforming Futures</h2>
  <p>
    NavGurukul offers free residential software education to underprivileged youth, especially young women—helping them build careers, confidence, and a better future.
  </p>
</div>

    {/* Right Stats */}
    <div className="impact-stats">
      <div className="impact-card pink">
        <h3>890+</h3>
        <p>Lives Transformed<br /><span>Students placed across Tech Industries</span></p>
      </div>
      <div className="impact-card blue">
        <h3>2.8 LPA</h3>
        <p>Average salaries secured by students<br /><span>the highest being 8LPA</span></p>
      </div>
      <div className="impact-card orange">
        <h3>98%</h3>
        <p>Student strength consists of girls<br /><span>from marginalized communities</span></p>
      </div>
      <div className="impact-card green">
        <h3>23+ Crore</h3>
        <p>Alumni<br /><span>Collectively earned annually </span></p>
      </div>
    </div>
  </div>
</section>


      {/* Get Involved Section */}
      {/* Get Involved Section */}
<section className="get-involved-section">
  <h2>Get Involved</h2>
  <p style={{ fontSize: '20px', fontFamily: 'sans-serif' }}>
    There are many ways to become a part of the NavGurukul family. <br />
    Your time, skills, and support can make a significant difference in the lives of many.
  </p>

  <div className="involvement-cards">
    <div className="involve-card">
      <h3>Donate</h3>
      <p>Help us provide free education and housing to more students by supporting our mission financially.</p>
    </div>
    <div className="involve-card">
      <h3>Volunteer</h3>
      <p>Share your time or expertise to mentor students or support operations—it takes a village to raise leaders.</p>
    </div>
    <div className="involve-card">
      <h3>Partner With Us</h3>
      <p>Collaborate to scale impact, bring new opportunities, or support with resources and infrastructure.</p>
    </div>
  </div>
</section>


<section className="testimonials-section">
  <h2>Success Stories</h2>

  {/* Card 1 - Left Photo */}
  <div className="testimonial-zigzag left">
    <div className="testimonial-photo-box">
      <img src="riyariys.jpg" alt="Riya" />
     <div className="testimonial-text2">   
      <h4>Riya Riya</h4>
      <span className="testimonial-role">Graduate, 2021</span>
    </div>  
    </div>
    <div className="testimonial-text">  
      <p>Before NavGurukul, I had never touched a computer. With the right guidance and support, I became a software developer. Today, I support my family with pride and independence.</p>
    </div>
  </div>

  {/* Card 2 - Right Photo */}
    <div className="testimonial-zigzag right">
    <div className="testimonial-photo-box">
      <img src="riyariys.jpg" alt="Riya" />
     <div className="testimonial-text2">   
      <h4>Riya Riya</h4>
      <span className="testimonial-role">Graduate, 2021</span>
    </div>  
    </div>
    <div className="testimonial-text">  
      <p>Before NavGurukul, I had never touched a computer. With the right guidance and support, I became a software developer. Today, I support my family with pride and independence.</p>
    </div>
  </div>

  {/* Card 3 - Left Photo */}
    <div className="testimonial-zigzag left">
    <div className="testimonial-photo-box">
      <img src="riyariys.jpg" alt="Riya" />
     <div className="testimonial-text2">   
      <h4>Riya Riya</h4>
      <span className="testimonial-role">Graduate, 2021</span>
    </div>  
    </div>
    <div className="testimonial-text">  
      <p>Before NavGurukul, I had never touched a computer. With the right guidance and support, I became a software developer. Today, I support my family with pride and independence.</p>
    </div>
  </div>

  {/* Card 4 - Right Photo */}
  <div className="testimonial-zigzag right">
    <div className="testimonial-photo-box">
      <img src="riyariys.jpg" alt="Riya" />
     <div className="testimonial-text2">   
      <h4>Riya Riya</h4>
      <span className="testimonial-role">Graduate, 2021</span>
    </div>  
    </div>
    <div className="testimonial-text">  
      <p>Before NavGurukul, I had never touched a computer. With the right guidance and support, I became a software developer. Today, I support my family with pride and independence.</p>
    </div>
  </div>
</section>




      {/* Partners Section */}
<section className="partners-section">
  <h2>Our Supporters</h2>
  <hr className="styled-hr" />
  <div className="logo-cloud">
    <a href="https://www.accenture.com" target="_blank" rel="noopener noreferrer">
      <img src="accenture1.png" alt="Accenture" className='imghover'/>
    </a>
    <a href="https://www.amazon.in" target="_blank" rel="noopener noreferrer">
      <img src="amazon.png" alt="Amazon" className='imghover'/>
    </a>
    <a href="https://www.microsoft.com" target="_blank" rel="noopener noreferrer">
      <img src="microsoft1.png" alt="Microsoft" className='imghover'/>
    </a>
    <a href="https://home.kpmg/in/en/home.html" target="_blank" rel="noopener noreferrer">
      <img src="kpmg2.png" alt="KPMG" className='imghover'/>
    </a>
  </div>
</section>

    </>
  );
};

export default Home;

import React from 'react';
import '../styles/Enroll.css';

const Enroll = () => {
  return (
    <div className="enroll-page">
      <header className="enroll-header">
        <h1>Enroll at Navgurukul</h1>
        <p>Begin your transformative journey through education, empowerment, and community.</p>
      </header>

      <section className="enroll-section">
        <h2>Eligibility Requirements</h2>
        <ul>
          <li>Minimum education level: 10th grade passed</li>
          <li>Must be able to commit full-time for the course duration</li>
          <li>Age: 17 to 28 years</li>
        </ul>
      </section>

      <section className="enroll-section">
        <h2>Programs Offered</h2>

        <div className="program-card">
          <h3>SOP (School of Programming)</h3>
          <p><strong>Duration:</strong> 15–18 months</p>
          <p>
            <strong>Overview:</strong> SOP is a comprehensive programming course that helps students build modern websites
            and apps. It focuses on web development, app development, and career-ready technical skills.
          </p>
          <p>
            <strong>Course:</strong> Web Development — covering HTML, CSS, JavaScript, Git, Node.js, React, DSA, and soft skills.
          </p>
          <p><strong>Assessments:</strong> Weekly projects, peer reviews, and final capstone project evaluations.</p>
        </div>

        <div className="program-card">
          <h3>SOB (School of Business)</h3>
          <p><strong>Duration:</strong> 12 months</p>
          <p>
            <strong>Overview:</strong> SOB prepares students for real-world roles in startups and business environments.
            It builds entrepreneurial thinking and practical business knowledge.
          </p>
          <p>
            <strong>Focus Areas:</strong> Communication, business English, sales strategies, marketing fundamentals.
          </p>
          <p>
            <strong>Skill Requirements:</strong> Strong interpersonal skills, ability to work in team settings, and an interest in business.
          </p>
        </div>

        <div className="program-card">
          <h3>SOD (School of Data Analytics)</h3>
          <p><strong>Duration:</strong> 12–15 months</p>
          <p>
            <strong>Overview:</strong> SODA trains students to analyze data, build insights, and make data-driven decisions.
            It's a perfect mix of statistics, programming, and business acumen.
          </p>
          <p>
            <strong>Modules:</strong> Excel, SQL, Python, statistics, data visualization (Tableau/Power BI), and problem-solving.
          </p>
          <p>
            <strong>Tools:</strong> Google Sheets, Jupyter, Python Libraries, open-source data platforms.
          </p>
        </div>
      </section>

      <section className="enroll-section">
        <h2>Enrollment Steps</h2>
        <ol>
          <li>
            Visit the official enrollment page:{" "}
            <a
              href="https://admissions.navgurukul.org/"
              target="_blank"
              rel="noopener noreferrer"
            >
              https://admissions.navgurukul.org/
            </a>
          </li>
          <li>Fill out the application form with personal and educational details</li>
          <li>Complete an aptitude test based on the program you are applying for</li>
          <li>Attend an interview round</li>
          <li>Clear the minimum marks required to qualify for the program</li>
        </ol>
      </section>
    </div>
  );
};

export default Enroll;

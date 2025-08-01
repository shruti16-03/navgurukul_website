import React from 'react';
import '../styles/Details.css';

export const Details = () => {
  return (
    <div className="council-details-container">
     <div className="day-at-navgurukul-section">
        <div className="overlay-content">
          <p className="intro-paragraph">
           <p className="monthly-details">
              Curious about what keeps the Navgurukul campus running smoothly? Let’s dive into the key monthly responsibilities taken up by our students that foster ownership, discipline, and a strong sense of community...
           </p>
          </p>
        </div>
      </div>
      <h3 className="subheading">Monthly Responsibilities</h3>
      <hr className='horizontal-lin'></hr>
      <p className="monthly-details">
        Beyond daily routines, students at Navgurukul engage in monthly responsibilities that foster ownership and teamwork. In monthly meetings, they plan and execute various activities that enhance community living. These include kitchen duties, reward celebrations, and maintaining campus cleanliness. Each student contributes to a positive environment, learning valuable life skills along the way.
      </p>
      <div className="monthly-responsibility-images">
      <div className="image-card">
        <img src="reward2.jpg" alt="Reward Celebration" />
        <p>Reward Celebration</p>
      </div>  
       <div className="image-card">
        <img src="teamwork.jpg" alt="Teamwork Activity" />
        <p>Teamwork Activity</p>
      </div>
      <div className="image-card">
        <img src="/images/monthly1.jpg" alt="Kitchen Duty" />
        <p>Kitchen Duty</p>
      </div>
     <div className="image-card">
       <img src="clean.jpg" alt="Classroom Cleaning" />
       <p>Classroom Cleaning</p>
      </div>
     
</div>

      <div className="monthly-responsibility-card">
  <h4>🔹 Key Monthly Responsibilities</h4>
  <ul className="responsibility-list">
    <li>
      <strong>Participate in kitchen duties (twice a month):</strong> Every student takes turns helping in the kitchen, including tasks like meal preparation, serving, and cleaning. This builds discipline, respect for shared spaces, and teamwork.
    </li>
    <li>
      <strong>Celebrate monthly reward events:</strong> At the end of each month, we organize fun events to recognize students who have shown outstanding performance, responsibility, or growth — helping create a positive and motivated environment.
    </li>
    <li>
      <strong>Organize and maintain classroom cleanliness:</strong> Students are assigned regular duties to ensure that learning spaces remain tidy, hygienic, and well-organized. This instills a sense of responsibility and care for shared resources.
    </li>
    <li>
      <strong>Promote teamwork and ownership:</strong> Students are encouraged to take initiative in group activities, share responsibilities, and help peers — fostering leadership, collaboration, and accountability.
    </li>
    <li>
      <strong>Participate in campus-wide planning and initiatives:</strong> Learners contribute ideas and effort towards larger campus goals like event planning, workshops, or community outreach. This empowers them to think beyond individual tasks and act for collective impact.
    </li>
  </ul>
</div>


 {/* 🟣 Blurred Background Section for "A Day at Navgurukul" */}
      <div className="day-at-navgurukul-section">
        <div className="overlay-content">
          <h2 className="title" style={{color:"white"}}>A Day at Navgurukul</h2>
          <hr className='horizontal-lin' />
          <p className="intro-paragraph">
           Let's take a closer look at a typical day in the life of a NavGurukul student, where learning, growth, and community come together in a vibrant and supportive environment.
          </p>
        </div>
      </div>



{/* Schedule Section */}
<h3 className="subheading">Daily Schedule</h3>
<hr className='horizontal-lin' />
  <div className="schedule-table-container">
  <table className="schedule-table">
    <thead>
      <tr>
        <th>Time</th>
        <th>Activity</th>
      </tr>
    </thead>
    <tbody>
      <tr><td>6:30 – 7:15 AM</td><td> Exercise</td></tr>
      <tr><td>8:45 AM</td><td>Breakfast</td></tr>
      <tr><td>9:00 – 9:10 AM</td><td> Anapana (Mindfulness)</td></tr>
      <tr><td>9:15 AM – 1:00 PM</td><td> First Coding Session</td></tr>
      <tr><td>1:00 – 2:00 PM</td><td> Lunch Break</td></tr>
      <tr><td>2:00 – 5:00 PM</td><td> Second Coding Session</td></tr>
      <tr><td>5:00 – 6:00 PM</td><td> Recreation</td></tr>
      <tr><td>6:00 – 6:30 PM</td><td> Snacks Break</td></tr>
      <tr><td>6:30 – 8:00 PM</td><td> Third Coding Session</td></tr>
      <tr><td>8:00 – 8:30 PM</td><td> Reflection Time</td></tr>
      <tr><td>8:30 PM</td><td> Dinner</td></tr>
    </tbody>
  </table>
</div>
</div>
  );
}

import React from 'react';
import '../styles/Council&Details.css';

const councilRoles = [
 
  {
    name: "ISHIKA YADAV",
    title: "Discipline Coordinator",
    description: "Ensures discipline by checking timely attendance and participation, handles misconduct issues, and promotes respectful behavior, encourages a positive learning environment by addressing issues like phone usage and maintaining punctuality.",
    image: "Ishika.jpg"
  },
  {
    name: "SARIKA BAUDDHA",
    title: "Discipline Coordinator",
    description: "Supports the discipline system by enforcing rules, maintaining punctuality records, and encouraging a focused learning environment, responsible for maintaining discipline, checking attendance, and ensuring students adhere to campus rules.",
    image: "sarika.webp"
  },
  {
    name: "BHAWANA NIMBAWAT",
    title: "Facilities Manager",
    description: "Manages classroom cleanliness, assigns rooms, supervises cleaning supplies distribution, and ensures hygiene standards, takes care of the campus facilities, including classrooms, dormitories, and common areas, ensuring they are clean and well-maintained.",
    image: "bhawna.jpg"
  },
  {
    name: "AROHI SINGH",
    title: "Food Coordinator",
    description: "Manages kitchen turns, prepares monthly grocery lists, ensures fair food distribution, and maintains meal quality. Monitors food waste and student feedback. Ensures all dietary needs are met, regularly checks kitchen supplies and coordinates with the kitchen team.",
    image: "aru.jpg"
  },
   {
    name: "DUEGESHWARI",
    title: "Health Coordinator",
    description: "Provides medicine and health support to students, keeps track of medical needs, and ensures the first-aid kits are well stocked, ensures students' health and wellness by organizing regular health check-ups, maintaining hygiene standards, and providing mental health support.",
    image: "durga.jpg"
  },
  {
    name: "YOGYATA DANGWAL",
    title: "Hackathon Coordinator",
    description: "Organizes hackathons, manages registrations, coordinates with mentors, and ensures a smooth event experience for participants, unites students in a collaborative coding environment, fostering innovation and teamwork through regular hackathons and coding challenges.",
    image: "yogyata.webp"
  },
  {
    name: "LALIMA",
    title: "Outreach Coordinator",
    description: "Edit videos, manage social media posts, and coordinate with the media team to promote Navgurukul's events and achievements. keeps the community engaged through regular updates and creative content, works closely with the media team to create engaging content for social media platforms.",
    image: "lalima.webp"
  },

  {
    name: "NISHA CHAUDHARY",
    title: "IT Coordinator",
    description: "Distributes laptops, maintains technical devices, resolves basic tech issues, and helps organize digital resources, responsible for managing the IT infrastructure, ensuring all devices are functional, and providing technical support to students and staff.",
    image: "/images/it.jpg"
  },
  
  {
    name: "JAYA DUBEY ( SOP )",
    title: "Academic Facilitator",
    description: "Solves coding doubts, helps in project planning, and provides peer-to-peer academic support to students, organizes doubt sessions, assists in curriculum flow, and ensures students grasp core programming concepts.",
    image: "jaya2.jpg"
  },
  {
    name: "SARMISTHA ( SOD )",
    title: "Academic Facilitator",
    description: "Guides juniors in academics, manages doubt sessions, and helps maintain curriculum flow for the cohort.",
    image: "/images/academic.jpg"
  },
  {
    name: "PRIYANKA KOTHIMARE",
    title: "Placement Coordinator",
    description: "Guides and supports students during placement season, shares job/internship updates, and prepares resume/mock interviews. Points students towards career opportunities, conducts mock interviews, and provides resume-building workshops to enhance employability.",
    image: "priyanka.webp"
  },
  {
    name: "MUSKAN SINGH",
    title: "English Coordinator",
    description: "Conducts English learning sessions, maintains vocabulary lists, and encourages speaking and writing practice, ensures students develop strong English communication skills through regular practice and interactive sessions.",
    image: "muskan.jpeg"
  },
  {
    name: "MAMTA DANGWAL",
    title: "English Coordinator",
    description: "Supports English development through reading clubs, speaking circles, and regular grammar practice sessions, encourages students to enhance their English language skills through interactive sessions and practical exercises.",
    image: "/images/english.jpg"
  }
];

const CouncilAndDetails = () => {
  return (
    <div className="council-details-container">
    <h1 className="events-heading">What we do </h1>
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
  <h4> Key Monthly Responsibilities</h4>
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

{/* Council Section with Dark Background */}
{/* Full-width Dark Background for Council Section */}
<div className="council-section-wrapper">
  <div className="council-section-bg">
    <h2 className="title" style={{color: 'white'}}>Council Members & Their Roles</h2>
    <hr className='horizontal-lin' style={{color:'white'}}/>

    <p className="council-intro">
      <span>Navgurukul</span> is all about a <strong>Student-led campus</strong> where we form <span>councils</span> that take charge of specific responsibilities across various aspects of daily life. 
      These councils are created not only to manage essential duties like food, health, academics, cleanliness, discipline, and technical support, 
      but also to instill a strong sense of ownership, leadership, and teamwork among the students. 
      For each council post, one or two responsible and proactive learners are selected based on their skills, interest, and commitment to the community. 
      These council members play a <span>key role</span> in maintaining the smooth functioning of the campus while nurturing their own <span>leadership capabilities</span>.
    </p>

    <div className="council-role-grid">
      {councilRoles.map((role, index) => (
        <div className={`council-role-card ${index % 2 === 0 ? 'row' : 'row reverse'}`} key={index}>
          <div className="council-role-image">
            <img src={role.image} alt={role.title} />
            <h4 className="council-name">{role.name}</h4>
          </div>
          <div className="council-role-text">
            <h3>{role.title}</h3>
            <p>{role.description}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
</div>

</div>
  );
};

export default CouncilAndDetails;


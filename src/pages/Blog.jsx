import React, { useState } from "react";
import "../styles/Blog.css";
import Events from "../components/Events";

const blogs = [
  {
    id: 1,
    title: "Coding Hackathon",
    content:
      "Teams worked overnight building innovative applications with real-world impact. From weather dashboards to job portals, creativity knew no limits. This hackathon showcased the power of collaboration and rapid prototyping. It is a thrilling experience where students transformed ideas into functional software in just 24 hours. The energy, teamwork, and problem-solving skills on display were truly inspiring.",
    category: "Hackathon",
    images: ["codhack3.jpg", "codhack.jpg", "codhack1.jpg", "codhack2.jpg", "coding.jpg"],
  },
  {
    id: 2,
    title: "Waste Segregation Hackathon",
    content:
      "This unique event focused on solving local waste management issues through digital solutions like smart bin trackers and awareness apps. To develop smart and effective solutions for identifying, classifying, and segregating different types of waste — biodegradable, recyclable, and hazardous. The goal was to create a cleaner, greener environment through technology.Proper segregation reduces landfill pressure, boosts recycling, and helps protect the environment",
    category: "Hackathon",
    images: ["wasteSeg.webp", "wasteSeg3.jpg", "wasteSeg1.jpg","wasteSeg2.jpg"],
  },
  {
    id: 3,
    title: "English Hackathon",
    content:
      "An interactive sprint to improve communication. Students built vocabulary games, storytelling tools, and public speaking platforms. It is a fun way to enhance language skills while coding. Till now, we have done lots of hackathons in English, where we have performed skits, done debates, sang songs, made videos, and created games to improve our English skills.",
    category: "Hackathon",
    images: ["eng.jpg", "hac2.webp", "enghac.jpg"],
  },
  {
    id: 4,
    title: "Company Visit: KPMG Career Session",
    content: `Sharing some glimpses of the KPMG session held on July 24th, 2025. A team of professionals from KPMG across domains—finance, HR, tech, UI/UX, talent acquisition—visited our Sarjapur Campus and held impactful one-on-one sessions with students.

They shared:
- Career opportunities
- Tech skill expectations
- Modern tool demands
- Resume and LinkedIn tips
- Personal growth mindset
- The value of skills and education

They also offered mock interviews for interested students. A truly informative and motivational day for both students and the visiting team.`,
    category: "Events",
    images: ["kpmgVisit.jpg", "kpmgVisit2.webp", "kpmgVisit3.webp"]
  },
  {
    id: 5,
    title: "Art of Living: Meditation & Mindfulness",
    content: `Ratnanjali ji graciously brought the Art of Living program to our campus and sponsored participation for every student. The course spanned six days, with half the cohort attending during the first three days and the rest following in the next three days—mirroring the city‑course format of 18–20 hours over six days (about 1 to 1:30 hours/day).

The sessions focused on cultivating a peaceful mind, learning responsibility, and enhancing relationships. Specifically, we practiced key breathing techniques:
- Sudarshan Kriya – a powerful rhythmic breathing method shown to reduce stress and enhance mental clarity.
- Additional Pranayamas and guided meditations taught during the course deepened focus and emotional well‑being.

We also had practical workshops:
- Crafting impactful resumes
- Personal development discussions
- Group activities and interactive circle games
- A creative “spirit animal” activity where students shared traits reflecting their inner strengths

The overall experience was deeply transformative—mental relaxation, emotional release, improved concentration, and renewed energy. Our students left feeling rejuvenated and equipped with lifelong tools for calm and purpose.`,
    category: "Events",
    images: ["AIL1.jpg", "AIL3.jpg", "AIL2.jpg", "AIL5.jpg", "AILL6.jpg", "AIL.jpg", "AIL8.jpg"]
  },
  {
  id: 6,
  title: "Stories of Change",
  category: "Personal Stories",
  videos: [
    {
      link: "https://www.youtube.com/embed/VIDEO_ID1",
      text: "Shruti’s journey from a small village to becoming a web developer."
    },
    {
      link: "https://www.youtube.com/embed/VIDEO_ID2",
      text: "Ravi overcame language barriers and found confidence in tech."
    },
    {
      link: "https://www.youtube.com/embed/VIDEO_ID3",
      text: "Anjali shares how NavGurukul helped her support her family."
    }
  ]
}

  ,
  {
    id: 7,
    title: "Global Movement: Women in Tech",
    content: `A group of representatives from the global Women in Tech (WIT) movement visited our campus for an engaging and inspiring session.

They began by introducing the mission and vision of WIT—promoting diversity and inclusion in the tech world. Students learned about the organization's work, its global impact, and the importance of women empowerment in technology.

The session also included:
- A hands-on workshop on crafting impactful resumes
- Fun and interactive games to spark creativity and collaboration
- A unique activity where students shared their "spirit animal" and what it represents about their personality

It was an insightful and empowering experience that left students motivated to pursue tech careers with confidence and purpose.`,
    category: "Events",
    images: [
      "womenintech.jpg",
      "womenintech1.jpg",
      "womenintech2.jpg",
      "womenintech3.jpg",
      "womenintech4.jpg"
    ]
  },
  {
    id: 8,
    title: "Organization Visit: Xelevate",
    content: `Xelevate, a leading tech company, visited our campus to share insights on their innovative projects and career opportunities. Their team conducted interactive sessions on the latest technologies, including AI and machine learning, and how they are transforming industries. We were honoured to host Nudge team, including their members from Germany, who shared their global perspective on tech trends and career paths.Our students had the chance to engage with industry experts, ask questions, and learn about the skills needed to thrive in the tech world. It was an inspiring experience that opened new horizons for our learners. The Nudge team visited to survey how our organization operates, who supports it, and how students are empowered to learn and grow. They were impressed by the dedication and enthusiasm of our students, and they shared valuable insights on how to succeed in the tech industry.`,
    category: "Events",
    images: ["xelevate.jpg","xelevate1.jpg", "xelevate2.jpg", "xelevate4.jpg", "xelevate3.jpg", "xelevate6.jpg", "xelevate5.jpg"]
  }
];

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState("Hackathon");

  const filteredBlogs = blogs.filter(
    (blog) => blog.category === selectedCategory
  );

  const renderCarousel = () => {
    if (selectedCategory === "Hackathon") {
      return (
        <div className="carousel">
          <div className="carousel-slide">
            <img src="hac2.webp" alt="Hackathon Highlight" />
            <div className="overlay">
              <h1>Hackathon Highlights</h1>
              <p>
                Hackathons are intensive events where students brainstorm, code,
                and present projects to solve real problems. It builds
                collaboration, speed, and creativity.
              </p>
            </div>
          </div>
        </div>
      );
    } else if (selectedCategory === "Events") {
      return (
        <div className="carousel">
          <div className="carousel-slide">
            <img src="events.jpg" alt="Events Highlight" />
            <div className="overlay">
              <h1>Events at NavGurukul</h1>
              <p>
                Guest lectures, company visits, and cultural sessions give
                students exposure to the world beyond the campus.
              </p>
            </div>
          </div>
        </div>
      );
    } else if (selectedCategory === "Personal Stories") {
      return (
        <div className="carousel">
          <div className="carousel-slide">
            <img src="reward2.jpg" alt="Personal Story" />
            <div className="overlay">
              <h1>Inspiring Journeys</h1>
              <p>
                Hear the stories of students who’ve overcome challenges and
                transformed their lives through code and courage.
              </p>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <>
      <Events />

      {/* Category Filters */}
      <div className="blog-filters">
        {["Hackathon", "Events", "Personal Stories"].map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={selectedCategory === cat ? "active" : ""}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="blog-wrapper">
        {/* Hero Carousel Section */}
        {renderCarousel()}

        {/* Blog Cards */}
        <div className="blog-list">
          {filteredBlogs.map((blog) => (
            <div key={blog.id} className="blog-card">
              {blog.videos ? (
                blog.videos.map((video, index) => (
                  <div key={index} className="video-card">
                    <div className="video-frame">
                      <iframe
                        src={video.link}
                        title={`video-${index}`}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      ></iframe>
                    </div>
                    <p className="video-caption">{video.text}</p>
                  </div>
                ))
              ) : blog.image ? (
                <img src={blog.image} alt={blog.title} className="blog-image" />
              ) : blog.images && (
                <div className="carousel-images">
                  {blog.images.map(
                    (src, index) =>
                      src && <img key={index} src={src} alt={`Slide ${index}`} />
                  )}
                </div>
              )}

              {/* Content only if present */}
              {blog.content && (
                <div className="blog-content">
                  <h3 style={{ marginBottom: "20px" }}>{blog.title}</h3>
                  {blog.content.includes('\n') ? (
                    <pre style={{ whiteSpace: "pre-wrap", fontFamily: "inherit", lineHeight: '1.6' }}>
                      {blog.content}
                    </pre>
                  ) : (
                    <p style={{ letterSpacing: "1px" }}>{blog.content}</p>
                  )}
                  <span className="blog-tag">{blog.category}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Blog;


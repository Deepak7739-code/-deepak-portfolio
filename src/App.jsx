
import "./App.css";
import { useEffect, useState } from "react";
import { useRef } from "react";

const skills = [
  "Python", "C", "C++", "SQL", "JavaScript",
  "HTML", "CSS", "Data Science", "Machine Learning",
  "React", "Pandas", "NumPy"
];

const projects = [
  {
    number: "01",
    title: "CLI Expense Tracker",
    category: "PYTHON DEVELOPMENT",
    description: "A Python-based expense tracker with CSV storage, expense calculations and error handling.",
    tech: ["Python", "CSV", "File Handling"]
  },
  {
    number: "02",
    title: "Data Analytics Projects",
    category: "DATA SCIENCE",
    description: "Practical data analysis and exploration using Python and data science libraries.",
    tech: ["Python", "Pandas", "NumPy"]
  },
  {
    number: "03",
    title: "AI & ML Projects",
    category: "ARTIFICIAL INTELLIGENCE",
    description: "A space to showcase machine learning experiments and future AI projects.",
    tech: ["Python", "Machine Learning", "AI"]
  }
];

function App() {

  const roles = [
    "Data Science & AI Developer",
    "Machine Learning Enthusiast",
    "Python Developer",
    "CSE Student"
  ];

  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [mousePosition, setMousePosition] = useState({
  x: 0,
  y: 0
});

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let index = 0;

    const typing = setInterval(() => {
      index++;
      setTypedText(currentRole.slice(0, index));

      if (index >= currentRole.length) {
        clearInterval(typing);
        setTimeout(() => {
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }, 1600);
      }
    }, 90);

    return () => clearInterval(typing);
  }, [roleIndex]);




useEffect(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show-section");
        }
      });
    },
    { threshold: 0.15 }
  );

  const sections = document.querySelectorAll(".section");

  sections.forEach((section) => {
    section.classList.add("hidden-section");
    observer.observe(section);
  });

  return () => observer.disconnect();
}, []);




  return (
    
    <div
    
  className="portfolio"
  onMouseMove={(e) =>
    setMousePosition({
      x: e.clientX,
      y: e.clientY
    })
  }
>
  <div
  className="cursor-glow"
  style={{
    left: `${mousePosition.x}px`,
    top: `${mousePosition.y}px`
  }}
></div>
      
          <div className="solar-system">
  <div className="sun"></div>

  <div className="orbit orbit-1">
    <div className="planet mercury"></div>
  </div>

  <div className="orbit orbit-2">
    <div className="planet venus"></div>
  </div>

  <div className="orbit orbit-3">
    <div className="planet earth"></div>
  </div>

  <div className="orbit orbit-4">
    <div className="planet mars"></div>
  </div>

  <div className="orbit orbit-5">
    <div className="planet jupiter"></div>
  </div>

  <div className="orbit orbit-6">
    <div className="planet saturn">
      <span></span>
    </div>
  </div>
</div>


      <nav className="navbar">
        <a href="#home" className="logo">DK<span>.</span></a>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#achievements">Achievements</a>
          <a href="#contact">Contact</a>
         

        </div>
        <a href="#contact" className="nav-btn">Let's Talk ↗</a>
      </nav>

      <main>
        <section className="hero" id="home">
          <div className="hero-glow"></div>



         





          <div className="hero-content">
            <div className="availability">
              <span className="green-dot"></span>
              OPEN TO OPPORTUNITIES
            </div>

            <p className="eyebrow">HELLO, I'M DEEPAK KUMAR</p>
            <div className="typing-role">
  <span>{typedText}</span>
  <span className="typing-cursor">|</span>
</div>
            <h1>
              Building ideas<br />
              into <span>digital</span><br />
              experiences.
            </h1>
            <p className="hero-description">
              Computer Science Engineering student passionate about
              Data Science, Artificial Intelligence and building
              meaningful technology.
            </p>

            <div className="hero-actions">
                 <a href="#projects" className="primary-btn">
                        Explore My Work ↗
                 </a>

                 <a href="#about" className="secondary-btn">
                          More About Me ↓
                </a>

              <a
                    href="/Deepak_Kumar_Resume.pdf"
                     target="_blank"
                      rel="noreferrer"
                     className="secondary-btn"
                   >
                    View Resume ↗
                   </a>
                </div>

            <div className="hero-stats">
              <div><strong>03+</strong><small>Core Domains</small></div>
              <div><strong>12+</strong><small>Technical Skills</small></div>
              <div><strong>2027</strong><small>Graduation</small></div>
            </div>
          </div>

          <div className="hero-card">
            <div className="card-top">
              <span>DEVELOPER PROFILE</span>
              <span className="card-symbol">✳</span>
            </div>


           <div className="avatar">
  <img src="/profile.jpg.jpeg" alt="Deepak Kumar" />
</div>



            <h2>Deepak Kumar</h2>
            <p>Data Science & AI Enthusiast</p>
            <div className="card-line"></div>
            <div className="card-detail"><span>EDUCATION</span><b>B.Tech CSE</b></div>
            <div className="card-detail"><span>FOCUS</span><b>AI / Data Science</b></div>
            <div className="card-detail"><span>LOCATION</span><b>Bihar, India</b></div>
            <div className="card-footer">CURIOUS MIND. CREATIVE BUILDER.</div>
            <div className="profile-socials">
  <a href="https://github.com/Deepak7739-code" target="_blank" rel="noreferrer">
    GitHub ↗
  </a>

  <a href="https://www.linkedin.com/in/deepak-kumar-741848302/" target="_blank" rel="noreferrer">
    LinkedIn ↗
  </a>
</div>
          </div>
          <div className="scroll-label">SCROLL TO EXPLORE ↓</div>
        </section>

        <section className="about section" id="about">
          <p className="section-label">01 / ABOUT ME</p>
          <h2 className="section-heading">
            Turning curiosity into<br /><span>capability.</span>
          </h2>
          <div className="about-grid">
            <p className="about-text">
              I'm Deepak Kumar, a Computer Science Engineering student
              specializing in Data Science. I enjoy learning new
              technologies, solving problems and creating practical
              projects. My interests include Python, data analysis,
              artificial intelligence and web development.
            </p>
            
<div className="education-card">
  <span>01 / SECONDARY EDUCATION</span>
  <h3>Class 10th — Matriculation</h3>
  <p>DAV Public School</p>
  <small>CBSE Board </small>
</div>

<div className="education-card">
  <span>02 / HIGHER SECONDARY</span>
  <h3>Class 12th — Intermediate</h3>
  <p>R.K.B +2 H/S Birahima Bazar</p>
  <small>BSEB Board </small>
</div>

<div className="education-card">
  <span>03 / UNDERGRADUATE</span>
  <h3>B.Tech — Computer Science & Engineering</h3>
  <p>Saharsa College of Engineering</p>
  <small>Data Science · 2023–2027</small>
</div>

          </div>
        </section>

        <section className="skills section" id="skills">
          <p className="section-label">02 / MY EXPERTISE</p>
          <h2 className="section-heading">Tools I use to <span>create.</span></h2>
          <p className="section-subtitle">
            Technologies and skills I am learning and working with.
          </p>
          <div className="skill-grid">
            {skills.map((skill, index) => (
              <div className="skill-item" key={skill}>
                <span>0{index + 1}</span>
                <b>{skill}</b>
                <span className="skill-arrow">↗</span>
              </div>
            ))}
          </div>
        </section>

        <section className="projects section" id="projects">
          <p className="section-label">03 / SELECTED WORK</p>
          <h2 className="section-heading">Ideas made <span>real.</span></h2>
          <p className="section-subtitle">
            A selection of projects and areas I am exploring.
          </p>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-top">
                  <span>{project.category}</span>
                  <span className="project-number">{project.number}</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tech-list">
                  {project.tech.map((tech) => <span key={tech}>{tech}</span>)}
                </div>
                <div className="project-bottom">PROJECT SHOWCASE <span>↗</span></div>

                <a
                  href="https://github.com/Deepak7739-code"
                  target="_blank"
                  rel="noreferrer"
                  className="project-link"
                  >
                  Explore on GitHub ↗
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="journey section">
          <p className="section-label">04 / LEARNING JOURNEY</p>
          <h2 className="section-heading">Learning. Growing. <span>Building.</span></h2>
          <div className="journey-list">
            <div><span>01</span><div><h3>NPTEL — Internet of Things</h3><p>Successfully completed certification.</p></div><small>CERTIFICATION</small></div>
            <div><span>02</span><div><h3>Python Development Internship</h3><p>Practical Python project experience.</p></div><small>INTERNSHIP</small></div>
            <div><span>03</span><div><h3>Data Engineering</h3><p>Exploring data processing, SQL and engineering workflows.</p></div><small>LEARNING</small></div>
          </div>
        </section>


        <section className="achievements section" id="achievements">
           <p className="section-label">05 / ACHIEVEMENTS</p>

          <h2 className="section-heading">
                 Milestones & <span>achievements.</span>
          </h2>

  <div className="achievement-grid">
    <div className="achievement-card">
      <span>01</span>
      <h3>NPTEL Certification</h3>
      <p>Successfully completed Internet of Things certification.</p>
    </div>

    <div className="achievement-card">
      <span>02</span>
      <h3>Python Development</h3>
      <p>Built practical projects using Python programming.</p>
    </div>

    <div className="achievement-card">
      <span>03</span>
      <h3>Data Engineering</h3>
      <p>Learning SQL, data processing and engineering workflows.</p>
    </div>
  </div>
</section>

        <section className="contact section" id="contact">
          <p className="section-label">06 / GET IN TOUCH</p>
          <h2>Have an idea?<br /><span>Let's connect.</span></h2>
          <p>I'm always interested in learning, collaborating and exploring new opportunities.</p>
         <a className="primary-btn" href="mailto:kdeepak4032@gmail.com">
                   Send Me an Email ↗
        </a>
          <a href="https://github.com/Deepak7739-code"
             target="_blank"
             rel="noreferrer"
             className="btn btn-secondary"
             >
             Visit My GitHub →
            </a>
            <a href="https://www.linkedin.com/in/deepak-kumar-741848302/"
               target="_blank"
              rel="noreferrer"
              className="btn btn-secondary"
              >
              Visit My LinkedIn →
            </a>
        </section>
      </main>

      <footer>
        <a href="#home" className="logo">DK<span>.</span></a>
        <p>Designed & built by Deepak Kumar © 2026</p>
        <a href="#home">BACK TO TOP ↑</a>
      </footer>


      <button
  className="back-to-top"
  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
  aria-label="Back to top"
>
  ↑
</button>

    </div>
  );
}

export default App;

"use client";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { useState } from "react";


const skills = [
  "HTML", "CSS", "JavaScript", "WordPress",
  "React", "Pega", "SAP Ariba", "Git & GitHub",
  "AWS (Learning)", "Microsoft Azure (Learning)"
];

const experiences = [
  {
    role: "Software Engineer – Japanese Bilingual Engineer",
    company: "Technopro, Inc",
    period: "2023 – 2024",
    details: "Worked with international clients on technical specifications, reports, documentation and application testing."
  },
  {
    role: "Software Engineer – Japanese Bilingual",
    company: "Tech Mahindra Ltd.",
    period: "2021 – 2023",
    details:"Gained exposure to Pega System and SAP Ariba."
  },
  {
    role: "Freelance WordPress Developer",
    company: "Freelance",
    period: "2 years",
    details: "Worked on WordPress websites, WooCommerce, Elementor, HTML, CSS, payment gateway integration and website customisation."
  }
];

const projects = [
  {
    number: "01",
    name: "Personal Portfolio",
    type: "Web Development",
    description: "A responsive personal portfolio showcasing my technical skills, professional experience and projects.",
    tech: "TypeScript · CSS3 · React"
  },
  {
    number: "02",
    name: "WordPress Websites",
    type: "Freelance Development",
    description: "Website development and customisation using WordPress, Elementor and WooCommerce.",
    tech: "WordPress · HTML · CSS"
  },
  {
    number: "03",
    name: "Advanced Phising Identification Technique using Machine Learning",
    type: "IT Experience",
    description: "Implemented a security system using Random Forest Algorithm to identify malicious pages. Developed a Chrome extension for page verification",
    tech: "Python · PyCharm  · Machine Learning"
  },

   {
    number: "04",
    name: "Mechanism to Diminish Software Plagiarism",
    type: "IT Experience",
    description: "Designed a system to reduce software piracy and prevent plagiarism",
    tech: "C Sharp · MySQL  · Encryption, Decryption"
  }

  
];

export default function Home() {
  const [darkMode, setDarkMode] = useState(true);

  return (
    <main className={`site ${darkMode ? "dark-theme" : "light-theme"}`}>
      
<nav className="navbar simple-navbar">
  <div className="nav-links">
    <a href="#about">About</a>
    <a href="#skills">Skills</a>
    <a href="#experience">Experience</a>
    <a href="#projects">Projects</a>
    <a href="#education">Education</a>
    <a href="#contact">Contact</a>
  </div>

 <button
  className={`theme-switch ${darkMode ? "active" : ""}`}
  onClick={() => setDarkMode(!darkMode)}
  aria-label="Toggle theme"
>
  <span className="switch-thumb">
    {darkMode ? "☾" : "☀"}
  </span>
</button>
</nav>


      

<section id="home" className="hero new-hero">

  {/* LEFT CONTENT */}
  <div className="hero-content">

    <h1 className="intro-heading">
      Hi, I'm Tanuvi Rakshan
      <br />
      <span className="gradient-heading">
        IT Professional
      </span>
    </h1>

    <p className="hero-description">
      I build meaningful digital experiences with technology,
      combining my experience in web development, enterprise
      applications and international IT projects. Passionate
      about modern web technologies, Cloud and AI.
    </p>

    <div className="hero-buttons">
      <a href="#projects" className="primary-button">
        View My Work <span>→</span>
      </a>

      <a href="#contact" className="secondary-button">
        Get In Touch
      </a>
    </div>

  </div>

  {/* RIGHT CODE EDITOR */}
  <div className="hero-code-area">

    <div className="code-window compact-code">

      <div className="code-header">
        <div className="window-dots">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>

      <div className="code-content">
        <p><span className="code-purple">const</span> developer = {"{"}</p>
        <p className="indent">
          name: <span className="code-green">'Tanuvi Rakshan'</span>,
        </p>
        <p className="indent">
          skills: [  
            <span className="code-orange">'Web Development'</span>,
          <span className="code-orange">'WordPress'</span>,
        </p>
        <p className="indent-2">
          <span className="code-orange">'Pega System'</span>,
          <span className="code-orange"> 'SAP Ariba'</span>
        </p>
        <p className="indent">],</p>
        <p className="indent">
          passion: <span className="code-green">'Technology'</span>,
        </p>
        <p className="indent">
          mindset: <span className="code-green">'Always Learning'</span>
        </p>
        <p>{"};"}</p>
      </div>

    </div>

  </div>

</section>



      <section id="about" className="section">
        <p className="section-label">— ABOUT ME</p>
        <h2>Technology is my profession.<br /><span>Learning is my mindset.</span></h2>
        <div className="about-grid">
          <p className="about-lead">
            I'm an Information Science and Engineering graduate with
            professional experience in IT and international projects.
          </p>
          <div className="about-text">
            <p>
              My journey includes working with Japanese clients, enterprise
              application testing and freelance web development. I enjoy
              combining technical problem-solving with creativity.
            </p>
            <p>
              Currently, I'm expanding my knowledge in modern web
              technologies, AWS, Azure and AI while building projects
              that strengthen my practical skills.
            </p>
            <div className="facts">
              <div><strong>~3</strong><span>Years of IT experience</span></div>
              <div><strong>N3</strong><span>Japanese proficiency</span></div>
              <div><strong>B2</strong><span>German proficiency</span></div>
            </div>
          </div>
        </div>
      </section>

      

      
<section id="skills" className="section alternate">
  <p className="section-label"> — MY TOOLKIT</p>

  <h2>
    Skills & <span>Technologies.</span>
  </h2>

  <p className="section-intro">
    Technologies, tools and capabilities I've worked with
    and continue to explore.
  </p>

  <div className="skills-category-grid">

    {/* WEB DEVELOPMENT */}
    <div className="skills-category">
      <h3><span className="category-dot"></span> Web Development</h3>
      <div className="skill-tags">
        <span>HTML</span>
        <span>CSS</span>
        <span>JavaScript</span>
        <span>WordPress</span>
        <span>Elementor</span>
        <span>WooCommerce</span>
        <span>Bootstrap</span>
        <span>Responsive Design</span>
      </div>
    </div>

    {/* ENTERPRISE TECHNOLOGIES */}
    <div className="skills-category">
      <h3><span className="category-dot"></span> Enterprise Technologies</h3>
      <div className="skill-tags">
        <span>Pega System</span>
        <span>SAP Ariba</span>
         <span>SAP FICO</span>
        <span>Application Testing</span>
        <span>Procurement Systems</span>
        <span>Technical Documentation</span>
      </div>
    </div>

    {/* CLOUD & AI */}
    <div className="skills-category">
      <h3><span className="category-dot"></span>Databases & Cloud  </h3>
      <div className="skill-tags">
        <span>MySQL</span>
        <span>MongoDB</span>
        <span>AWS (Learning)</span>
        <span>Microsoft Azure</span>
      </div>
    </div>

    {/* TOOLS */}
    <div className="skills-category">
      <h3><span className="category-dot"></span> Tools & Platforms</h3>
      <div className="skill-tags">
        <span>Git</span>
        <span>GitHub</span>
        <span>VisualStudio Code</span>
        <span>XAMPP</span>
      </div>
    </div>

    {/* LANGUAGES */}
    <div className="skills-category">
      <h3><span className="category-dot"></span>Languages & Frameworks</h3>
      <div className="skill-tags">
        <span>Python</span>
        <span>C</span>
        <span>Javascript</span>
        <span>Tailwind CSS</span>
         <span>PyCharm</span>
         <span>Django</span>
      </div>
    </div>

    {/* SOFT SKILLS */}
    <div className="skills-category">
      <h3><span className="category-dot"></span> Professional Skills</h3>
      <div className="skill-tags">
        <span>Problem-Solving</span>
         <span>Good Team Player</span>
        <span>Presentable with Good Communication</span>
       
        <span>Swift Learning Ability</span>
        <span>Time Management</span>
        <span>Cross-Cultural Collaboration</span>
      </div>
    </div>

  </div>
</section>

<section id="experience" className="section alternate">
        <p className="section-label"> — EXPERIENCE</p>
        <h2>My professional <span>journey.</span></h2>
        <div className="timeline">
          {experiences.map((item, index) => (
            <article className="timeline-item" key={item.role}>
              <span className="timeline-number">0{index + 1}</span>
              <div>
                <p className="section-label">{item.period}</p>
                <h3>{item.role}</h3>
                <h4>{item.company}</h4>
                <p>{item.details}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="projects" className="section alternate">
        <p className="section-label"> — SELECTED WORK</p>
        <h2>Things I've <span>worked on.</span></h2>
        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-top">
                <span>{project.number}</span>
                <span>↗</span>
              </div>
              <p className="section-label">{project.type}</p>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <div className="project-tech">{project.tech}</div>
            </article>
          ))}
        </div>
      </section>

<section id="education" className="section education-section">
  <p className="section-label">
    ─ EDUCATION & CERTIFICATIONS
  </p>

  <h2>
    Formal study, self-driven
    <br />
    <span>learning.</span>
  </h2>

  <div className="education-grid">

    {/* EDUCATION CARD */}
    {/* EDUCATION CARD */}
<div className="education-card">
  <h3 className="education-card-title">Education</h3>

  <div className="education-item">
    <h4>Bachelor of Engineering</h4>
    <p>Information Science & Engineering</p>
    <span>Sahyadri College of Engineering, Mangalore</span>
    <p><span> August 2015 – June 2019</span></p>
  </div>

  <div className="education-item">
    <h4>Pre-University Course</h4>
    <p>PCMS – Physics, Chemistry, Mathematics & Statistics</p>
    <span>Sharada Pre-University College, Mangalore</span>
     <p><span> June 2014 – April 2015</span></p>
  </div>
</div>

{/* CERTIFICATIONS CARD */}
<div className="education-card">
  <h3 className="education-card-title">
    Certifications & Qualifications
  </h3>

  <div className="certification-item">
    <span className="cert-check">✓</span>
    <div>
      <h4>Japanese Language – JLPT N3</h4>
      <p>Japan Foundation / JEES, Japan· 2021</p>
    </div>
  </div>

  <div className="certification-item">
    <span className="cert-check">✓</span>
    <div>
      <h4>German Language – B2</h4>
      <p>Telc, Hamburg Germany· 2026</p>
    </div>
  </div>

  <div className="certification-item">
    <span className="cert-check">✓</span>
    <div>
      <h4>Pega System Architect Training</h4>
      <p>Professional Training · 2022</p>
    </div>
  </div>

  <div className="certification-item">
    <span className="cert-check">✓</span>
    <div>
      <h4>Microsoft Certified</h4>
      <p>Azure Fundamentals </p>
    </div>
  </div>
</div>
  </div>
</section>

      <section id="contact" className="contact-section">
  <p className="section-label"> — GET IN TOUCH</p>

  <h2>Let's Work<span> Together</span></h2>

  <p className="contact-description">
    Feel free to reach out for opportunities, collaborations, or to learn more about my work.  <br />
    I'm available via phone or email and always open to meaningful professional connections.
  </p>

  <div className="contact-grid">

    <a href="mailto:your.email@example.com" className="contact-card">
      <div className="contact-icon">✉</div>
      <span>EMAIL</span>
      <h3>tanuvinaik2@gmail.com</h3>
    </a>

    <div className="contact-card">
      <div className="contact-icon">☎</div>
      <span>PHONE</span>
      <h3>155 6308 8789</h3>
    </div>

    <div className="contact-card">
      <div className="contact-icon">⌖</div>
      <span>LOCATION</span>
      <h3>Hamburg, Germany</h3>
    </div>

  </div>

  <footer>
    <span>© 2026 Tanuvi Rakshan. All rights reserved.</span>
   <div className="social-icons">
  <a
    href="https://github.com/tanuvihn"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="GitHub"
  >
    <FaGithub />
  </a>

  <a
    href="https://www.linkedin.com/in/tanuvirakshan/"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="LinkedIn"
  >
    <FaLinkedin />
  </a>
</div>
  </footer>
</section>
    </main>
  );
}

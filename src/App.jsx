import { useState } from "react";
import {
  Mail,
  Download,
  ArrowUpRight,
  Menu,
  X,
  Code2,
  Linkedin,
  Github
} from "lucide-react";
import "./App.css";

const certificateGroups = [
  {
    title: "AI Virtual Internship",
    organization: "Infosys Springboard",
    description: "Artificial Intelligence & Generative AI",
    certificates: [
      ["Introduction to AI", "01-Introduction-to-AI.jpg.jpeg"],
      ["Artificial Intelligence", "02-Artificial-Intelligence.jpg.jpeg"],
      ["Introduction to Data Science", "03-Introduction-to-Data-Science.jpg.jpeg"],
      ["Introduction to Deep Learning", "04-Introduction-to-Deep-Learning.jpg.jpeg"],
      ["Deep Learning for Developers", "05-Deep-Learning-for-Developers.jpg.jpeg"],
      ["Computer Vision 101", "06-Computer-Vision-101.jpg.jpeg"],
      ["Introduction to NLP", "07-Introduction-to-NLP.jpg.jpeg"],
      ["Prompt Engineering", "08-Prompt-Engineering.jpg.jpeg"],
      ["Generative AI Unleashing", "09-Generative-AI-Unleashing.jpg.jpeg"],
      ["Generative Models for Developers", "10-Generative-Models-for-Developers.jpg.jpeg"],
      ["OpenAI GPT-3 for Developers", "11-OpenAI-GPT-3-for-Developers.jpg.jpeg"],
      ["Introduction to OpenAI GPT Models", "12-Introduction-to-OpenAI-GPT-Models.jpg.jpeg"],
      ["Introduction to RPA", "13-Introduction-to-RPA.jpg.jpeg"],
      ["Agile Scrum in Practice", "14-Agile-Scrum-in-Practice.jpg.jpeg"],
      ["Principles of Generative AI", "15-Principles-of-Generative-AI.jpg.jpeg"],
      ["AI Primer", "16-AI-Primer.jpg.jpeg"],
    ].map(([name, file]) => ({
      name,
      image: `/certificates/AI/${file}`,
    })),
  },

  {
    title: "Frontend Developer",
    organization: "Infosys Springboard",
    description: "HTML5, CSS3 and JavaScript",
    certificates: [
      ["HTML5", "01-HTML5.jpg.jpeg"],
      ["CSS3", "02-CSS3.jpg.jpeg"],
      ["JavaScript", "03-JavaScript.jpg.jpeg"],
      ["Frontend Web Development", "04-FrontEnd-Web-Deveveloper.jpg.jpeg"],
    ].map(([name, file]) => ({
      name,
      image: `/certificates/AI/Frontend/${file}`,
    })),
  },

  {
    title: "Microsoft Learn",
    organization: "Microsoft",
    description: "GitHub Copilot Learning Achievements",
    certificates: [
      ["GitHub Copilot – Part 1", "01-GitHub-Copilot-Part 1 of 2.jpg.jpeg"],
      ["GitHub Copilot – Part 2", "02-GitHub-Copilot-Part 2 of 2.jpg.jpeg"],
    ].map(([name, file]) => ({
      name,
      image: `/certificates/AI/Microsoft/${file}`,
    })),
  },

  {
    title: "EduSkills Virtual Internship",
    organization: "AICTE Virtual Internship",
    description: "AWS Cloud & Python Full Stack",
    certificates: [
      ["AWS Cloud Virtual Internship", "01-AWS-Cloud-Virtual-Internship.jpg.jpeg"],
      ["Python Full Stack Virtual Internship", "02-Python-Full-Stack-Virtual-Internship.jpg.jpeg"],
    ].map(([name, file]) => ({
      name,
      image: `/certificates/AI/EduSkills/${file}`,
    })),
  },

  {
    title: "Full Stack Development Internship",
    organization: "Bluontech – Kovilpatti",
    description: "Offline Internship",
    certificates: [
      {
        name: "Internship Completion Certificate",
        image: "/certificates/AI/Internship/01-Certificate.jpg.jpeg",
      },
      {
        name: "Internship Offer Letter",
        image: "/certificates/AI/Internship/02-Offer-Letter.jpg.jpeg",
      },
    ],
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    "Home",
    "About",
    "Skills",
    "Projects",
    "Certificates",
    "Contact"
  ];

  return (
    <div className="portfolio">

      {/* Navbar */}
      <nav className="navbar">
        <a href="#home" className="logo">
          JB<span>.</span>
        </a>

        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </a>
          ))}
        </div>

        <button
          className="menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Hero Section */}

      <section className="hero" id="home">

        <div
          className="hero-content"
        >
          <p className="welcome">
            <Code2 size={17} /> WELCOME TO MY PORTFOLIO
          </p>

          <h1>
            Hi, I'm <span>Jeya Bharathy</span>
          </h1>

          <h2>
            Computer Science Engineering Student
          </h2>

          <p className="hero-description">
            I am a passionate developer interested in
            building creative, user-friendly and meaningful
            web applications. I love learning new technologies
            and turning ideas into reality.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              Explore My Work <ArrowUpRight size={18} />
            </a>

            <a
  href="/resume.pdf"
  download="Jeya_Bharathy_Resume.pdf"
  className="secondary-btn"
>
  Download Resume <Download size={18} />
</a>
          </div>

          <div className="social-links">
            <a
              href="https://github.com/jeyabharathy30092006-cpu"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Github />
            </a>

            <a
              href="https://www.linkedin.com/in/jeya-bharathy-d-b7394637a/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin/>
            </a>

            <a href="#contact" aria-label="Email">
              <Mail />
            </a>
          </div>
        </div>

        {/* Profile Image */}
        <div
          className="hero-image-area"
        >
          <div className="image-glow"></div>

          <div className="profile-frame">
            <img
              src="/profile.jpeg"
              alt="Jeya Bharathy"
              className="profile-image"
            />
          </div>

          <div className="floating-card">
            <span className="online-dot"></span>
            Open to Learning & Opportunities
          </div>
        </div>

      </section>

      {/* Bottom Info */}
      <section className="quick-info">
        <div>
          <h3>3rd Year</h3>
          <p>CSE Student</p>
        </div>

        <div>
          <h3>8.61</h3>
          <p>CGPA</p>
        </div>

        <div>
          <h3>Web Development</h3>
          <p>Area of Interest</p>
        </div>

        <div>
          <h3>Creative</h3>
          <p>Problem Solver</p>
        </div>
      </section>

      {/* Temporary section anchors */}
      <section id="about" className="about-section">
  <div className="section-heading">
    <p>GET TO KNOW ME</p>
    <h2>About <span>Me</span></h2>
  </div>

  <div className="about-content">
    <div className="about-text">
      <h3>Hello! I'm Jeya Bharathy</h3>

      <p>
        I am a 3rd Year Computer Science and Engineering
        student at Paavai Engineering College.
        I am passionate about web development and
        creating user-friendly applications.
      </p>

      <p>
        I enjoy learning new technologies, solving
        problems and improving my technical skills.
        My goal is to become a skilled software developer.
      </p>
    </div>

    <div className="about-details">
      <div><strong>Name:</strong> Jeya Bharathy</div>
      <div><strong>Education:</strong> B.E. CSE</div>
      <div><strong>College:</strong> Paavai Engineering College</div>
      <div><strong>CGPA:</strong> 8.61</div>
      <div><strong>Interest:</strong> Web Development</div>
    </div>
  </div>
</section>

      <section id="skills" className="skills-section">
  <div className="section-heading">
    <p>WHAT I KNOW</p>
    <h2>My <span>Skills</span></h2>
  </div>

  <div className="skills-container">

    <div className="skill-card">
      <Code2 size={35} />
      <h3>HTML</h3>
      <p>Web Page Structure</p>
    </div>

    <div className="skill-card">
      <Code2 size={35} />
      <h3>CSS</h3>
      <p>Web Page Styling</p>
    </div>

    <div className="skill-card">
      <Code2 size={35} />
      <h3>JavaScript</h3>
      <p>Interactive Websites</p>
    </div>

    <div className="skill-card">
      <Code2 size={35} />
      <h3>Python</h3>
      <p>Programming</p>
    </div>

    <div className="skill-card">
      <Code2 size={35} />
      <h3>SQL</h3>
      <p>Database Management</p>
    </div>

    <div className="skill-card">
      <Code2 size={35} />
      <h3>C</h3>
      <p>Programming Basics</p>
    </div>

    <div className="skill-card">
      <Code2 size={35} />
      <h3>C++</h3>
      <p>Object Oriented Programming</p>
    </div>

  </div>
</section>

      <section id="projects" className="projects-section">

  <div className="section-heading">
    <p>MY RECENT WORK</p>
    <h2>My <span>Projects</span></h2>
  </div>

  <div className="projects-container">

    <div className="project-card">
      <div className="project-number">01</div>
      <h3>Student Budget Manager</h3>
      <p>
        A web application to manage student income,
        expenses, budgets and savings goals.
      </p>
      <div className="project-tech">
        <span>HTML</span>
        <span>CSS</span>
        <span>JavaScript</span>
        <span>Chart.js</span>
      </div>
      <a
        href="https://jeyabharathy30092006-cpu.github.io/Student-Budget-Manager/"
        target="_blank"
        rel="noreferrer"
      >
        Live Demo <ArrowUpRight size={18} />
      </a>
    </div>

    <div className="project-card">
      <div className="project-number">02</div>
      <h3>Smart Hospital Queue Management</h3>
      <p>
        A system designed to manage patient queues
        and simplify hospital appointment workflows.
      </p>
      <div className="project-tech">
        <span>HTML</span>
        <span>CSS</span>
        <span>JavaScript</span>
        <span>Node.js</span>
        <span>MySQL</span>
      </div>
      <a
        href="https://jeyabharathy30092006-cpu.github.io/Smart-Hospital-Queue-Management/"
        target="_blank"
        rel="noreferrer"
      >
        Live Demo <ArrowUpRight size={18} />
      </a>
    </div>

    <div className="project-card">
      <div className="project-number">03</div>
      <h3>Student Management System</h3>
      <p>
        A web-based application to organize and
        manage student information.
      </p>
      <div className="project-tech">
        <span>HTML</span>
        <span>CSS</span>
        <span>JavaScript</span>
      </div>
      <a
        href="https://jeyabharathy30092006-cpu.github.io/Student-Management-System/"
        target="_blank"
        rel="noreferrer"
      >
        Live Demo <ArrowUpRight size={18} />
      </a>
    </div>

    <div className="project-card">
      <div className="project-number">04</div>
      <h3>E-Commerce Website</h3>
      <p>
        An online shopping website interface with
        product browsing and shopping features.    </p>
      <div className="project-tech">
        <span>HTML</span>
        <span>CSS</span>
        <span>JavaScript</span>
      </div>
      <a
        href="https://jeyabharathy30092006-cpu.github.io/E-Commerce-Website/"
        target="_blank"
        rel="noreferrer"
      >
        Live Demo<ArrowUpRight size={18} />
      </a>
    </div>

  </div>
</section>

      <section id="certificates" className="certificates-section">

  <div className="section-heading">
    <p>MY ACHIEVEMENTS</p>
    <h2>My <span>Certificates</span></h2>
    <div className="heading-line"></div>
    <p className="certificate-intro">
      Certifications and professional learning achievements
    </p>
  </div>

  <div className="certificate-groups">

    {certificateGroups.map((group, index) => (
      <div className="certificate-group" key={index}>

        <div className="certificate-group-heading">
          <div>
            <h3>{group.title}</h3>
            <p>{group.organization}</p>
            <span>{group.description}</span>
          </div>

          <div className="certificate-count">
            {group.certificates.length}{" "}
            {group.certificates.length === 1
              ? "Certificate"
              : "Certificates"}
          </div>
        </div>

        <div className="certificate-gallery">

          {group.certificates.map((certificate, certIndex) => (
            <a
              className="certificate-image-card"
              href={encodeURI(certificate.image)}
              target="_blank"
              rel="noreferrer"
              key={certIndex}
              title="Click to view full certificate"
            >
              <div className="certificate-image-wrapper">
                <img
                  src={encodeURI(certificate.image)}
                  alt={certificate.name}
                  loading="lazy"
                />

                <div className="certificate-overlay">
                  <span>View Certificate ↗</span>
                </div>
              </div>

              <div className="certificate-image-info">
                <h4>{certificate.name}</h4>
                <p>{group.organization}</p>
              </div>
            </a>
          ))}

        </div>

      </div>
    ))}

  </div>

</section>

      {/* CONTACT SECTION */}
<section id="contact" className="contact-section">

  <div className="section-heading">
    <p>GET IN TOUCH</p>
    <h2>Contact <span>Me</span></h2>
    <div className="heading-line"></div>
    <p className="contact-intro">
      Have a project or opportunity? Feel free to contact me.
    </p>
  </div>

  <div className="contact-container">

    <div className="contact-info">
      <h3>Let's Connect</h3>
      <p>
        I'm always interested in learning, collaborating
        and exploring new opportunities.
      </p>

      <div className="contact-detail">
        <Mail size={22} />
        <div>
          <h4>Email</h4>
          <a href="mailto:jeyabharathy30092006@gmail.com">
            jeyabharathy30092006@gmail.com
          </a>
        </div>
      </div>

      <div className="contact-detail">
        <Linkedin size={22} />
        <div>
          <h4>LinkedIn</h4>
          <a
            href="https://www.linkedin.com/in/jeya-bharathy-d-b7394637a/"
            target="_blank"
            rel="noreferrer"
          >
            Visit LinkedIn Profile
          </a>
        </div>
      </div>

      <div className="contact-detail">
        <Github size={22} />
        <div>
          <h4>GitHub</h4>
          <a
            href="https://github.com/jeyabharathy30092006-cpu"
            target="_blank"
            rel="noreferrer"
          >
            Visit GitHub Profile
          </a>
        </div>
      </div>
    </div>

    <form
      className="contact-form"
      onSubmit={(e) => {
        e.preventDefault();

        const form = e.currentTarget;
        const data = new FormData(form);

        const name = data.get("name");
        const email = data.get("email");
        const subject = data.get("subject");
        const message = data.get("message");

        const mailto = `mailto:jeyabharathy30092006@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
          `Name: ${name}\nEmail: ${email}\n\n${message}`
        )}`;

        window.location.href = mailto;
      }}
    >

      <h3>Send Me a Message</h3>

      <input
        type="text"
        name="name"
        placeholder="Your Name"
        required
      />

      <input
        type="email"
        name="email"
        placeholder="Your Email"
        required
      />

      <input
        type="text"
        name="subject"
        placeholder="Subject"
        required
      />

      <textarea
        name="message"
        placeholder="Your Message"
        rows="6"
        required
      ></textarea>

      <button type="submit">
        Send Message <ArrowUpRight size={18} />
      </button>

    </form>

  </div>
</section>

   {/* FOOTER SECTION */}
<footer className="footer-section">

  <div className="footer-container">

    <div className="footer-brand">
      <h2>Jeya <span>Bharathy</span></h2>
      <p>Computer Science Engineering Student</p>
    </div>

    <div className="footer-links">
      <a href="#home">Home</a>
      <a href="#about">About</a>
      <a href="#skills">Skills</a>
      <a href="#projects">Projects</a>
      <a href="#certificates">Certificates</a>
      <a href="#contact">Contact</a>
    </div>

    <div className="footer-social">
      <a
        href="https://www.linkedin.com/in/jeya-bharathy-d-b7394637a/"
        target="_blank"
        rel="noreferrer"
      >
        LinkedIn
      </a>

      <a
        href="https://github.com/jeyabharathy30092006-cpu"
        target="_blank"
        rel="noreferrer"
      >
        GitHub
      </a>
    </div>

  </div>

  <div className="footer-bottom">
    <p>
      © {new Date().getFullYear()} Jeya Bharathy.
      All Rights Reserved.
    </p>
  </div>

</footer>
</div>
  );
  }
export default App;
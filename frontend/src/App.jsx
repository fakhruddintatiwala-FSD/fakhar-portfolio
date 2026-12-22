import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [formStatus, setFormStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // CONTACT FORM SUBMIT
  const handleContactSubmit = async (e) => {
    e.preventDefault();

    if (contactForm.name.trim().length < 2) {
      setFormStatus("Name must be at least 2 characters.");
      return;
    }

    if (contactForm.message.trim().length < 10) {
      setFormStatus("Message must be at least 10 characters.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(contactForm.email.trim())) {
      setFormStatus("Please enter a valid email address.");
      return;
    }

    setIsSubmitting(true);
    setFormStatus("Sending your message...");

    try {
      const response = await fetch(
        "https://fakhar-backend.onrender.com/api/contact",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: contactForm.name.trim(),
            email: contactForm.email.trim(),
            message: contactForm.message.trim(),
          }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong.");
      }

      setFormStatus("Message sent successfully! 🎉");

      setContactForm({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      setFormStatus(error.message || "Server connection failed!");
    } finally {
      setIsSubmitting(false);
    }
  };

  // BACKEND CONNECTION TEST
  useEffect(() => {
    fetch("https://fakhar-backend.onrender.com")
      .then((response) => response.text())
      .then((data) => console.log(data))
      .catch((error) => console.error("Backend Error:", error));
  }, []);

  // TERMINAL STATES
  const [terminalInput, setTerminalInput] = useState("");
  const [terminalHistory, setTerminalHistory] = useState([
    "Welcome to FAKHAR Terminal!",
    "Type 'help' to see available commands.",
  ]);

  // PROJECTS
  const projects = [
    {
      title: "Event Management API",
      description:
        "A REST API for managing college events, registrations and event listings.",
      tech: "Node.js • Express • MongoDB",
      github: "https://github.com/fakhruddintatiwala-FSD",
      live: "#",
    },
    {
      title: "Task Manager",
      description:
        "A task management application to organize daily activities and productivity.",
      tech: "React • Node.js • MongoDB",
      github: "https://github.com/fakhruddintatiwala-FSD",
      live: "#",
    },
    {
      title: "FAKHAR Portfolio",
      description:
        "A personal developer portfolio with neon UI, interactive terminal and projects.",
      tech: "React • CSS • JavaScript",
      github: "https://github.com/fakhruddintatiwala-FSD",
      live: "#",
    },
  ];

  // SKILLS
  const skills = [
    {
      category: "Frontend",
      items: ["HTML5", "CSS3", "JavaScript", "React.js", "Tailwind CSS"],
    },
    {
      category: "Backend",
      items: ["Node.js", "Express.js", "REST API", "Middleware"],
    },
    {
      category: "Database",
      items: ["MongoDB", "MySQL", "Mongoose", "SQL"],
    },
    {
      category: "Programming",
      items: ["JavaScript", "ES6+", "Async/Await", "Problem Solving"],
    },
    {
      category: "Tools",
      items: ["Git", "GitHub", "VS Code", "Postman"],
    },
    {
      category: "Learning",
      items: ["Next.js", "Redux", "Authentication", "AI Tools"],
    },
  ];

  // LEARNING PHASES
  const learningPhases = [
    {
      number: "01",
      title: "Frontend Foundations",
      description:
        "HTML, CSS, Flexbox, Grid, Responsive Design and Animations.",
    },
    {
      number: "02",
      title: "Programming Fundamentals",
      description:
        "JavaScript, Git, Arrays, Objects, DOM, Events and Promises.",
    },
    {
      number: "03",
      title: "React Development",
      description: "Components, Props, State, Hooks, Router, Redux and Forms.",
    },
    {
      number: "04",
      title: "Backend Development",
      description:
        "Node.js, Express, REST APIs, Middleware and Server Architecture.",
    },
    {
      number: "05",
      title: "Database Management",
      description: "SQL, MySQL, MongoDB, CRUD, Mongoose and Aggregation.",
    },
    {
      number: "06",
      title: "Advanced Full Stack",
      description:
        "Next.js, Authentication, OAuth, API Integration and Deployment.",
    },
    {
      number: "07",
      title: "AI-Assisted Development",
      description:
        "AI tools, Prompt Engineering and Full Stack Capstone Projects.",
    },
  ];

  // TERMINAL COMMAND HANDLER
  const handleTerminalSubmit = (e) => {
    e.preventDefault();

    const command = terminalInput.trim().toLowerCase();

    if (!command) return;

    let output = "";

    switch (command) {
      case "help":
        output =
          "Available commands: help, about, skills, projects, contact, clear";
        break;

      case "about":
        output =
          "I am a Full Stack Developer passionate about building modern web applications.";
        break;

      case "skills":
        output =
          "Frontend: React, HTML, CSS, JavaScript | Backend: Node.js, Express | Database: MongoDB, MySQL";
        break;

      case "projects":
        output =
          "My projects: Event Management API, Task Manager and FAKHAR Portfolio.";
        break;

      case "contact":
        output = "Email: fakhruddintatiwala16@gmail.com";
        break;

      case "clear":
        setTerminalHistory([]);
        setTerminalInput("");
        return;

      default:
        output = `Command not found: ${command}. Type 'help' for available commands.`;
    }

    setTerminalHistory((prev) => [
      ...prev,
      `visitor@FAKHAR:~$ ${terminalInput}`,
      output,
    ]);

    setTerminalInput("");
  };

  return (
    <div className="portfolio">
      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#home" className="logo">
          FAK<span>HAR</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#terminal">Terminal</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-button">
          Let's Talk
        </a>
      </nav>

      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="hero-tag">
            <span className="status-dot"></span>
            AVAILABLE FOR OPPORTUNITIES
          </p>

          <h1>
            Building Digital
            <br />
            <span>Experiences</span>
            <br />
            That Matter.
          </h1>

          <p className="hero-description">
            Hi, I'm <strong>Fakhruddin Tatiwala</strong>, a Full Stack Developer
            passionate about creating beautiful, interactive and scalable web
            applications. Welcome to FAKHAR.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-button">
              Explore Projects ↗
            </a>

            <a href="#contact" className="secondary-button">
              Contact Me
            </a>
          </div>

          <div className="hero-stats">
            <div>
              <h3>07+</h3>
              <p>Learning Phases</p>
            </div>

            <div>
              <h3>06+</h3>
              <p>Tech Categories</p>
            </div>

            <div>
              <h3>03+</h3>
              <p>Projects</p>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="glow-circle"></div>

          <div className="hero-card">
            <div className="card-top">
              <div className="window-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>
              <p>developer.js</p>
            </div>

            <div className="code-content">
              <p>
                <span className="code-purple">const</span> developer = {"{"}
              </p>
              <p className="indent">
                name: <span className="code-green">"Full Stack Developer"</span>
                ,
              </p>
              <p className="indent">
                passion: <span className="code-green">"Building Ideas"</span>,
              </p>
              <p className="indent">
                frontend: <span className="code-orange">"React.js"</span>,
              </p>
              <p className="indent">
                backend: <span className="code-orange">"Node.js"</span>,
              </p>
              <p className="indent">
                database: <span className="code-orange">"MongoDB"</span>
              </p>
              <p>{"}"}</p>
              <br />
              <p>
                <span className="code-purple">console</span>.log(
                <span className="code-green">"Hello World!"</span>)
              </p>
            </div>

            <div className="card-footer">
              <span>● System Online</span>
              <span>FAKHAR v1.0</span>
            </div>
          </div>

          <div className="floating-tag react-tag">⚛ React.js</div>
          <div className="floating-tag node-tag">⬡ Node.js</div>
          <div className="floating-tag mongo-tag">◈ MongoDB</div>
        </div>
      </section>

      <div className="bottom-text">
        <span>DESIGN</span>
        <span>DEVELOP</span>
        <span>DEPLOY</span>
        <span>REPEAT</span>
      </div>

      {/* ABOUT SECTION */}
      <section className="section about-section" id="about">
        <div className="section-heading">
          <p className="section-label">01 / ABOUT ME</p>
          <h2>
            The Developer <span>Behind The Code</span>
          </h2>
          <p>
            My journey from learning the fundamentals to building full-stack
            applications.
          </p>
        </div>

        <div className="about-content">
          <div className="about-card glass-card">
            <h3>Who Am I?</h3>
            <p>
              I am an aspiring Full Stack Developer who loves transforming ideas
              into real-world digital experiences. I enjoy learning new
              technologies, solving problems and building applications that are
              useful, creative and scalable.
            </p>
            <p>
              My goal is to become a skilled developer with strong frontend,
              backend and database knowledge.
            </p>

            <div className="about-highlight">
              <span>✦</span> Learn. Build. Improve. Repeat.
            </div>
          </div>

          <div className="learning-card glass-card">
            <h3>My Learning Journey</h3>

            <div className="timeline">
              {learningPhases.map((phase) => (
                <div className="timeline-item" key={phase.number}>
                  <div className="timeline-number">{phase.number}</div>
                  <div>
                    <h4>{phase.title}</h4>
                    <p>{phase.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section className="section skills-section" id="skills">
        <div className="section-heading">
          <p className="section-label">02 / TECH STACK</p>
          <h2>
            Technologies I <span>Work With</span>
          </h2>
          <p>
            Tools and technologies I use while learning and building projects.
          </p>
        </div>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-card glass-card" key={skill.category}>
              <div className="skill-number">0{index + 1}</div>

              <h3>{skill.category}</h3>

              <div className="skill-tags">
                {skill.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section className="section projects-section" id="projects">
        <div className="section-heading">
          <p className="section-label">03 / MY WORK</p>
          <h2>
            Featured <span>Projects</span>
          </h2>
          <p>
            Some projects that showcase my learning and development journey.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div className="project-card glass-card" key={project.title}>
              <div className="project-top">
                <span>PROJECT 0{index + 1}</span>
                <span className="project-icon">↗</span>
              </div>

              <div className="project-visual">
                <div className="project-visual-inner">
                  <span>{"<"}</span>
                  <span>DEV</span>
                  <span>{"/>"}</span>
                </div>
              </div>

              <h3>{project.title}</h3>
              <p>{project.description}</p>

              <div className="project-tech">{project.tech}</div>

              <div className="project-links">
                <a href={project.github} target="_blank" rel="noreferrer">
                  GitHub ↗
                </a>

                <a href={project.live} target="_blank" rel="noreferrer">
                  Live Demo ↗
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TERMINAL SECTION */}
      <section className="section terminal-section" id="terminal">
        <div className="section-heading">
          <p className="section-label">04 / INTERACTIVE EXPERIENCE</p>
          <h2>
            Explore My <span>Terminal</span>
          </h2>
          <p>
            Don't just read about me. Try interacting with my developer
            terminal.
          </p>
        </div>

        <div className="terminal-window">
          <div className="terminal-header">
            <div className="window-dots">
              <span></span>
              <span></span>
              <span></span>
            </div>
            <p>visitor@FAKHAR — terminal</p>
            <span className="terminal-version">bash</span>
          </div>

          <div className="terminal-body">
            {terminalHistory.map((line, index) => (
              <p
                key={index}
                className={
                  line.startsWith("visitor@")
                    ? "terminal-command"
                    : "terminal-output"
                }
              >
                {line}
              </p>
            ))}

            <form onSubmit={handleTerminalSubmit} className="terminal-form">
              <span>visitor@FAKHAR:~$</span>
              <input
                type="text"
                value={terminalInput}
                onChange={(e) => setTerminalInput(e.target.value)}
                placeholder="Type a command..."
                autoComplete="off"
              />
            </form>
          </div>
        </div>

        <p className="terminal-hint">
          Try: <span>help</span> • <span>about</span> • <span>skills</span> •
          <span> projects</span> • <span>contact</span> • <span>clear</span>
        </p>
      </section>

      {/* CONTACT SECTION */}
      <section className="section contact-section" id="contact">
        <div className="contact-card glass-card">
          <p className="section-label">05 / GET IN TOUCH</p>

          <h2>
            Have an Idea?
            <br />
            <span>Let's Build It Together.</span>
          </h2>

          <p>
            Have a project in mind, want to collaborate, or just want to say
            hello? My inbox is always open.
          </p>

          <form onSubmit={handleContactSubmit} className="contact-form">
            <input
              type="text"
              placeholder="Your Name"
              value={contactForm.name}
              onChange={(e) =>
                setContactForm({ ...contactForm, name: e.target.value })
              }
              required
            />

            <input
              type="email"
              placeholder="Your Email"
              value={contactForm.email}
              onChange={(e) =>
                setContactForm({ ...contactForm, email: e.target.value })
              }
              required
            />

            <textarea
              placeholder="Your Message"
              value={contactForm.message}
              onChange={(e) =>
                setContactForm({ ...contactForm, message: e.target.value })
              }
              required
            />

            <button
              type="submit"
              className="primary-button"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Sending..." : "Send Message ↗"}
            </button>

            <p>{formStatus}</p>
          </form>

          <div className="contact-note">
            <span className="status-dot"></span>
            Open to learning and collaboration
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-main">
          <div className="footer-brand">
            <a href="#home" className="logo">
              FAK<span>HAR</span>
            </a>
            <p>
              Turning ideas into digital experiences.
              <br />
              Built with passion and code.
            </p>
          </div>

          <div className="footer-links">
            <h4>CONNECT</h4>

            <a
              href="https://github.com/fakhruddintatiwala-FSD"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/fakhruddin-tatiwala-570bb5356/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>

            <a href="mailto:fakhruddintatiwala16@gmail.com">Email ↗</a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 FAKHAR. All Rights Reserved.</p>
          <a href="#home">Back to Top ↑</a>
        </div>
      </footer>
    </div>
  );
}

export default App;

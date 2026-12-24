
import { useState } from "react";
import emailjs from "@emailjs/browser";
import "./index.css";

const skills = [
  [".NET", "dotnetcore/dotnetcore-original.svg"],
  ["React", "react/react-original.svg"],
  ["JavaScript", "javascript/javascript-original.svg"],
  ["HTML & CSS", "html5/html5-original.svg"],
  ["Bootstrap", "bootstrap/bootstrap-original.svg"],
  ["SQL Server", "microsoftsqlserver/microsoftsqlserver-plain.svg"],
  ["MySQL", "mysql/mysql-original.svg"],
  ["jQuery", "jquery/jquery-original.svg"],
  ["Git & GitHub", "github/github-original.svg"],
  ["Visual Studio", "visualstudio/visualstudio-original.svg"],
  ["VS Code", "vscode/vscode-original.svg"],
];

const projects = [
  {
    title: "Employee Leave Management",
    tech: ".NET MVC",
    image: "/images/Empimg.png",
    description: "Leave requests, employee records and management.",
  },
  {
    title: "Hotel Management",
    tech: "React / Frontend",
    image: "/images/hotel.jpg",
    description: "Hotel interface and booking experience.",
  },
  {
    title: "Agriculture Project",
    tech: ".NET",
    image: "/images/agriculture-project.jpg",
    description: "Agriculture management application.",
  },
];


const projectDetails = {
  "Employee Leave Management": {
    title: "Employee Leave Management",
    description:
      "A web-based application for managing employees, departments, leave requests and approvals.",
    technologies:
      "ASP.NET Core MVC, C#, Entity Framework Core, SQL Server, HTML, CSS, JavaScript, Bootstrap",
    features: [
      "Employee registration and profile management",
      "Employee and department management",
      "Leave request and approval workflow",
      "Admin and Employee role-based access",
      "Leave types and leave records management",
      "Attendance management",
      "SQL Server database integration",
    ],
  },

  "Hotel Management": {
    title: "Hotel Management",
    description:
      "A frontend hotel management project focused on presenting hotel information through a responsive and user-friendly interface.",
    technologies: "React, JavaScript, HTML, CSS, Bootstrap",
    features: [
      "Responsive hotel interface",
      "Hotel information display",
      "Organized navigation",
      "Reusable React components",
      "Mobile-friendly layout",
    ],
  },

  "Agriculture Project": {
    title: "Agriculture Project",
    description:
      "A .NET-based agriculture management application designed to organize agriculture-related information and records.",
    technologies:
      "ASP.NET Core MVC, C#, SQL Server, HTML, CSS, JavaScript, Bootstrap",
    features: [
      "Agriculture-related information management",
      "Record organization",
      "Data entry and management",
      "Database integration",
      "User-friendly interface",
    ],
  },
};


export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [showEducation, setShowEducation] = useState(false);
  const [introOpen, setIntroOpen] = useState(true);
  const [sound, setSound] = useState(false);
  const [dark, setDark] = useState(true);
  const [videoError, setVideoError] = useState(false);
  const [sending, setSending] = useState(false);
const [formStatus, setFormStatus] = useState("");

  return (
    <main className={dark ? "portfolio dark" : "portfolio light"}>
      {introOpen && (
        <div className="intro-screen">
          <video
            className="intro-video"
            autoPlay
            muted={!sound}
            playsInline
            onEnded={() => setIntroOpen(false)}
            onError={() => setVideoError(true)}
          >
            <source src="/videos/intro.mp4" type="video/mp4" />
          </video>

          <div className="intro-shade">
            <span className="intro-logo">VB</span>
            <div className="intro-message">
              <span className="eyebrow">WELCOME TO MY WORLD</span>
              <h1>Hi, I'm <span>Vinesh Bin.</span></h1>
              <p>Full Stack .NET Developer · ASP.NET Core · React</p>
              {videoError && (
                <p>Add your video at public/videos/intro.mp4</p>
              )}
              <button
                className="button"
                onClick={() => setIntroOpen(false)}
              >
                Enter Portfolio ↗
              </button>
            </div>
            <button
              className="sound-button"
              onClick={() => setSound(!sound)}
            >
              {sound ? "Sound On" : "Enable Sound"}
            </button>
            <button
              className="skip-button"
              onClick={() => setIntroOpen(false)}
            >
              Skip Intro →
            </button>
          </div>
        </div>
      )}

      <header className="hero" id="home">
        <div className="hero-background" />

        <nav className="navbar">
          <a className="brand" href="#home">
            VB <span>Vinesh Bin</span>
          </a>
          <div className="nav-links">
            <a className="active" href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
            <button
              className="theme-button"
              onClick={() => setDark(!dark)}
              aria-label="Toggle theme"
            >
              {dark ? "☀" : "☾"}
            </button>
          </div>
        </nav>

        <div className="social-rail">
          <a href="https://github.com/" aria-label="GitHub">GH</a>
          <a href="https://linkedin.com/" aria-label="LinkedIn">in</a>
          <a href="https://instagram.com/" aria-label="Instagram">◎</a>
          <a href="https://youtube.com/" aria-label="YouTube">▶</a>
        </div>

        <div className="hero-copy">
          {/* <span className="hero-kicker">HELLO, WORLD!</span> */}
          <h1>
            Hi, I'm
            <span className="name-gradient">Vinesh Bin</span>
          </h1>
          <h2>Full Stack Developer</h2>
          <p>
            I build modern web applications using
            ASP.NET Core, C#, SQL Server, React and more.
          </p>
          <p>
            Turning ideas into real web applications
            with clean code and creativity.
          </p>
          <a className="handwritten" href="#projects">
            Let's build<br />Something Amazing ↗
          </a>
        </div>

        <a className="scroll-cue" href="#about">
          <span>↓</span>
          Scroll Down
        </a>
      </header>

     
<section className="about section" id="about">
  <div className="section-copy">
    <span className="eyebrow">◉ ABOUT ME</span>
    <h2>Who Am I?</h2>

    <p>
      I'm Vinesh Bin, a developer interested in
      building web applications and solving
      real-world problems. I enjoy learning
      new technologies and improving my skills.
    </p>

    <div className="info-grid">
      {/* Education Card */}
      <button
        type="button"
        className={`info-card education-trigger ${
          showEducation ? "active" : ""
        }`}
        onClick={() => setShowEducation(!showEducation)}
        aria-expanded={showEducation}
        aria-controls="education-details"
      >
        <span>🎓</span>
        <div>
          <b>Education</b>
          <small>
            {showEducation ? "Hide details ↑" : "View details ↓"}
          </small>
        </div>
      </button>

      {/* Location Card */}
      <div className="info-card">
        <span>⌖</span>
        <div>
          <b>Location</b>
          <small>Uttar Pradesh, India</small>
        </div>
      </div>

      {/* Email Card */}
      <div className="info-card">
        <span>✉</span>
        <div>
          <b>Email</b>
          <small>vineshbin81@gmail.com</small>
        </div>
      </div>
    </div>

   
{showEducation && (
  <div
    className="education-modal-overlay"
    onClick={() => setShowEducation(false)}
  >
    <div
      className="education-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="education-modal-title"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        type="button"
        className="education-modal-close"
        onClick={() => setShowEducation(false)}
        aria-label="Close education details"
      >
        ×
      </button>

      <div className="education-details-header">
        <span className="education-icon">🎓</span>
        <div>
          <span className="eyebrow">MY EDUCATION</span>
          <h3 id="education-modal-title">Education Details</h3>
        </div>
      </div>

      <div className="education-item">
        <span className="education-dot"></span>
        <div>
          <h4>B.Tech in Artificial Intelligence &amp; Machine Learning</h4>
          <p>M.G. Institute of Management</p>
          <p>Dr. A.P.J. Abdul Kalam Technical University (AKTU)</p>
          <span className="education-status">Currently Pursuing</span>
        </div>
      </div>

      <div className="education-item">
        <span className="education-dot"></span>
        <div>
          <h4>Diploma</h4>
          <p>Course: Computer Science And Engineering</p>
          <p>College: Government Polytechnic Kulpahad Mahoba</p>
          <p>Board / University: Uttar Pradesh Board Of Technical Education</p>
          <span className="education-status">Diploma Details</span>
        </div>
      </div>

      <div className="education-item">
        <span className="education-dot"></span>
        <div>
          <h4>Class 10th</h4>
          <p>School: Gyaneshwari High School Gaura Gopalganj</p>
          <p>Board: Bihar School Examination Board</p>
          <span className="education-status">Secondary Education</span>
        </div>
      </div>
    </div>
  </div>
)}



    <a
      className="button button-outline"
      href="/Vinesh-Bin-Resume.pdf"
      download
    >
      Download Resume ↓
    </a>
  </div>

  <div className="portrait-area">
    <div className="portrait-frame">
      <img
        src="/images/profile.jpeg"
        alt="Vinesh Bin"
        onError={(e) => {
          e.currentTarget.style.display = "none";
        }}
      />
      <span className="portrait-fallback">VB</span>
    </div>

    <span className="floating-note note-one">Vinesh Bin ↗</span>

    <span className="floating-note note-two">
      Code.<br />Create.<br />Grow.
    </span>

    <div className="quote-card">
      “Better Code<br />Better Tomorrow”
    </div>
  </div>
</section>


      <section className="skills section" id="skills">
        <div className="section-copy">
          <span className="eyebrow">◉ MY SKILLS</span>
          <h2>Technologies I <span>Work With</span></h2>
          <p>
            I use modern technologies and tools to
            build scalable, responsive and
            user-friendly web applications.
          </p>
          <a className="button button-outline" href="#projects">
            Explore My Projects ↓
          </a>
        </div>

        <div className="skills-grid">
          {skills.map(([name, icon]) => (
            <div className="skill-item" key={name}>
              <div className="skill-icon">
                <img
                  src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${icon}`}
                  alt=""
                  loading="lazy"
                />
              </div>
              <span>{name}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="projects section" id="projects">
        <div className="section-copy">
          <span className="eyebrow">◉ MY PROJECTS</span>
          <h2>My Projects</h2>
          <p>Some of the projects I've built and worked on.</p>
          <a className="button button-outline" href="#contact">
            Let's Connect ↗
          </a>
        </div>

        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.title}>
              <div className="project-image">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                />
                <span className="tech-tag">{project.tech}</span>
              </div>
              <div className="project-details">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
    
<div className="project-actions">
  <button
    type="button"
    className="project-link"
    onClick={() => setSelectedProject(projectDetails[project.title])}
  >
    About Project ↗
  </button>

  <a href="#contact" className="project-link">
    Discuss Project ↗
  </a>
</div>
              </div>
            </article>
          ))}
        </div>
      </section>
{selectedProject && (
  <div
    className="education-modal-overlay"
    onClick={() => setSelectedProject(null)}
  >
    <div
      className="education-modal"
      role="dialog"
      aria-modal="true"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        type="button"
        className="project-modal-close"
        onClick={() => setSelectedProject(null)}
        aria-label="Close popup"
      >
        ×
      </button>

      <span className="eyebrow">PROJECT DETAILS</span>

      <h2>{selectedProject.title}</h2>

      <p>{selectedProject.description}</p>

      <h3>Key Features</h3>
      <ul>
        {selectedProject.features.map((feature, index) => (
          <li key={index}>{feature}</li>
        ))}
      </ul>

      <h3>Technologies Used</h3>
      <p>{selectedProject.technologies}</p>
    </div>
  </div>
)}

      <section className="experience section" id="experience">
        <div className="experience-visual">
          <div className="workspace-caption">
            <span className="eyebrow">MY WORKSPACE</span>
            <h3>Ideas into reality.</h3>
          </div>
        </div>

        <div className="experience-content">
          <span className="eyebrow">◉ MY JOURNEY</span>
          <h2>What I've Worked On</h2>

          <div className="timeline">
            <article>
              <span className="timeline-dot" />
              <div><h3>.NET Development</h3><p>MVC, CRUD and database-driven applications</p></div>
            </article>
            <article>
              <span className="timeline-dot" />
              <div><h3>Frontend Development</h3><p>HTML, CSS, JavaScript and React</p></div>
            </article>
          </div>
        </div>

        <div className="highlights">
          <h3>Key Highlights</h3>
          <p>✓ Built multiple practice projects</p>
          <p>✓ Worked with .NET and EF Core</p>
          <p>✓ Developed responsive interfaces</p>
          <p>✓ Used SQL for data management</p>
          <p>✓ Focused on clean code practices</p>
        </div>
      </section>

      <section className="contact section" id="contact">
        <div className="section-copy">
          <span className="eyebrow">◉ LET'S CONNECT</span>
          <h2>Get In Touch</h2>
          <p>Have a project in mind or just want to say hello?</p>
          <p>Feel free to reach out to me!</p>
        </div>

      
<form
  className="contact-form"
  onSubmit={async (e) => {
    e.preventDefault();

    if (sending) return;

    setSending(true);
    setFormStatus("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.get("name"),
          from_email: formData.get("email"),
          message: formData.get("message"),
          to_email: "vineshbin81@gmail.com",
        },
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        }
      );

      setFormStatus("Message sent successfully!");
      form.reset();
    } catch (error) {
      console.error("Email sending failed:", error);
      setFormStatus(
        "Message send nahi hua. Please dobara try karein."
      );
    } finally {
      setSending(false);
    }
  }}
>
  <label>
    Your Name
    <input
      name="name"
      placeholder="Enter your name"
      required
    />
  </label>

  <label>
    Your Email
    <input
      name="email"
      type="email"
      placeholder="Enter your email"
      required
    />
  </label>

  <label className="message-field">
    Message
    <textarea
      name="message"
      placeholder="Tell me about your project..."
      required
      rows="4"
    />
  </label>

  <button
    className="button submit-button"
    type="submit"
    disabled={sending}
  >
    {sending ? "Sending..." : "Send Message ↗"}
  </button>

  {formStatus && (
    <p
      className="message-field"
      role="status"
      aria-live="polite"
    >
      {formStatus}
    </p>
  )}
</form>


        <div className="contact-details">
          <p>✉ <span>Email<small>vineshbin81@gmail.com</small></span></p>
          <p>⌖ <span>Location<small>Uttar Pradesh, India</small></span></p>
          <p>⌘ <span>Open to<small>Developer opportunities</small></span></p>
        </div>
      </section>

      <footer className="footer">
        <a className="brand" href="#home">VB <span>Vinesh Bin</span></a>
        <span>© {new Date().getFullYear()} Vinesh Bin</span>
        <span>Code · Build · Grow</span>
      </footer>
    </main>
  );
}

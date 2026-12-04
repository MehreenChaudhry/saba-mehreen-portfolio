import "./App.css";
import emailjs from "@emailjs/browser";


function App() {

function handleSubmit(e) {
  e.preventDefault();

  emailjs.sendForm(
    "service_20mkgzi",
    "template_1o93esj",
    e.target,
   "uQe3rPfScq6cmyOGD"
  )
  .then(() => {
   alert("Thank you! Your message has been sent successfully.");
    e.target.reset();
  })
  .catch(() => {
    alert("Message could not be sent. Please try again.");
  });
}

  return (
    <div>


<nav className="navbar">
  <h2>Saba Mehreen</h2>

  <ul>
    <li><a href="#home" id="home">Home</a></li>
    <li><a href="#about" id="about">About</a></li>
    <li><a href="#skills" id="skills">Skills</a></li>
    <li><a href="#projects" id="projects">Projects</a></li>
    <li><a href="#contact" id="contact">Contact</a></li>
  </ul>
</nav>


{/* nav End */}
<section className="home" id="home">

  <div className="home-content">
    <h3>Hello, I'm</h3>

    <h1>Saba Mehreen</h1>

    <h2>Frontend Developer</h2>

    <p>
      I am a passionate frontend developer.
      I love creating beautiful and user-friendly websites.
    </p>

    <button>Contact Me</button>
  </div>

  <div className="home-image">
    <img src="\Modern MERN Stack Workspace.png" alt="Saba Mehreen" />
  </div>

</section>
{/*  Home End Here */}
<section className="about" id="about">

  <h1>About Me</h1>

  <h3>Frontend Developer</h3>

  <p>
    My name is Saba Mehreen. I am a Software
    Engineering student and an aspiring Frontend
    Developer. I enjoy creating beautiful,
    responsive and user-friendly websites.
    I am continuously learning new technologies
    and improving my development skills.
  </p>

  <h3>Education</h3>

  <p>
    BS Software Engineering
    <br />
    University of Gujrat
    <br />
    2022 - 2026
  </p>

</section>
{/*  About Engd here */}
<section className="skills" id="skills">

  <h1>My Skills</h1>

  <div className="skills-container">

    <div className="skill-card">
      <h2>HTML</h2>
    </div>

    <div className="skill-card">
      <h2>CSS</h2>
    </div>

    <div className="skill-card">
      <h2>Tailwind CSS</h2>
    </div>

    <div className="skill-card">
      <h2>Bootstrap</h2>
    </div>

    <div className="skill-card">
      <h2>JavaScript</h2>
    </div>

    <div className="skill-card">
      <h2>React</h2>
    </div>

  </div>

  <h1>Currently Learning</h1>

  <div className="skills-container">

    <div className="skill-card">
      <h2>Express.js</h2>
    </div>

    <div className="skill-card">
      <h2>Node.js</h2>
    </div>

  </div>

</section>
{/* ski;;s Ends Here */}

<section className="projects" id="projects">

  <h1>My Projects</h1>

  <div className="projects-container">

    <div className="project-card">
      <h2>ToDo App</h2>
      <p>A task management application built with JavaScript.</p>
      <h4>HTML | CSS | JavaScript</h4>
      <a href="#" target="_blank">View Project</a>
    </div>

    <div className="project-card">
      <h2>Calculator</h2>
      <p>A simple calculator for basic mathematical operations.</p>
      <h4>HTML | CSS | JavaScript</h4>
      <a href="#" target="_blank">View Project</a>
    </div>

    <div className="project-card">
      <h2>Portfolio Website</h2>
      <p>My personal portfolio website to showcase my skills.</p>
      <h4>React | CSS</h4>
      <a href="#" target="_blank">View Project</a>
    </div>

  </div>

</section>
 {/*  ProJects Ends Here  */}


<section className="contact" id="contact">
  <h1>Contact Me</h1>

  <p>Have a project in mind? Let's work together!</p>

  <form onSubmit={handleSubmit}>
 <input type="text" name="name" placeholder="Your Name" required />

<input type="email" name="email" placeholder="Your Email" required />

<input type="tel" name="phone" placeholder="Your WhatsApp Number" required />

<textarea name="message" placeholder="Your Message" required></textarea>

    <button type="submit">Send Message</button>
  </form>

</section>
{/*  cotact End */}

<footer className="footer">

  <h2>Saba Mehreen</h2>

  <p>Frontend Developer</p>

  <div className="footer-links">
    <a href="#home">Home</a>
    <a href="#about">About</a>
    <a href="#skills">Skills</a>
    <a href="#projects">Projects</a>
    <a href="#contact">Contact</a>
  </div>

  <p className="copyright">
    © 2026 Saba Mehreen. All Rights Reserved.
  </p>

</footer>

    </div>
  );
}

export default App;

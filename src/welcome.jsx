import './App.css';
 
function App() {
  return (
    <div className="App">
 
      {/* Hero Section */}
      <section className="hero">
        <h1>Hi, I'm Your Name</h1>
        <p>I'm a Web Developer</p>
      </section>
 
      {/* About Section */}
      <section className="about">
        <h2>About Me</h2>
        <p>Write something about yourself here.</p>
      </section>
 
      {/* Skills Section */}
      <section className="skills">
        <h2>Skills</h2>
        <ul>
          <li>HTML</li>
          <li>CSS</li>
          <li>JavaScript</li>
          <li>React</li>
        </ul>
      </section>
 
      {/* Projects Section */}
      <section className="projects">
        <h2>Projects</h2>
        <p>Add your projects here.</p>
      </section>
 
      {/* Contact Section */}
      <section className="contact">
        <h2>Contact Me</h2>
        <p>Email: youremail@example.com</p>
      </section>
 
    </div>
  );
}
 
export default App;
 
 

 
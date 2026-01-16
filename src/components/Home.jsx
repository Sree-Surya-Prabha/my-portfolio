const Home = () => {
  return (
    <section id="home" style={{ textAlign: "center" }}>
      <img src="/profile.png" alt="Profile" className="profile-img" />

      <h1>
        Hi, I'm <span style={{ color: "var(--accent)" }}>B V Sree Surya Prabha</span>
      </h1>

      <p>
        Frontend Developer | ReactJS Learner <br />
        B.Tech CSE (IoT & Automation)
      </p>

      <br />
      <a href="#contact">Get In Touch</a> |{" "}
      <a href="/resume.pdf">Download Resume</a>
    </section>
  );
};

export default Home;

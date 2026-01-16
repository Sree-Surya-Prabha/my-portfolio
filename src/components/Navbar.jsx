const Navbar = () => {
  const toggleTheme = () => {
    document.body.classList.toggle("light");
  };

  return (
    <nav className="navbar">
      {/* Left Logo */}
      <div className="nav-logo">SP</div>

      {/* Right Menu */}
      <div className="nav-right">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#internships">Internships</a>
        <a href="#projects">Projects</a>
        <a href="#services">Services</a>
        <a href="#contact">Contact</a>

        {/* Theme Toggle */}
        <button className="theme-btn" onClick={toggleTheme}>
          🌙 / ☀️
        </button>
      </div>
    </nav>
  );
};

export default Navbar;

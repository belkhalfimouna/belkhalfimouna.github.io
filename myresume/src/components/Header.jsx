import profile from "../assets/profile.jpg";

function Header() {
  return (
    <header className="header">
      <img src={profile} alt="profile" className="profile-img" />

      <h1>Mouna Belkhalfi</h1>

      <h2>Étudiante en Informatique </h2>
      <h5>Faculte des sicences Cadi Ayaad Semlalia </h5>

      <div className="links">
        <p>Email : m.belkhalfi1326@uca.ac.ma</p>

        <a href="https://github.com/belkhalfimouna">GitHub</a>
        <br></br>

        <a href="https://www.linkedin.com/in/mouna-belkhalfi-487690409/">
          LinkedIn
        </a>
      </div>
    </header>
  );
}

export default Header;

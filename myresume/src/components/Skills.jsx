import { useEffect } from "react";
import $ from "jquery";

function Skills() {
  useEffect(() => {
    $(".html").animate({ width: "95%" }, 1500);
    $(".css").animate({ width: "90%" }, 1500);
    $(".js").animate({ width: "85%" }, 1500);
    $(".cpp").animate({ width: "80%" }, 1500);
    $(".algo").animate({ width: "88%" }, 1500);
  }, []);

  return (
    <section className="skills">
      <h1>Compétences</h1>

      <div className="skill">
        <p>HTML</p>
        <div className="bar-container">
          <div className="bar html"></div>
        </div>
      </div>

      <div className="skill">
        <p>CSS</p>
        <div className="bar-container">
          <div className="bar css"></div>
        </div>
      </div>

      <div className="skill">
        <p>JavaScript</p>
        <div className="bar-container">
          <div className="bar js"></div>
        </div>
      </div>

      <div className="skill">
        <p>C++</p>
        <div className="bar-container">
          <div className="bar cpp"></div>
        </div>
      </div>

      <div className="skill">
        <p>Algorithmique</p>
        <div className="bar-container">
          <div className="bar algo"></div>
        </div>
      </div>
    </section>
  );
}

export default Skills;

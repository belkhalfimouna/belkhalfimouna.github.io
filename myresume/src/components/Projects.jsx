import ProjectCard from "./ProjectCard";

function Projects() {
  return (
    <section className="projects">
      <h1>Mes projets</h1>

      <ProjectCard
        title="Bibliothèque Numérique"
        description="Interface web permettant la gestion des emprunts de livres pour les étudiants de la Faculté des Sciences Semlalia."
        tech="HTML, CSS, JavaScript"
        link="https://mini-projet-fgm.github.io/mini-projet-fgm//"
      />

      <ProjectCard
        title="Jeu 2D"
        description="Développement d’un jeu 2D interactif avec gestion des déplacements, collisions et animations."
        tech="C++, SFML"
        link="https://github.com/"
      />
    </section>
  );
}

export default Projects;

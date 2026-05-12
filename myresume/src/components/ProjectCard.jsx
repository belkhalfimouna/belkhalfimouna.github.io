function ProjectCard({ title, description, tech, link }) {
  return (
    <div className="project-card">
      <h2>{title}</h2>

      <p>{description}</p>

      <h4>{tech}</h4>

      <a href={link} target="_blank">
        Voir projet
      </a>
    </div>
  );
}

export default ProjectCard;

import { projects } from '../data/portfolioData'

function ProjectsPage() {
  return (
    <section className="card">
      <h2>Projects</h2>
      <div className="projects">
        {projects.map((project) => (
          <article className="project" key={project.title}>
            <h3>{project.title}</h3>
            <p className="stack">{project.stack}</p>
            <p>{project.description}</p>
            <div className="project-links">
              {project.github && (
                <a
                  className="project-link"
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub Repo
                </a>
              )}
              {project.live && (
                <a
                  className="project-link project-link-live"
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                >
                  Live Demo
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default ProjectsPage

import projects from '../../data/projects'
import useReveal from '../../hooks/useReveal'
import ProjectCard from './ProjectCard'
import './Projects.css'

/**
 * Projects
 * Displays the project grid. Data lives in src/data/projects.js so
 * new projects can be added without touching this component.
 */
export default function Projects() {
  const containerRef = useReveal()

  return (
    <section id="projects" className="section projects" ref={containerRef}>
      <div className="container">
        <span className="section-eyebrow reveal">03. Projects</span>
        <h2 className="section-title reveal">
          Things I've <span className="highlight">built</span>
        </h2>
        <p className="section-subtitle reveal">
          A mix of coursework, self-practice, and side projects I used to learn by doing.
        </p>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

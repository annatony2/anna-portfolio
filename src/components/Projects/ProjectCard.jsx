/**
 * ProjectCard
 * Renders a single project's title, description, tags, and links.
 * Kept as a small, reusable presentational component so Projects.jsx
 * only has to worry about layout and data.
 */
export default function ProjectCard({ project, index }) {
  const { title, description, tags, github, demo } = project

  return (
    <article className="project-card glass-panel reveal" style={{ transitionDelay: `${index * 80}ms` }}>
      <div className="project-card-top">
        <span className="project-index">{String(index + 1).padStart(2, '0')}</span>
        <div className="project-card-icon" aria-hidden="true">
          &lt;/&gt;
        </div>
      </div>

      <h3 className="project-title">{title}</h3>
      <p className="project-description">{description}</p>

      <ul className="project-tags">
        {tags.map((tag) => (
          <li key={tag} className="project-tag">
            {tag}
          </li>
        ))}
      </ul>

      <div className="project-actions">
        <a href={github} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
          GitHub
        </a>
        <a href={demo} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
          Live Demo
        </a>
      </div>
    </article>
  )
}

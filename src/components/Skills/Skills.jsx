import skills from '../../data/skills'
import useReveal from '../../hooks/useReveal'
import './Skills.css'

/**
 * Skills
 * Renders each skill as a glass card with an animated proficiency
 * bar. Bars animate to their target width once the section scrolls
 * into view (handled purely with CSS + the shared reveal class).
 */
export default function Skills() {
  const containerRef = useReveal()

  return (
    <section id="skills" className="section skills" ref={containerRef}>
      <div className="container">
        <span className="section-eyebrow reveal">02. Skills</span>
        <h2 className="section-title reveal">
          Tools I <span className="highlight">work with</span>
        </h2>
        <p className="section-subtitle reveal">
          A snapshot of the languages and tools I use to learn, build, and ship projects.
        </p>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div
              key={skill.name}
              className="skill-card glass-panel reveal"
              style={{ transitionDelay: `${index * 60}ms` }}
            >
              <div className="skill-card-header">
                <span className="skill-name">{skill.name}</span>
                <span className="skill-level">{skill.level}%</span>
              </div>
              <div className="skill-bar-track">
                <div className="skill-bar-fill" style={{ '--target-width': `${skill.level}%` }} />
              </div>
              <span className="skill-group">{skill.group}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

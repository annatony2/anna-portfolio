import useReveal from '../../hooks/useReveal'
import './About.css'

const HIGHLIGHTS = [
  { label: 'Focus', value: 'Frontend Development' },
  { label: 'Currently learning', value: 'React.js' },
  { label: 'Degree', value: 'B.Tech, Computer Science' },
  { label: 'Enjoys', value: 'Solving programming problems' },
]

/**
 * About
 * A short, human introduction paired with a quick-facts panel styled
 * as a glass card. Keeps copy specific rather than generic.
 */
export default function About() {
  const containerRef = useReveal()

  return (
    <section id="about" className="section about" ref={containerRef}>
      <div className="container">
        <span className="section-eyebrow reveal">01. About Me</span>
        <h2 className="section-title reveal">
          A little <span className="highlight">about me</span>
        </h2>

        <div className="about-grid">
          <div className="about-text reveal">
            <p>
              I'm Anna Tony, a Computer Science Engineering student with a growing passion for
              frontend development. What started as curiosity about how websites work has turned
              into genuine enjoyment of building interfaces that feel clean, responsive, and easy
              to use.
            </p>
            <p>
              I'm currently deepening my skills in <strong>React</strong>, learning how to think in
              components and manage state the right way. Outside of coursework, I like picking up
              new tools, working through programming problems, and building small projects that
              push me to learn something new each time.
            </p>
            <p>
              I'm actively looking for internship and placement opportunities where I can keep
              learning, contribute to real projects, and grow as a frontend engineer.
            </p>
          </div>

          <div className="about-panel glass-panel reveal">
            <p className="about-panel-title">Quick facts</p>
            <ul className="about-facts">
              {HIGHLIGHTS.map((item) => (
                <li key={item.label} className="about-fact">
                  <span className="about-fact-label">{item.label}</span>
                  <span className="about-fact-value">{item.value}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

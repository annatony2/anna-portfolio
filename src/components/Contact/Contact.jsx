import { useState } from 'react'
import useReveal from '../../hooks/useReveal'
import './Contact.css'

const CONTACT_LINKS = [
  {
    id: 'email',
    label: 'Email',
    value: 'anna.tony@example.com',
    href: 'mailto:anna.tony@example.com',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M4 6h16v12H4V6zm0 0l8 7 8-7"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'github',
    label: 'GitHub',
    value: 'github.com/annatony2',
    href: 'https://github.com/annatony2',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 2a10 10 0 00-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.93 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.5 9.5 0 015 0c1.9-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.83-2.34 4.68-4.57 4.92.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0012 2z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'linkedin.com/in/annatony',
    href: 'https://linkedin.com/in/annatony',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M6.94 5a1.94 1.94 0 11-3.88 0 1.94 1.94 0 013.88 0zM3.5 8.75h3.4V21h-3.4V8.75zM10 8.75h3.26v1.68h.05c.45-.86 1.56-1.77 3.22-1.77 3.44 0 4.07 2.27 4.07 5.22V21h-3.4v-6.4c0-1.53-.03-3.5-2.13-3.5-2.13 0-2.46 1.67-2.46 3.39V21H10V8.75z"
          fill="currentColor"
        />
      </svg>
    ),
  },
]

/**
 * Contact
 * Provides direct contact links plus a lightweight message form.
 * The form is a front-end demo only — it doesn't submit anywhere,
 * since no backend/email service was specified in the brief.
 */
export default function Contact() {
  const containerRef = useReveal()
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormState((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    // No backend is wired up yet — this simply confirms receipt in the UI.
    setSubmitted(true)
    setFormState({ name: '', email: '', message: '' })
    setTimeout(() => setSubmitted(false), 4000)
  }

  return (
    <section id="contact" className="section contact" ref={containerRef}>
      <div className="container">
        <span className="section-eyebrow reveal">05. Contact</span>
        <h2 className="section-title reveal">
          Let's <span className="highlight">connect</span>
        </h2>
        <p className="section-subtitle reveal">
          Have an opportunity, project, or just want to say hi? My inbox is open.
        </p>

        <div className="contact-grid">
          <ul className="contact-links reveal">
            {CONTACT_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  target={link.id === 'email' ? undefined : '_blank'}
                  rel={link.id === 'email' ? undefined : 'noopener noreferrer'}
                  className="contact-link glass-panel"
                >
                  <span className="contact-link-icon">{link.icon}</span>
                  <span>
                    <span className="contact-link-label">{link.label}</span>
                    <span className="contact-link-value">{link.value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <form className="contact-form glass-panel reveal" onSubmit={handleSubmit}>
            <div className="form-row">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Your name"
                value={formState.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-row">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={formState.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-row">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="4"
                placeholder="Tell me about the opportunity or say hello..."
                value={formState.message}
                onChange={handleChange}
                required
              />
            </div>
            <button type="submit" className="btn btn-primary contact-submit">
              {submitted ? 'Message Sent ✓' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

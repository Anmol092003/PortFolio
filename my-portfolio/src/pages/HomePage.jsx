import {
  education,
  experiences,
  hobbies,
  profile,
  projects,
  skills,
} from '../data/portfolioData'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import heroPhoto from '../assets/501191432_18095391808603902_6300901763787518843_n.webp'

function HomePage() {
  const typingText = 'Full Stack Developer'
  const [typedTitle, setTypedTitle] = useState('')

  useEffect(() => {
    let currentIndex = 0
    const timer = setInterval(() => {
      currentIndex += 1
      setTypedTitle(typingText.slice(0, currentIndex))
      if (currentIndex >= typingText.length) {
        clearInterval(timer)
      }
    }, 90)

    return () => clearInterval(timer)
  }, [])

  return (
    <>
      <section className="hero-cover-image" id="home">
        <img className="hero-bg" src={heroPhoto} alt={`${profile.name} profile`} />
        <div className="hero-overlay">
          <p className="eyebrow">Hi, I&apos;m {profile.name.split(' ')[0]}!</p>
          <h2 className="hero-main-title">
            <span className="typed-text">{typedTitle}</span>
            <span className="typing-cursor">|</span>
          </h2>
          <p className="hero-description">{profile.objective}</p>
          <div className="hero-actions">
            <Link to="/contact" className="hero-btn hero-btn-primary">
              Contact Me
            </Link>
            <Link to="/projects" className="hero-btn hero-btn-secondary">
              View My Work
            </Link>
          </div>
          <div className="hero-social">
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              in
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer">
              gh
            </a>
            <a href={`mailto:${profile.email}`}>@</a>
          </div>
        </div>
      </section>

      <section className="card" id="experience">
        <h2>Experience</h2>
        {experiences.map((item) => (
          <div className="entry" key={`${item.company}-${item.role}`}>
            <h3>
              {item.company} — {item.role}
            </h3>
            <p>{item.description}</p>
          </div>
        ))}
      </section>

      <section className="card" id="projects">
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

      <section className="grid" id="skills-education">
        <article className="card">
          <h2>Skills</h2>
          <ul className="chips">
            {skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </article>

        <article className="card">
          <h2>Education</h2>
          {education.map((item) => (
            <div className="entry" key={`${item.institute}-${item.period}`}>
              <h3>
                {item.institute} ({item.period})
              </h3>
              <p>{item.details}</p>
            </div>
          ))}
        </article>
      </section>

      <section className="card" id="contact">
        <h2>Contact</h2>
        <div className="contact">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={`tel:${profile.phone.replace(/\s+/g, '')}`}>{profile.phone}</a>
          <a href={profile.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>
      </section>

      <section className="card">
        <h2>Hobbies</h2>
        <p>{hobbies.join(', ')}</p>
      </section>
    </>
  )
}

export default HomePage

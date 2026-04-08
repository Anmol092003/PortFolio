import { experiences } from '../data/portfolioData'

function ExperiencePage() {
  return (
    <section className="card">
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
  )
}

export default ExperiencePage

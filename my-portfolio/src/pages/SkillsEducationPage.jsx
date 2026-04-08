import { education, hobbies, skills } from '../data/portfolioData'

function SkillsEducationPage() {
  return (
    <>
      <section className="grid">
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

      <section className="card">
        <h2>Hobbies</h2>
        <p>{hobbies.join(', ')}</p>
      </section>
    </>
  )
}

export default SkillsEducationPage

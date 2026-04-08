import { useState } from 'react'
import { profile } from '../data/portfolioData'

function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState({
    type: '',
    message: '',
  })

  const recipientEmail = 'anmolsharma092003@gmail.com'

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus({ type: '', message: '' })

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${recipientEmail}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            message: formData.message,
            _subject: `Portfolio Contact from ${formData.name}`,
            _captcha: 'false',
          }),
        },
      )

      if (!response.ok) {
        throw new Error('Failed to send')
      }

      setSubmitStatus({
        type: 'success',
        message: 'Message sent successfully.',
      })
      setFormData({ name: '', email: '', message: '' })
    } catch {
      setSubmitStatus({
        type: 'error',
        message: 'Unable to send right now. Please try again.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="card">
      <h2>Contact</h2>
      <p className="objective">Reach out for opportunities and collaboration.</p>
      <div className="contact-grid">
        <div>
          <div className="contact">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href={`tel:${profile.phone.replace(/\s+/g, '')}`}>
              {profile.phone}
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Your name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="your.email@example.com"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            rows="5"
            placeholder="Write your message..."
            value={formData.message}
            onChange={handleChange}
            required
          />

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Sending...' : 'Send Message'}
          </button>
          {submitStatus.message && (
            <p className={`form-status ${submitStatus.type}`}>
              {submitStatus.message}
            </p>
          )}
        </form>
      </div>
    </section>
  )
}

export default ContactPage

import { useState } from 'react'
import content from '../content.js'

const STORAGE_KEY = 'mukgeumnanum-waitlist-emails'
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function readStoredEmails() {
  let serialized

  try {
    serialized = window.localStorage.getItem(STORAGE_KEY)
  } catch {
    return { emails: [], unavailable: true, invalidData: false }
  }

  if (!serialized) {
    return { emails: [], unavailable: false, invalidData: false }
  }

  try {
    const parsed = JSON.parse(serialized)

    if (!Array.isArray(parsed) || parsed.some((email) => typeof email !== 'string')) {
      return { emails: [], unavailable: false, invalidData: true }
    }

    return { emails: parsed, unavailable: false, invalidData: false }
  } catch {
    return { emails: [], unavailable: false, invalidData: true }
  }
}

function Waitlist() {
  const [initialStorage] = useState(readStoredEmails)
  const [email, setEmail] = useState('')
  const [emails, setEmails] = useState(initialStorage.emails)
  const [message, setMessage] = useState(() =>
    initialStorage.unavailable || initialStorage.invalidData
      ? { type: 'error', text: content.waitlist.storageReadError }
      : null,
  )

  function handleSubmit(event) {
    event.preventDefault()
    setMessage(null)

    const normalizedEmail = email.trim().toLowerCase()

    if (!EMAIL_PATTERN.test(normalizedEmail)) {
      setMessage({ type: 'error', text: content.waitlist.error })
      return
    }

    const result = readStoredEmails()

    if (result.unavailable) {
      setMessage({ type: 'error', text: content.waitlist.storageWriteError })
      return
    }

    const currentEmails = result.emails

    if (currentEmails.some((storedEmail) => storedEmail.toLowerCase() === normalizedEmail)) {
      setEmails(currentEmails)
      setMessage({ type: 'error', text: content.waitlist.duplicate })
      return
    }

    const updatedEmails = [...currentEmails, normalizedEmail]

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedEmails))
    } catch {
      setMessage({ type: 'error', text: content.waitlist.storageWriteError })
      return
    }

    setEmails(updatedEmails)
    setEmail('')
    setMessage({ type: 'success', text: content.waitlist.done })
  }

  return (
    <section className="waitlist-section section-shell" id="waitlist">
      <div className="waitlist-card">
        <p className="eyebrow">{content.waitlist.eyebrow}</p>
        <h2>{content.waitlist.title}</h2>
        <p className="waitlist-description">{content.waitlist.description}</p>
        <form className="waitlist-form" onSubmit={handleSubmit} noValidate>
          <label className="visually-hidden" htmlFor="waitlist-email">
            {content.waitlist.emailLabel}
          </label>
          <input
            id="waitlist-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder={content.waitlist.emailPlaceholder}
            value={email}
            onChange={(event) => {
              setEmail(event.target.value)
              setMessage(null)
            }}
          />
          <button type="submit">{content.waitlist.submit}</button>
        </form>
        {message && (
          <p
            className={`waitlist-message waitlist-message--${message.type}`}
            role="status"
          >
            {message.text}
          </p>
        )}
        <p className="waitlist-count" aria-live="polite">
          {content.waitlist.countLabel} <strong>{emails.length}</strong>{' '}
          {content.waitlist.countUnit}
        </p>
      </div>
    </section>
  )
}

export default Waitlist

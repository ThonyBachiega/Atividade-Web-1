import React, { useState } from 'react'

const Assinar: React.FC = () => {
  const [email, setEmail] = useState('')
  const [consent, setConsent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) {
      alert('Por favor insira um e-mail válido.')
      return
    }
    if (!consent) {
      alert('Por favor aceite a política de privacidade.')
      return
    }
    // Aqui podemos integrar com API no futuro.
    const payload = { email, consent, createdAt: new Date().toISOString() }
    try {
      const existing = JSON.parse(localStorage.getItem('habit_newsletter') || '[]')
      existing.push(payload)
      localStorage.setItem('habit_newsletter', JSON.stringify(existing))
    } catch (err) {
      localStorage.setItem('habit_newsletter', JSON.stringify([payload]))
    }
    alert(`Obrigado! E-mail ${email} inscrito.`)
    setEmail('')
    setConsent(false)
  }

  return (
    <section className="panel" aria-labelledby="newsletter-title" style={{ maxWidth: 760, margin: '0 auto' }}>
      <h2 id="newsletter-title" style={{ fontSize: 'var(--font-size-4xl)', marginBottom: 'var(--space-lg)' }}>Assine a newsletter</h2>
      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 'var(--space-md)' }}>
        <label htmlFor="newsletter-email">E-mail</label>
        <input id="newsletter-email" className="form-control" type="email" placeholder="E-mail" value={email} onChange={(e) => setEmail(e.target.value)} />

        <label htmlFor="newsletter-consent" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', color: 'var(--color-gray-700)', fontSize: 'var(--font-size-sm)' }}>
          <input id="newsletter-consent" type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
          Concordo em receber comunicações e li a política de privacidade.
        </label>

        <div>
          <button type="submit" className="btn btn--success">Assinar</button>
        </div>
      </form>
    </section>
  )
}

export default Assinar

import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Login: React.FC = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // placeholder auth
    if (!email || !password) {
      alert('Por favor preencha e-mail e senha')
      return
    }
    alert(`Logado como ${email}`)
    navigate('/')
  }

  return (
    <section className="panel" style={{ maxWidth: 480, margin: '0 auto' }}>
      <h2 style={{ marginBottom: 'var(--space-md)' }}>Entrar</h2>
      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 'var(--space-md)' }}>
        <label htmlFor="login-email">E-mail</label>
        <input id="login-email" className="form-control" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />

        <label htmlFor="login-password">Senha</label>
        <input id="login-password" className="form-control" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />

        <div>
          <button type="submit" className="btn btn--primary">Entrar</button>
        </div>
      </form>
    </section>
  )
}

export default Login

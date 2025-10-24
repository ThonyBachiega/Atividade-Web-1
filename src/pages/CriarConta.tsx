import React, { useState } from 'react'

const CriarConta: React.FC = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name || !email || !password) {
      alert('Por favor preencha todos os campos')
      return
    }
    alert(`Conta criada para ${name}`)
    setName('')
    setEmail('')
    setPassword('')
  }

  return (
    <section className="panel" style={{ maxWidth: 640, margin: '0 auto' }}>
      <h2>Criar conta</h2>
      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 'var(--space-md)' }}>
        <label htmlFor="name">Nome</label>
        <input id="name" className="form-control" value={name} onChange={(e) => setName(e.target.value)} />

        <label htmlFor="email">E-mail</label>
        <input id="email" className="form-control" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />

        <label htmlFor="password">Senha</label>
        <input id="password" className="form-control" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />

        <div>
          <button type="submit" className="btn btn--primary">Criar conta</button>
        </div>
      </form>
    </section>
  )
}

export default CriarConta

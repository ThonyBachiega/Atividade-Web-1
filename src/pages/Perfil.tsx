import React from 'react'

const Perfil: React.FC = () => {
  return (
    <section className="panel" style={{ maxWidth: 720, margin: '0 auto' }}>
      <h2>Meu perfil</h2>
      <div style={{ display: 'grid', gap: 'var(--space-md)' }}>
        <p><strong>Nome:</strong> Usuário Exemplo</p>
        <p><strong>E-mail:</strong> usuario@exemplo.com</p>
        <div>
          <button className="btn btn--secondary">Editar perfil</button>
          <button className="btn btn--danger" style={{ marginLeft: 'var(--space-sm)' }}>Sair</button>
        </div>
      </div>
    </section>
  )
}

export default Perfil

import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const AdminCriarPost: React.FC = () => {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title || !content) {
      alert('Preencha título e conteúdo')
      return
    }
    alert('Post criado (mock)')
    setTitle('')
    setContent('')
  }

  return (
    <div className="admin-layout">
      <aside className="sidebar"><h3>Admin</h3>
        <nav>
          <ul>
            <li><Link to="/admin/fila-revisao">Fila de revisão</Link></li>
            <li><Link to="/admin/escolhas">Escolhas</Link></li>
            <li><Link to="/admin/criar-post">Criar post</Link></li>
            <li><Link to="/admin/comentarios">Comentários</Link></li>
          </ul>
        </nav>
      </aside>
      <section>
        <h2>Criar Post</h2>
        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 'var(--space-md)' }}>
          <label>Título</label>
          <input className="form-control" value={title} onChange={(e) => setTitle(e.target.value)} />
          <label>Conteúdo</label>
          <textarea className="form-control textarea" value={content} onChange={(e) => setContent(e.target.value)} />
          <div>
            <button type="submit" className="btn btn--primary">Publicar</button>
          </div>
        </form>
      </section>
    </div>
  )
}

export default AdminCriarPost

import React from 'react'
import { Link } from 'react-router-dom'

const AdminEscolhas: React.FC = () => {
  return (
    <div className="admin-layout">
      <aside className="sidebar">
        <h3>Admin</h3>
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
        <h2>Escolhas do editor</h2>
        <p>Gerencie as escolhas que aparecem na home.</p>
      </section>
    </div>
  )
}

export default AdminEscolhas

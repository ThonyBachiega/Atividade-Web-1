import React from 'react'
import { Link } from 'react-router-dom'

const AdminFilaRevisao: React.FC = () => {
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
        <h2>Fila de revisão</h2>
        <table className="table">
          <thead>
            <tr><th>Título</th><th>Autor</th><th>Ações</th></tr>
          </thead>
          <tbody>
            <tr><td>Post A</td><td>Autor 1</td><td><button className="btn btn--success">Aprovar</button></td></tr>
            <tr><td>Post B</td><td>Autor 2</td><td><button className="btn btn--danger">Rejeitar</button></td></tr>
          </tbody>
        </table>
      </section>
    </div>
  )
}

export default AdminFilaRevisao

import React from 'react'
import { Link } from 'react-router-dom'

const AdminComentarios: React.FC = () => {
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
        <h2>Comentários</h2>
        <table className="table">
          <thead><tr><th>Comentário</th><th>Usuário</th><th>Ações</th></tr></thead>
          <tbody>
            <tr><td>Ótimo post!</td><td>Maria</td><td><button className="btn btn--danger">Remover</button></td></tr>
            <tr><td>Concordo com o autor.</td><td>João</td><td><button className="btn btn--danger">Remover</button></td></tr>
          </tbody>
        </table>
      </section>
    </div>
  )
}

export default AdminComentarios

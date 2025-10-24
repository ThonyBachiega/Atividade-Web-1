import React from 'react'
import { Link } from 'react-router-dom'

const Destaques: React.FC = () => {
  return (
    <>
      <section className="panel">
        <h2>Destaques</h2>
        <p>Lista de conteúdos em destaque.</p>
        <div className="cards-grid">
          <article className="card-vertical">
            <div className="card-vertical__image"></div>
            <h3 className="card-vertical__title"><Link to="/">Design eficiente</Link></h3>
            <p className="card-vertical__date">31 Jul 2025</p>
          </article>
          <article className="card-vertical">
            <div className="card-vertical__image"></div>
            <h3 className="card-vertical__title"><Link to="/">Empresas por receita</Link></h3>
            <p className="card-vertical__date">31 Jul 2025</p>
          </article>
        </div>
      </section>
    </>
  )
}

export default Destaques

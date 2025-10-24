import React from 'react'

const CategoriaTechno: React.FC = () => {
  return (
    <section>
      <h2 className="category__title">Techno</h2>
      <div className="cards-grid">
        <article className="card-vertical">
          <div className="card-vertical__image"></div>
          <h3 className="card-vertical__title">Post Techno 1</h3>
          <p className="card-vertical__date">01 Ago 2025</p>
        </article>
        <article className="card-vertical">
          <div className="card-vertical__image"></div>
          <h3 className="card-vertical__title">Post Techno 2</h3>
          <p className="card-vertical__date">15 Jul 2025</p>
        </article>
      </div>
    </section>
  )
}

export default CategoriaTechno

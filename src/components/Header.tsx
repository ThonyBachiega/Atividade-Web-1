import React, { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'

const Header: React.FC = () => {
  const navigate = useNavigate()
  const [q, setQ] = useState('')

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = q.trim()
    if (trimmed) {
      navigate(`/buscar?q=${encodeURIComponent(trimmed)}`)
    } else {
      navigate('/buscar')
    }
  }

  return (
    <header className="header">
      <nav className="nav" aria-label="Navegação principal">
        <div className="nav__container">
          <div className="nav__brand">
            <h1 className="nav__logo">HABIT</h1>
          </div>
          <ul className="nav__menu" role="menubar">
            <li className="nav__item" role="none">
              <NavLink to="/" className={({ isActive }) => isActive ? 'nav__link nav__link--active' : 'nav__link'} end>Início</NavLink>
            </li>
            <li className="nav__item" role="none">
              <NavLink to="/destaques" className={({ isActive }) => isActive ? 'nav__link nav__link--active' : 'nav__link'}>Destaques</NavLink>
            </li>
            <li className="nav__item" role="none">
              <NavLink to="/assinar" className={({ isActive }) => isActive ? 'nav__link nav__link--active' : 'nav__link'}>Assinar</NavLink>
            </li>
            <li className="nav__item" role="none">
              <NavLink to="/admin/fila-revisao" className={({ isActive }) => isActive ? 'nav__link nav__link--active' : 'nav__link'}>Admin</NavLink>
            </li>
          </ul>

          <div className="nav__actions">
            <form className="search-box" onSubmit={handleSearch} role="search" aria-label="Busca">
              <label htmlFor="global-search" className="sr-only">Buscar</label>
              <input id="global-search" className="search-box__input" placeholder="Buscar..." value={q} onChange={(e) => setQ(e.target.value)} />
              <button className="search-box__btn" type="submit">Buscar</button>
            </form>
            <button className="search-box__btn" onClick={() => navigate('/login')}>Entrar</button>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Header

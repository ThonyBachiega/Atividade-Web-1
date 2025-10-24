import React from 'react'
import { Link } from 'react-router-dom'

const Footer: React.FC = () => {
  return (
    <footer className="footer" role="contentinfo">
      <div className="footer__container">
        <nav className="footer__links" role="navigation" aria-label="Links do rodapé">
          <Link to="/" className="footer__link" aria-label="Início">Início</Link>
          <Link to="/destaques" className="footer__link">Destaques</Link>
          <Link to="/categoria/techno" className="footer__link">Techno</Link>
          <Link to="/assinar" className="footer__link">Assinar</Link>
          <Link to="/perfil" className="footer__link">Perfil</Link>
        </nav>
        <p className="footer__copyright">© 2025 Meu Site • Meu site</p>
      </div>
    </footer>
  )
}

export default Footer

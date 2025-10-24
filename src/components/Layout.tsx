import React from 'react'
import Header from './Header'
import Footer from './Footer'

const Layout: React.FC<{children?: React.ReactNode}> = ({ children }) => {
  return (
    <>
      <a href="#conteudo" className="skip-link">Pular para conteúdo</a>
      <Header />
      <main id="conteudo" className="main" role="main">
        {children}
      </main>
      <Footer />
    </>
  )
}

export default Layout

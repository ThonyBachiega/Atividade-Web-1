import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Assinar from './pages/Assinar'
import Login from './pages/Login'
import CriarConta from './pages/CriarConta'
import Destaques from './pages/Destaques'
import CategoriaTechno from './pages/CategoriaTechno'
import BuscarResultados from './pages/BuscarResultados'
import Perfil from './pages/Perfil'
import AdminFilaRevisao from './pages/AdminFilaRevisao'
import AdminEscolhas from './pages/AdminEscolhas'
import AdminCriarPost from './pages/AdminCriarPost'
import AdminComentarios from './pages/AdminComentarios'

const App: React.FC = () => {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/assinar" element={<Assinar />} />
        <Route path="/login" element={<Login />} />
        <Route path="/criar-conta" element={<CriarConta />} />
        <Route path="/destaques" element={<Destaques />} />
        <Route path="/categoria/techno" element={<CategoriaTechno />} />
        <Route path="/buscar" element={<BuscarResultados />} />
        <Route path="/perfil" element={<Perfil />} />

        <Route path="/admin/fila-revisao" element={<AdminFilaRevisao />} />
        <Route path="/admin/escolhas" element={<AdminEscolhas />} />
        <Route path="/admin/criar-post" element={<AdminCriarPost />} />
        <Route path="/admin/comentarios" element={<AdminComentarios />} />

        <Route path="*" element={<Home />} />
      </Routes>
    </Layout>
  )
}

export default App

import React from 'react'
import { useSearchParams } from 'react-router-dom'

type Post = { id: number; title: string; date: string }

const MOCK_POSTS: Post[] = [
  { id: 1, title: 'Erros de Design que Todos Devem Evitar', date: '2025-07-31' },
  { id: 2, title: 'As Maiores Empresas por Receita', date: '2025-07-31' },
  { id: 3, title: 'Design eficiente', date: '2025-07-21' },
  { id: 4, title: 'Post Techno 1', date: '2025-08-01' }
]

const BuscarResultados: React.FC = () => {
  const [searchParams] = useSearchParams()
  const q = (searchParams.get('q') || '').trim()

  const results = q
    ? MOCK_POSTS.filter((p) => p.title.toLowerCase().includes(q.toLowerCase()))
    : MOCK_POSTS

  return (
    <section>
      <h2>Resultados da busca</h2>
      {q ? <p>Mostrando resultados para "{q}"</p> : <p>Mostrando resultados recentes</p>}

      <div className="cards-grid">
        {results.length === 0 && <p>Nenhum resultado encontrado.</p>}
        {results.map((r) => (
          <article key={r.id} className="card-vertical">
            <div className="card-vertical__image" aria-hidden />
            <h3 className="card-vertical__title">{r.title}</h3>
            <p className="card-vertical__date">{r.date}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default BuscarResultados

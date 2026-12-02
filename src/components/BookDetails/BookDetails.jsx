import { useState } from 'react'
import { getYear } from '../../utils/getYear.js'
import './BookDetails.css'

function BookCover({ src, title }) {
  const [failed, setFailed] = useState(false)

  if (!src || failed) {
    return (
      <div className="cover-placeholder" role="img" aria-label="Capa indisponível">
        Capa indisponível
      </div>
    )
  }

  return (
    <img
      className="cover"
      src={src}
      alt={`Capa do livro ${title}`}
      onError={() => setFailed(true)}
    />
  )
}

function BookDetails({ book, onClearSelection }) {
  if (!book) {
    return (
      <div className="library-card">
        <header className="card-head">
          <span className="call-number">Ficha em branco</span>
        </header>
        <p className="card-empty-text">Selecione um livro para visualizar os detalhes.</p>
      </div>
    )
  }

  return (
    // key recria a ficha a cada livro (reinicia a animação e o estado da capa)
    <article className="library-card" key={book.number}>
      <header className="card-head">
        <span className="call-number">HP {book.number ?? '?'}</span>
        <span className="card-stamp">Publicado em {getYear(book.releaseDate)}</span>
      </header>

      <div className="card-body">
        <BookCover src={book.cover} title={book.title} />

        <div className="card-fields">
          <h2 className="card-title">{book.title || 'Título não informado'}</h2>
          <dl>
            <div>
              <dt>Ano de publicação</dt>
              <dd>{getYear(book.releaseDate)}</dd>
            </div>
            <div>
              <dt>Número de páginas</dt>
              <dd>{book.pages ?? 'não informado'}</dd>
            </div>
          </dl>
        </div>
      </div>

      <p className="card-description">{book.description || 'Descrição não disponível.'}</p>

      <button type="button" className="clear-button" onClick={onClearSelection}>
        Limpar seleção
      </button>
    </article>
  )
}

export default BookDetails

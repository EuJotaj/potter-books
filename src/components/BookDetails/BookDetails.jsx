import { useState } from 'react'
import { getYear } from '../../utils/getYear.js'
import './BookDetails.css'

function BookCover({ src, title }) {
  const [failed, setFailed] = useState(false)

  if (!src || failed) {
    return (
      <div className="cover-placeholder" role="img" aria-label="Capa indisponível">
        <span>Capa indisponível</span>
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
    return <p className="hint">Selecione um livro para visualizar os detalhes.</p>
  }

  return (
    // key faz o card ser recriado a cada livro (reinicia a animação e o estado da capa)
    <article className="book-card" key={book.number}>
      <BookCover src={book.cover} title={book.title} />
      <div className="book-info">
        <h3>{book.title || 'Título não informado'}</h3>
        <p className="meta">
          <span>Ano de publicação: {getYear(book.releaseDate)}</span>
          <span>Número de páginas: {book.pages ?? 'não informado'}</span>
        </p>
        <p className="description">{book.description || 'Descrição não disponível.'}</p>
        <button type="button" className="clear-button" onClick={onClearSelection}>
          Limpar seleção
        </button>
      </div>
    </article>
  )
}

export default BookDetails

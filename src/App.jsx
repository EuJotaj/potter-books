import { useRef, useState } from 'react'
import BookList from './components/BookList/BookList.jsx'
import BookDetails from './components/BookDetails/BookDetails.jsx'
import './App.css'

const API_URL = 'https://potterapi-fedeperin.vercel.app/en/books'

function App() {
  const [books, setBooks] = useState([])
  const [selectedBook, setSelectedBook] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [searched, setSearched] = useState(false)
  const detailsRef = useRef(null)

  function selecionarLivro(book) {
    setSelectedBook(book)

    // Em telas estreitas a ficha fica abaixo da estante: rola até ela
    if (window.matchMedia('(max-width: 900px)').matches) {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      detailsRef.current?.scrollIntoView({
        behavior: reduceMotion ? 'auto' : 'smooth',
        block: 'start',
      })
    }
  }

  async function buscarLivros() {
    setLoading(true)
    setError('')
    setSearched(true)
    setSelectedBook(null)

    try {
      const response = await fetch(API_URL)

      if (!response.ok) {
        throw new Error(
          `A API respondeu com erro (HTTP ${response.status}). Tente novamente em instantes.`,
        )
      }

      const data = await response.json()

      if (!Array.isArray(data)) {
        throw new Error('A API retornou os dados em um formato inesperado.')
      }

      setBooks(data)
    } catch (err) {
      // fetch lança TypeError quando não há conexão com o servidor
      if (err instanceof TypeError) {
        setError('Não foi possível conectar à API. Verifique sua conexão com a internet e tente novamente.')
      } else {
        setError(err.message || 'Ocorreu um erro inesperado.')
      }
      setBooks([])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <div>
          <h1>Catálogo de Livros — Harry Potter</h1>
          <p className="subtitle">Acervo da biblioteca de Hogwarts, consultado na PotterAPI.</p>
        </div>
        <button
          type="button"
          className="search-button"
          onClick={buscarLivros}
          disabled={loading}
        >
          {loading ? 'Buscando...' : 'Buscar Livros'}
        </button>
      </header>

      <div className="feedback" aria-live="polite">
        {loading && <p className="loading">Carregando livros...</p>}
        {error && <p className="error">{error}</p>}
      </div>

      <main className="content">
        <section className="shelf-area" aria-label="Lista de livros">
          {!searched && (
            <p className="shelf-hint">
              A estante está vazia. Clique em Buscar Livros para trazer os volumes.
            </p>
          )}
          {searched && !loading && !error && books.length === 0 && (
            <p className="shelf-hint">A API não devolveu nenhum livro. Tente buscar novamente.</p>
          )}
          {books.length > 0 && (
            <BookList
              books={books}
              selectedBook={selectedBook}
              onSelectBook={selecionarLivro}
            />
          )}
        </section>

        <section className="details-area" aria-label="Detalhes do livro" ref={detailsRef}>
          <BookDetails
            book={selectedBook}
            onClearSelection={() => setSelectedBook(null)}
          />
        </section>
      </main>
    </div>
  )
}

export default App

import { useState } from 'react'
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
        <h1>Catálogo de Livros — Harry Potter</h1>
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
        <section className="panel list-panel" aria-label="Lista de livros">
          <h2 className="panel-title">Livros</h2>
          {!searched && (
            <p className="hint">Clique em “Buscar Livros” para carregar o catálogo.</p>
          )}
          {searched && !loading && !error && books.length === 0 && (
            <p className="hint">Nenhum livro foi encontrado.</p>
          )}
          {books.length > 0 && (
            <BookList
              books={books}
              selectedBook={selectedBook}
              onSelectBook={setSelectedBook}
            />
          )}
        </section>

        <section className="panel details-panel" aria-label="Detalhes do livro">
          <h2 className="panel-title">Detalhes</h2>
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

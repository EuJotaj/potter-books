import { getYear } from '../../utils/getYear.js'
import './BookItem.css'

// Cores de encadernação, alternadas entre os volumes da coleção
const BINDINGS = ['#7b2323', '#24503d', '#2b3f73', '#6a2c5a', '#8c5a1b', '#3c3770', '#5a3520', '#2c5862']

// A lombada fica mais larga conforme o número de páginas, como num livro de verdade
function spineWidth(pages) {
  const n = Number(pages)
  if (!n) return 64
  return Math.round(Math.min(104, Math.max(52, 34 + n / 11)))
}

// Pequenas variações de altura deixam a prateleira com cara de estante real
const HEIGHT_OFFSETS = [0, 14, 6, 20, 8, 16, 2, 10]

function BookItem({ book, index, isSelected, onSelect }) {
  return (
    <button
      type="button"
      className={`spine${isSelected ? ' selected' : ''}`}
      style={{
        '--binding': BINDINGS[index % BINDINGS.length],
        '--spine-width': `${spineWidth(book.pages)}px`,
        '--spine-height': `${280 - HEIGHT_OFFSETS[index % HEIGHT_OFFSETS.length]}px`,
      }}
      aria-pressed={isSelected}
      onClick={() => onSelect(book)}
    >
      <strong className="spine-title">{book.title}</strong>
      <span className="spine-year">{getYear(book.releaseDate)}</span>
    </button>
  )
}

export default BookItem

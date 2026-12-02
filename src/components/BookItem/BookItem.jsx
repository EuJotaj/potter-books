import { getYear } from '../../utils/getYear.js'
import './BookItem.css'

function BookItem({ book, isSelected, onSelect }) {
  return (
    <button
      type="button"
      className={`book-item${isSelected ? ' selected' : ''}`}
      aria-pressed={isSelected}
      onClick={() => onSelect(book)}
    >
      <strong className="book-item-title">{book.title}</strong>
      <span className="book-item-year">{getYear(book.releaseDate)}</span>
    </button>
  )
}

export default BookItem

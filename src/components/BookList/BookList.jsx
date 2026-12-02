import BookItem from '../BookItem/BookItem.jsx'
import './BookList.css'

function BookList({ books, selectedBook, onSelectBook }) {
  return (
    <ul className="book-list">
      {books.map((book, index) => (
        <li key={book.number} style={{ '--index': index }}>
          <BookItem
            book={book}
            isSelected={selectedBook?.number === book.number}
            onSelect={onSelectBook}
          />
        </li>
      ))}
    </ul>
  )
}

export default BookList

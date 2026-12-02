import BookItem from '../BookItem/BookItem.jsx'
import './BookList.css'

function BookList({ books, selectedBook, onSelectBook }) {
  return (
    <ul className="shelf">
      {books.map((book, index) => (
        <li key={book.number} style={{ '--index': index }}>
          <BookItem
            book={book}
            index={index}
            isSelected={selectedBook?.number === book.number}
            onSelect={onSelectBook}
          />
        </li>
      ))}
    </ul>
  )
}

export default BookList

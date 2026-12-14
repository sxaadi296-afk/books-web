export default function BookCard({ book, onSelect }) {
  return (
    <button type="button" className="card" onClick={() => onSelect(book)}>
      <div className="cover">
        {book.cover ? (
          <img src={book.cover} alt={book.title} loading="lazy" />
        ) : (
          <div className="no-cover">{book.title}</div>
        )}
        {book.readUrl && <span className="badge">FREE</span>}
      </div>
      <div className="info">
        <h3>{book.title}</h3>
        <p>
          {book.author}
          {book.year ? ` · ${book.year}` : ''}
        </p>
      </div>
    </button>
  )
}
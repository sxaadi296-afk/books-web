import BookCard from './BookCard.jsx'

export default function SearchResults({ status, results, query, onSelect }) {
  if (status === 'error') {
    return (
      <section className="results">
        <p className="message">Kuch masla hua. Internet check karke dobara try karein.</p>
      </section>
    )
  }

  if (!results) {
    return (
      <section className="results">
        <h2>Dhoond raha hoon...</h2>
        <div className="grid">
          {Array.from({ length: 12 }, (_, i) => (
            <div key={i} className="card skeleton" />
          ))}
        </div>
      </section>
    )
  }

  const { free, other } = results

  if (free.length === 0 && other.length === 0) {
    return (
      <section className="results">
        <p className="message">"{query}" ke liye koi kitab nahi mili.</p>
      </section>
    )
  }

  return (
    <section className="results">
      {free.length > 0 && (
        <>
          <h2>📖 "{query}": free padhein ({free.length})</h2>
          <div className="grid">
            {free.map((b) => (
              <BookCard key={b.id} book={b} onSelect={onSelect} />
            ))}
          </div>
        </>
      )}

      {other.length > 0 && (
        <>
          <h2 className="section-gap">
            {free.length > 0 ? 'Aur kitabein' : `"${query}" ke nateeje`} (sirf info)
          </h2>
          <p className="section-note">
            Ye kitabein copyright mein hain, is liye yahan poori nahi khul sakti.
          </p>
          <div className="grid">
            {other.map((b) => (
              <BookCard key={b.id} book={b} onSelect={onSelect} />
            ))}
          </div>
        </>
      )}
    </section>
  )
}
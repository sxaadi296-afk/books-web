import { useEffect, useState } from 'react'
import { getFreeBooks, bigCover } from '../api.js'

export default function Hero({ onSelect }) {
  const [book, setBook] = useState(null)

  useEffect(() => {
    getFreeBooks('subject:fiction')
      .then((list) => {
        const withCover = list.filter((b) => b.cover).slice(0, 12)
        if (withCover.length) {
          setBook(withCover[Math.floor(Math.random() * withCover.length)])
        }
      })
      .catch(() => {})
  }, [])

  if (!book) {
    return (
      <header className="hero">
        <div className="hero-text">
          <p className="tag">Free novels portal</p>
          <h1>Kahaniyon ki duniya</h1>
          <p className="desc">Kisi bhi novel ka naam likhein aur seedha padhein.</p>
        </div>
      </header>
    )
  }

  return (
    <header className="hero">
      <div className="hero-bg" style={{ backgroundImage: `url(${book.cover})` }} />
      <div className="hero-text">
        <p className="tag">Aaj ka intikhab</p>
        <h1>{book.title}</h1>
        <p className="desc">
          {book.author}
          {book.year ? ` · ${book.year}` : ''}
        </p>
        <button type="button" className="btn" onClick={() => onSelect(book)}>
          📖 Abhi padhein
        </button>
      </div>
      <img className="hero-cover" src={bigCover(book.cover)} alt={book.title} />
    </header>
  )
}
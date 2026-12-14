import { useEffect, useRef, useState } from 'react'
import { getFreeBooks } from '../api.js'
import BookCard from './BookCard.jsx'

export default function BookRow({ title, query, onSelect }) {
  const [books, setBooks] = useState(null)
  const [error, setError] = useState(false)
  const track = useRef()

  useEffect(() => {
    getFreeBooks(query)
      .then((list) => setBooks(list.filter((b) => b.cover)))
      .catch(() => setError(true))
  }, [query])

  const scroll = (direction) => {
    const el = track.current
    el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: 'smooth' })
  }

  if (books && books.length === 0) return null

  if (error) {
    return (
      <section className="row">
        <h2>{title}</h2>
        <p className="note">Is row ki kitabein load nahi hui. Page refresh karein.</p>
      </section>
    )
  }

  return (
    <section className="row">
      <h2>{title}</h2>
      <div className="row-wrap">
        <button className="arrow left" onClick={() => scroll(-1)}>
          ‹
        </button>
        <div className="track" ref={track}>
          {books
            ? books.map((b) => (
                <BookCard key={b.id} book={b} onSelect={onSelect} />
              ))
            : Array.from({ length: 8 }, (_, i) => (
                <div key={i} className="card skeleton" />
              ))}
        </div>
        <button className="arrow right" onClick={() => scroll(1)}>
          ›
        </button>
      </div>
    </section>
  )
}
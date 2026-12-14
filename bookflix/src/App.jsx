import { useEffect, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import BookRow from './components/BookRow.jsx'
import SearchResults from './components/SearchResults.jsx'
import BookModal from './components/BookModal.jsx'
import Reader from './components/Reader.jsx'
import { searchAll } from './api.js'

// ye saari rows free kitabon ki hain (Internet Archive)
const ROWS = [
  { title: '🔥 Sab se mashhoor', query: 'subject:fiction' },
  { title: '💕 Romance', query: 'subject:romance' },
  { title: '🔍 Mystery aur Crime', query: 'subject:detective' },
  { title: '👻 Horror', query: 'subject:horror' },
  { title: '🚀 Sci-Fi', query: 'subject:"science fiction"' },
  { title: '🐉 Fantasy', query: 'subject:fantasy' },
  { title: '🗺️ Adventure', query: 'subject:adventure' },
  { title: '🏰 Historical', query: 'subject:"historical fiction"' },
  { title: '🧒 Bachon ki kahaniyan', query: 'subject:"children\'s stories"' },
]

export default function App() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState(null) // { free: [], other: [] }
  const [status, setStatus] = useState('idle') // idle, loading, done, error
  const [selected, setSelected] = useState(null) // info popup wali kitab
  const [reading, setReading] = useState(null) // reader mein khuli kitab

  const searching = query.trim().length >= 2

  // free kitab ho to seedha reader, warna info popup
  const pick = (book) => (book.readUrl ? setReading(book) : setSelected(book))

  // likhna band karne ke aadha second baad search hoti hai
  useEffect(() => {
    const q = query.trim()
    if (q.length < 2) {
      setResults(null)
      setStatus('idle')
      return
    }

    setResults(null)
    setStatus('loading')
    const controller = new AbortController()

    const timer = setTimeout(() => {
      searchAll(q, controller.signal)
        .then((found) => {
          setResults(found)
          setStatus('done')
        })
        .catch((err) => {
          if (err.name !== 'AbortError') setStatus('error')
        })
    }, 500)

    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [query])

  return (
    <>
      <Navbar query={query} setQuery={setQuery} />

      {searching ? (
        <SearchResults
          status={status}
          results={results}
          query={query.trim()}
          onSelect={pick}
        />
      ) : (
        <>
          <Hero onSelect={pick} />
          {ROWS.map((row) => (
            <BookRow
              key={row.title}
              title={row.title}
              query={row.query}
              onSelect={pick}
            />
          ))}
        </>
      )}

      <footer className="footer">
        BookFlix · Free kitabein: Internet Archive · Info: Open Library
      </footer>

      {selected && (
        <BookModal book={selected} onClose={() => setSelected(null)} />
      )}

      {reading && <Reader book={reading} onClose={() => setReading(null)} />}
    </>
  )
}
import { useEffect, useState } from 'react'
import { bigCover, getDetails } from '../api.js'

export default function BookModal({ book, onClose }) {
  const [details, setDetails] = useState(null)

  // kitab ki description aur subjects
  useEffect(() => {
    setDetails(null)
    const controller = new AbortController()
    const { signal } = controller

    getDetails(book.id, signal)
      .then(setDetails)
      .catch(() => {
        if (!signal.aborted) setDetails({ description: '', subjects: [] })
      })

    return () => controller.abort()
  }, [book])

  // Esc dabane se band ho, aur peeche ka page scroll na ho
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="close" onClick={onClose}>
          ✕
        </button>

        <div className="modal-cover">
          {book.cover ? (
            <img src={bigCover(book.cover)} alt={book.title} />
          ) : (
            <div className="no-cover">{book.title}</div>
          )}
        </div>

        <div className="modal-body">
          <h2>{book.title}</h2>
          <p className="meta">
            {book.author}
            {book.year ? ` · ${book.year}` : ''}
          </p>

          {details?.subjects.length > 0 && (
            <div className="chips">
              {details.subjects.map((s) => (
                <span key={s} className="chip">
                  {s}
                </span>
              ))}
            </div>
          )}

          <p className="about-book">
            {details === null
              ? 'Details load ho rahi hain...'
              : details.description || 'Is kitab ki description maujood nahi.'}
          </p>

          <div className="actions">
            <span className="note">
              Ye novel copyright mein hai, is liye yahan poora nahi khul sakta.
            </span>
            <a className="btn ghost" href={book.link} target="_blank" rel="noreferrer">
              Open Library par dekhein
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
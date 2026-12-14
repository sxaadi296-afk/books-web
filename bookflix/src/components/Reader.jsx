import { useEffect } from 'react'

export default function Reader({ book, onClose }) {
  // Esc se band ho, aur peeche ka page scroll na ho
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
    <div className="reader">
      <div className="reader-bar">
        <button type="button" className="btn ghost small" onClick={onClose}>
          ← Wapas
        </button>
        <span className="reader-title">{book.title}</span>
        <a
          className="btn ghost small"
          href={book.archiveUrl}
          target="_blank"
          rel="noreferrer"
        >
          Naye tab mein ↗
        </a>
      </div>

      <div className="reader-body">
        <p className="reader-wait">
          Kitab load ho rahi hai...
          <br />
          Agar kuch nazar na aaye to upar "Naye tab mein" dabayein.
        </p>
        <iframe
          className="reader-frame"
          src={book.readUrl}
          title={book.title}
          allowFullScreen
        />
      </div>
    </div>
  )
}
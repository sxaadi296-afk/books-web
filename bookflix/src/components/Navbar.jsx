export default function Navbar({ query, setQuery }) {
  return (
    <nav className="navbar">
      <div className="logo" onClick={() => setQuery('')}>
        BOOK<span>FLIX</span>
      </div>
      <input
        className="search"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Novel ya writer ka naam likhein..."
      />
    </nav>
  )
}
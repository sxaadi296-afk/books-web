const OPEN_LIBRARY = 'https://openlibrary.org'
const FIELDS = 'key,title,author_name,cover_i,first_publish_year,ia,ebook_access'

// naam ko saaf karein taake do kitabon ke naam match ho sakein
const clean = (text) => text.toLowerCase().replace(/[^a-z0-9]/g, '')

// search mein se wo nishaan hatayein jo Open Library ko ulajha dete hain
const safe = (text) => text.replace(/[^\p{L}\p{N}\s'-]/gu, ' ').trim()

// Open Library ke cover ko bara karein
export const bigCover = (url) => (url ? url.replace('-M.jpg', '-L.jpg') : null)

function fromOpenLibrary(d) {
  const ia = d.ia?.[0]
  const free = d.ebook_access === 'public' && ia // sab ke liye free (public domain)

  return {
    id: d.key,
    title: d.title,
    author: d.author_name?.[0] || 'Unknown author',
    year: d.first_publish_year,
    cover: d.cover_i
      ? `https://covers.openlibrary.org/b/id/${d.cover_i}-M.jpg`
      : null,
    link: OPEN_LIBRARY + d.key,
    readUrl: free ? `https://archive.org/embed/${ia}` : null,
    archiveUrl: free ? `https://archive.org/details/${ia}` : null,
  }
}

async function fetchBooks(q, signal, limit = 30) {
  const params = new URLSearchParams({ q, limit, fields: FIELDS })
  const res = await fetch(`${OPEN_LIBRARY}/search.json?${params}`, { signal })
  if (!res.ok) throw new Error('Open Library ne jawab nahi diya')
  const data = await res.json()
  return data.docs.map(fromOpenLibrary)
}

// sirf wo kitabein jo seedha padh sakte hain
// query misaal: 'subject:romance' ya 'dracula'
export async function getFreeBooks(query, signal) {
  const list = await fetchBooks(`${query} ebook_access:public`, signal)
  return list.filter((b) => b.readUrl)
}

// har qism ki kitabein (padhne wali aur sirf info wali)
export async function searchAll(text, signal) {
  const q = safe(text)
  const [free, all] = await Promise.all([
    getFreeBooks(q, signal),
    fetchBooks(q, signal, 40),
  ])
  free.sort((a, b) => Boolean(b.cover) - Boolean(a.cover))

  const other = withoutDuplicates(
    all.filter((b) => !b.readUrl),
    free
  ).sort((a, b) => Boolean(b.cover) - Boolean(a.cover))

  return { free, other }
}

// jo kitab free list mein pehle se hai, usay dobara na dikhayein
function withoutDuplicates(others, freeBooks) {
  const freeTitles = freeBooks.map((b) => clean(b.title)).filter((t) => t.length >= 4)
  return others.filter((b) => {
    const title = clean(b.title)
    if (title.length < 4) return true
    return !freeTitles.some((t) => t.includes(title) || title.includes(t))
  })
}

// kitab ki description aur subjects
export async function getDetails(workKey, signal) {
  const res = await fetch(`${OPEN_LIBRARY}${workKey}.json`, { signal })
  if (!res.ok) throw new Error('Details nahi mili')
  const data = await res.json()

  const raw =
    typeof data.description === 'string'
      ? data.description
      : data.description?.value || ''

  const description = raw
    .split('----------')[0] // neeche ka faltu hissa hata dein
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') // markdown links saaf karein
    .trim()

  return { description, subjects: (data.subjects || []).slice(0, 8) }
}
import { useEffect, useState } from "react"

const VIEWS = ["numbered", "load-more", "infinite"]

// Reads ?view=numbered&page=3 from the address bar
function readUrl() {
  const params = new URLSearchParams(window.location.search)
  const viewParam = params.get("view")
  const view = VIEWS.includes(viewParam) ? viewParam : "numbered"
  const page = Math.max(1, Math.floor(Number(params.get("page"))) || 1)
  return { view, page }
}

export function useUrlState() {
  const [state, setState] = useState(readUrl)

  // Back / Forward buttons: read the URL again
  useEffect(() => {
    const onPopState = () => setState(readUrl())
    window.addEventListener("popstate", onPopState)
    return () => window.removeEventListener("popstate", onPopState)
  }, [])

  function update(next) {
    const url = new URL(window.location.href)
    url.searchParams.set("view", next.view)

    if (next.view === "numbered" && next.page > 1) {
      url.searchParams.set("page", next.page)
    } else {
      url.searchParams.delete("page")
    }

    // pushState adds a history entry, so the Back button returns to the previous page
    window.history.pushState(null, "", url)
    setState(next)
  }

  return {
    view: state.view,
    page: state.page,
    setView: (view) => update({ view, page: 1 }), // a new tab always starts at page 1
    setPage: (page) => update({ view: state.view, page }),
  }
}
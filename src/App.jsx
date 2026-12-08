import { Tabs } from "./components/tabs"
import { useUrlState } from "./hooks/useUrlState"
import { InfiniteScrollView } from "./views/infiniteScrollView"
import { LoadMoreView } from "./views/loadMoreView"
import { NumberedView } from "./views/numberedView"

const TABS = [
  { id: "numbered", label: "Numbered pages" },
  { id: "load-more", label: "Load more" },
  { id: "infinite", label: "Infinite scroll" },
]

export default function App() {
  const { view, page, setView, setPage } = useUrlState()

  return (
    <div className="container">
      <header className="app-header">
        <h1>Week 9 Shop</h1>
        <p className="muted">Three ways to browse the DummyJSON products</p>
      </header>

      <Tabs tabs={TABS} current={view} onChange={setView} />

      <main>
        {view === "numbered" && <NumberedView page={page} onPageChange={setPage} />}
        {view === "load-more" && <LoadMoreView />}
        {view === "infinite" && <InfiniteScrollView />}
      </main>

      <footer className="app-footer">
        <p className="muted">Week 9 · Day 4 classwork · Pagination and infinite scroll</p>
      </footer>
    </div>
  )
}
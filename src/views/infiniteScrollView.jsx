import { useEffect } from "react"
import { Button } from "../components/button"
import { ErrorState } from "../components/errorState"
import { ProductGrid } from "../components/productGrid"
import { ProductGridSkeleton } from "../components/productGridSkeleton"
import { Spinner } from "../components/spinner"
import { useProductsInfinite } from "../features/products/queries"
import { useInView } from "../hooks/useInView"

export function InfiniteScrollView() {
  const { data, status, error, refetch, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useProductsInfinite("infinite")

  // Start loading 400px BEFORE the user reaches the very bottom
  const [sentinelRef, inView] = useInView({ rootMargin: "400px" })
  const pageCount = data?.pages.length ?? 0

  useEffect(() => {
    // The checks stop it from firing again and again.
    // pageCount makes it check again after each new page, in case the
    // sentinel is still on screen (for example on a tall screen).
    if (pageCount > 0 && inView && hasNextPage && !isFetchingNextPage) {
      fetchNextPage()
    }
  }, [pageCount, inView, hasNextPage, isFetchingNextPage, fetchNextPage])

  if (status === "pending") return <ProductGridSkeleton />
  if (status === "error") return <ErrorState error={error} onRetry={refetch} />

  const products = data.pages.flatMap((p) => p.products)
  const total = data.pages[0].total
  const lastPage = data.pages[data.pages.length - 1]

  // Read out by screen readers each time a new page arrives
  const announcement =
    data.pages.length > 1
      ? `${lastPage.products.length} more products loaded. ${products.length} of ${total} shown.`
      : ""

  return (
    <section>
      <h2 className="view-heading">Infinite scroll</h2>
      <p className="muted">
        {products.length} of {total} products · keep scrolling to load more
      </p>

      <ProductGrid products={products} />

      <p className="visually-hidden" aria-live="polite">
        {announcement}
      </p>

      {/* Invisible sentinel: when it comes into view, the next page loads */}
      <div ref={sentinelRef} aria-hidden="true" className="sentinel" />

      <div className="list-end">
        {isFetchingNextPage && <Spinner label="Loading more products" />}

        {/* Fallback for keyboard users and if the observer does not fire */}
        {hasNextPage && !isFetchingNextPage && (
          <Button onClick={() => fetchNextPage()}>Load more</Button>
        )}

        {!hasNextPage && <p className="muted">That's everything! All {total} products loaded.</p>}
      </div>
    </section>
  )
}
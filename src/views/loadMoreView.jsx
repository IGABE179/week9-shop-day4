import { Button } from "../components/button"
import { ErrorState } from "../components/errorState"
import { ProductGrid } from "../components/productGrid"
import { ProductGridSkeleton } from "../components/productGridSkeleton"
import { useProductsInfinite } from "../features/products/queries"

export function LoadMoreView() {
  const { data, status, error, refetch, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useProductsInfinite("load-more")

  if (status === "pending") return <ProductGridSkeleton />
  if (status === "error") return <ErrorState error={error} onRetry={refetch} />

  const products = data.pages.flatMap((p) => p.products) // pages -> one flat list
  const total = data.pages[0].total

  return (
    <section>
      <h2 className="view-heading">Load more</h2>
      <p className="muted" aria-live="polite">
        Loaded {products.length} of {total} products
      </p>

      <ProductGrid products={products} />

      <div className="list-end">
        {hasNextPage ? (
          <Button onClick={() => fetchNextPage()} loading={isFetchingNextPage}>
            Load more
          </Button>
        ) : (
          <p className="muted">You've seen all {products.length} products.</p>
        )}
      </div>
    </section>
  )
}
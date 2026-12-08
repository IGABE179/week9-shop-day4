import { useEffect, useRef } from "react"
import { useQueryClient } from "@tanstack/react-query"
import { ErrorState } from "../components/errorState"
import { Pagination } from "../components/pagination"
import { ProductGrid } from "../components/productGrid"
import { ProductGridSkeleton } from "../components/productGridSkeleton"
import { PAGE_SIZE, productQueries, useProductsPage } from "../features/products/queries"

export function NumberedView({ page, onPageChange }) {
  const queryClient = useQueryClient()
  const headingRef = useRef(null)

  const { data, isPending, isError, error, isFetching, isPlaceholderData, refetch } =
    useProductsPage(page)

  const totalPages = data ? Math.ceil(data.total / PAGE_SIZE) : 0

  // Prefetch the next page in the background so "Next" feels instant
  useEffect(() => {
    if (page < totalPages) {
      queryClient.prefetchQuery(productQueries.page(page + 1))
    }
  }, [page, totalPages, queryClient])

  function goToPage(newPage) {
    onPageChange(newPage)
    // Scroll to the top of the list and move focus to the heading,
    // so keyboard and screen reader users know the content changed
    headingRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
    headingRef.current?.focus({ preventScroll: true })
  }

  const heading = (
    <h2 ref={headingRef} tabIndex={-1} className="view-heading">
      Numbered pages
    </h2>
  )

  if (isPending) {
    return (
      <section>
        {heading}
        <ProductGridSkeleton count={PAGE_SIZE} />
      </section>
    )
  }

  if (isError) {
    return (
      <section>
        {heading}
        <ErrorState error={error} onRetry={refetch} />
      </section>
    )
  }

  // Someone typed ?page=99 in the address bar
  if (page > totalPages) {
    return (
      <section>
        {heading}
        <p className="muted">Page {page} does not exist. There are {totalPages} pages.</p>
        <button className="btn" onClick={() => goToPage(1)}>
          Go to page 1
        </button>
      </section>
    )
  }

  // Based on the data on screen (while the next page loads, this is still the old page)
  const first = data.skip + 1
  const last = data.skip + data.products.length
  const shownPage = Math.floor(data.skip / PAGE_SIZE) + 1

  return (
    <section aria-busy={isFetching}>
      {heading}
      <p className="muted" aria-live="polite">
        Showing {first}–{last} of {data.total} products · Page {shownPage} of {totalPages}
      </p>

      <div className={isPlaceholderData ? "fade" : "fade-in"}>
        <ProductGrid products={data.products} />
      </div>

      <Pagination
        page={page}
        totalPages={totalPages}
        onPageChange={goToPage}
        disabled={isPlaceholderData}
      />
    </section>
  )
}
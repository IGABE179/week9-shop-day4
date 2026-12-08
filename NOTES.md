# NOTES: Three ways to browse 194 products

Week 9 · Day 4 classwork: pagination and infinite scroll with TanStack Query and the DummyJSON API.

## What I built

| Tab | How it works | Where |
| --- | --- | --- |
| Numbered pages | 12 products per page, `skip = (page - 1) * 12`, `placeholderData: keepPreviousData`, Pagination component with ellipses (1 … 4 5 6 … 17), "Showing 13–24 of 194", page in the URL (`?view=numbered&page=2`), Back button works, scrolls to the top and moves focus to the heading, prefetches the next page | `src/views/numberedView.jsx`, `src/components/pagination.jsx`, `src/hooks/useUrlState.js` |
| Load more | `useInfiniteQuery` + a "Load more" button, "Loaded 36 of 194 products" | `src/views/loadMoreView.jsx` |
| Infinite scroll | `useInView` sentinel with `rootMargin: "400px"`, a live region that announces "12 more products loaded", a fallback "Load more" button for keyboard users | `src/views/infiniteScrollView.jsx`, `src/hooks/useInView.js` |

All queries live in `src/features/products/queries.js`.

## What I saw in the Devtools

- **Numbered:** one cache entry per page: `["products", "list", { page: 1 }]`, `["products", "list", { page: 2 }]`… Going back to a page I already visited is instant. The next page appears in the Devtools before I click "Next" (prefetch).
- **Load more / infinite scroll:** only one cache entry each (`["products", "infinite", "load-more"]` and `["products", "infinite", "infinite"]`). Its data has a `pages` array that grows by one page each time.

## Compare (tested on a phone-sized screen with the browser's device toolbar)

| Pattern | One advantage | One problem |
| --- | --- | --- |
| Numbered pages | I always know where I am ("Page 3 of 17"), and refreshing or sharing the link keeps the same page | On a narrow screen I have to scroll down to the page buttons and tap them, and the 40px buttons take up a lot of space |
| Load more | I decide when to load more, and the footer is still reachable after each batch | The list gets long, and after a refresh I am back at the first 12 products |
| Infinite scroll | Browsing is smooth: new products appear before I reach the bottom, with no tapping | The footer is unreachable until all 194 products have loaded, and I cannot jump to a specific place in the list |

## Self-check answers

1. **Offset vs cursor:** offset says "skip 24, give me 12" and can jump to any page, but items can be duplicated or missed if data changes while browsing. Cursor says "give me 12 after this item"; it is stable and fast for feeds and chats, but cannot jump to page 7.
2. **skip and total pages:** `skip = (page - 1) * limit` and `totalPages = Math.ceil(total / limit)`.
3. **keepPreviousData:** without it, every new page starts as pending and the grid flashes to a skeleton. With it, the old page stays on screen (faded) until the new one arrives.
4. **Page in the URL:** so the Back button, refreshing and shared links keep the same page.
5. **useInfiniteQuery:** `pageParam` is what the query function receives (an offset here, a cursor in cursor APIs). `getNextPageParam` works out the next `pageParam` from the last page and returns `undefined` when there are no more pages. `data.pages` is the array of every loaded page.
6. **IntersectionObserver:** the browser tells me only when the sentinel enters the screen, instead of running my code on every scroll event, so it is much more efficient.
7. **When to use each:** numbered pages for search results or an admin table; "Load more" for a product grid on mobile; infinite scroll for a social media feed or an image gallery.
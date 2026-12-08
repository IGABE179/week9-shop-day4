import { infiniteQueryOptions, keepPreviousData, queryOptions, useInfiniteQuery, useQuery } from "@tanstack/react-query"
import { fetchProducts } from "../../api/products"

export const PAGE_SIZE = 12

export const productKeys = {
  all: ["products"],
  lists: () => [...productKeys.all, "list"],
  page: (page) => [...productKeys.lists(), { page }],
  infinite: (name) => [...productKeys.all, "infinite", name],
}

export const productQueries = {
  // One cache entry per page: ["products", "list", { page: 2 }]
  page: (page) =>
    queryOptions({
      queryKey: productKeys.page(page),
      queryFn: ({ signal }) =>
        fetchProducts({ limit: PAGE_SIZE, skip: (page - 1) * PAGE_SIZE, signal }),
    }),

  // All pages in ONE cache entry: ["products", "infinite", name]
  infinite: (name) =>
    infiniteQueryOptions({
      queryKey: productKeys.infinite(name),
      queryFn: ({ pageParam, signal }) =>
        fetchProducts({ limit: PAGE_SIZE, skip: pageParam, signal }),
      initialPageParam: 0,
      getNextPageParam: (lastPage) => {
        const next = lastPage.skip + lastPage.limit
        return next < lastPage.total ? next : undefined // undefined = no more pages
      },
    }),
}

// Numbered pagination: keep the old page on screen while the new one loads
export const useProductsPage = (page) =>
  useQuery({ ...productQueries.page(page), placeholderData: keepPreviousData })

// "Load more" and infinite scroll each get their own cache entry
export const useProductsInfinite = (name) => useInfiniteQuery(productQueries.infinite(name))
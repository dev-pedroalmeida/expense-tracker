import { useQuery } from "@tanstack/react-query"
import { getAllCategories } from "./category.api"

const categoryQueryKey = ["categories"]

export function useGetCategories() {
  const query = useQuery({
    queryKey: categoryQueryKey,
    queryFn: getAllCategories,
  })
  return query
}

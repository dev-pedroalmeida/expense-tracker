import { useQuery } from "@tanstack/react-query"
import { getAllTransactions } from "./transaction.api"


const transactionQueryKey = ["transactions"]

export function useGetTransactions({year, month}: {year: string, month: string}) {
  const query = useQuery({
    queryKey: [transactionQueryKey, year, month],
    queryFn: () => getAllTransactions({year, month})
  })
  return query
}
import { useQuery } from "@tanstack/react-query"
import { getAllTransactions } from "./transaction.api"


const transactionQueryKey = ["transactions"]

export function useGetTransactions() {
  const query = useQuery({
    queryKey: transactionQueryKey,
    queryFn: getAllTransactions
  })
  return query
}
import { api } from "@/lib/axios"
import type { Transaction } from "./transaction.schema"

async function getAllTransactions({
  year,
  month,
}: {
  year: string
  month: string
}): Promise<Transaction[]> {
  const { data } = await api.get(
    "/transactions/year=" + year + "&month=" + month
  )

  return data
}

export { getAllTransactions }

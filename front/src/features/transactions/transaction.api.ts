import { api } from "@/lib/axios"
import type { Transaction } from "./transaction.schema"

async function getAllTransactions(): Promise<Transaction[]> {
  const { data } = await api.get("/transactions")

  return data
}

export { getAllTransactions }

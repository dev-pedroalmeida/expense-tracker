import { api } from "@/lib/axios"
import type { Category } from "./category.type"

async function getAllCategories(): Promise<Category[]> {
  const { data } = await api.get("/categories")

  return data
}

export { getAllCategories }

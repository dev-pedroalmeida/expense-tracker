import * as z from 'zod'

export const transactionSchema = z.object({
  id: z.number(),
  type: z.enum(["expense", "income", "saving"]),
  amount: z.int(),
  description: z.string().max(255).optional(),
  date: z.iso.date().optional(),
  category_id: z.int().optional()
})

export type Transaction = z.infer<typeof transactionSchema>
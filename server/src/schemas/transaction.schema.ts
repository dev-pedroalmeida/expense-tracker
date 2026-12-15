import * as z from 'zod'

export const transactionSchema = z.object({
  type: z.enum(["expense", "income", "saving"]),
  amount: z.int(),
  description: z.string().max(255).optional(),
  date: z.iso.date().optional(),
  category_id: z.int().optional()
})

export const transactionDateSchema = z.object({
  year: z.coerce.number().int().min(2000).max(2100).default(() => new Date().getFullYear()),
  month: z.coerce.number().int().min(1).max(12).default(() => new Date().getMonth() + 1),
})

export type transactionDateBody = z.infer<typeof transactionDateSchema>
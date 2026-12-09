import * as z from "zod";

export const categorySchema = z.object({
  id: z.int(),
  name: z.string().min(3, { message: "Name must be at least 3 characters long" }).max(50),
  color: z.string().max(25).optional(),
})

export type Category = z.infer<typeof categorySchema>
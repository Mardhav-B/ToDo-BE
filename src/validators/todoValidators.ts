import { z } from "zod";

export const createTodoSchema = z.object({
  name: z.string().min(1, "Name is required"),
  dueDate: z
    .string()
    .refine((date) => !isNaN(Date.parse(date)), {
      message: "Invalid date format",
    }),
});

export const updateTodoSchema = z.object({
  name: z.string().min(1, "Name is required").optional(),
  dueDate: z
    .string()
    .refine((date) => !isNaN(Date.parse(date)), {
      message: "Invalid date format",
    })
    .optional(),
  completed: z.boolean().optional(),
});

export const idParamSchema = z.object({
  id: z
    .string()
    .refine((val) => !isNaN(Number(val)), { message: "ID must be a number" })
    .transform((val) => Number(val)),
});

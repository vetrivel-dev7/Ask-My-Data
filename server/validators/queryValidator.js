import { z } from 'zod'

export const querySchema = z.object({
    question: z
        .string()
        .trim()
        .min(3, 'Question must contain at least 3 characters')
        .max(500, 'Question cannot exceed 500 characters')
        .transform(question => question.replace(/\s+/g, ' ')),
})
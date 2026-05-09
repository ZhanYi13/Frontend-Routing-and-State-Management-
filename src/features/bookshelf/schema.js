import { z } from "zod";

export const bookshelfSchema = z.object({
    id: z.string().uuid(),
    title: z.string().min(1, "Title is required"),
    author: z.string().min(1, "Author is required"),
    genre: z.string().min(1, "Genre is required"),
    status: z.string().min(1, "Status is required"),
    completed: z.boolean().default(false),
});

export const createBookshelfSchema = z.object({
    title: z.string().min(1, "Title is required"),
    author: z.string().min(1, "Author is required"),
    genre: z.string().min(1, "Genre is required"),
    status: z.string().min(1, "Status is required"),
    completed: z.boolean().default(false),
});

export const updateBookshelfSchema = z.object({
    title: z.string().min(1).optional(),
    author: z.string().min(1).optional(),
    genre: z.string().min(1).optional(),
    status: z.string().min(1).optional(),
    completed: z.boolean().optional(),
});
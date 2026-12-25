import { z } from 'zod';
// 
const BookBaseObject = z.object({
  title: z
    .string({ error: 'ต้องระบุชื่อหนังสือ' })
    .trim()
    .min(1, 'title ห้ามว่าง')
    .max(200, 'title ต้องไม่เกิน 200 อักขระ'),
  author: z
    .string({ error: 'ต้องระบุชื่อผู้แต่ง' })
    .trim()
    .min(1, 'author ห้ามว่าง')
    .max(150, 'author ต้องไม่เกิน 150 อักขระ'),
  category: z
    .string({ error: 'ต้องระบุหมวดหมู่' })
    .trim()
    .min(1, 'category ห้ามว่าง')
    .max(100, 'category ต้องไม่เกิน 100 อักขระ'),
  price: z.coerce
    .number({ error: 'price ต้องเป็นตัวเลข' })
    .min(0, 'price ต้องไม่ติดลบ'),
  year: z.coerce
    .number({ error: 'year ต้องเป็นจำนวนเต็ม' })
    .int('year ต้องเป็นจำนวนเต็ม')
    .min(1000, 'year ไม่ถูกต้อง')
    .max(2100, 'year ไม่ถูกต้อง'),
});

export const CreateBookSchema = BookBaseObject;

export const UpdateBookSchema = BookBaseObject.partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
  });

export const QueryBooksSchema = z.object({
  title: z.string().trim().min(1).optional(),
  author: z.string().trim().min(1).optional(),
  category: z.string().trim().min(1).optional(),
  page: z.coerce
    .number()
    .int('page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป')
    .min(1, 'page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป')
    .default(1),
  limit: z.coerce
    .number()
    .int('limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง 50')
    .min(1, 'limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง 50')
    .max(50, 'limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง 50')
    .default(10),
});

export const SearchBooksSchema = z.object({
  q: z
    .string({ error: 'ต้องระบุคำค้น q ใน Query String' })
    .trim()
    .min(1, 'ต้องระบุคำค้น q ใน Query String'),
});

export type CreateBookDto = z.infer<typeof CreateBookSchema>;
export type UpdateBookDto = z.infer<typeof UpdateBookSchema>;
export type QueryBooksDto = z.infer<typeof QueryBooksSchema>;
export type SearchBooksDto = z.infer<typeof SearchBooksSchema>;
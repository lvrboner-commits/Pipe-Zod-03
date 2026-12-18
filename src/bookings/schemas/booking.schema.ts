import { z } from 'zod'; 
// กำหนด schema สำหรับรหัสห้อง
export const RoomCodeSchema = z.enum(['R301', 'R302', 'R401', 'R402']);

const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;// กำหนด regex เพื่อตรวจสอบ

function isRealCalendarDate(value: string): boolean {
  const [year, month, day] = value.split('-').map(Number);
  const parsed = new Date(Date.UTC(year, month - 1, day));
  return (
    parsed.getUTCFullYear() === year &&
    parsed.getUTCMonth() === month - 1 &&
    parsed.getUTCDate() === day
  );
}
// กำหนด schema สำหรับวันที่
const BookingDateSchema = z
  .string()
  .trim()
  .regex(DATE_REGEX, 'date ต้องเป็นข้อความรูปแบบ YYYY-MM-DD')
  .refine(isRealCalendarDate, {
    message: 'date ต้องเป็นวันที่ที่มีอยู่จริงตามปฏิทิน',
  });
// กำหนด schema สำหรับการสร้างและแก้ไขการจอง
const BookingBaseObject = z.object({
  room: RoomCodeSchema,
  bookedBy: z
    .string()
    .trim()
    .min(1, 'ต้องระบุชื่อผู้จอง')
    .max(80, 'ชื่อผู้จองต้องไม่เกิน 80 อักขระ'),
  date: BookingDateSchema,
  startHour: z
    .number()
    .int('startHour ต้องเป็นจำนวนเต็มตั้งแต่ 8 ถึง 18')
    .min(8, 'startHour ต้องเป็นจำนวนเต็มตั้งแต่ 8 ถึง 18')
    .max(18, 'startHour ต้องเป็นจำนวนเต็มตั้งแต่ 8 ถึง 18'),
  hours: z
    .number()
    .int('hours ต้องเป็นจำนวนเต็มตั้งแต่ 1 ถึง 4')
    .min(1, 'hours ต้องเป็นจำนวนเต็มตั้งแต่ 1 ถึง 4')
    .max(4, 'hours ต้องเป็นจำนวนเต็มตั้งแต่ 1 ถึง 4'),
});
// ตรวจสอบว่าเวลาสิ้นสุดการจองเกิน 20 นาฬิกาหรือไม่
const isEndHourExceeded = (startHour?: number, hours?: number) =>
  startHour !== undefined && hours !== undefined && startHour + hours > 20;
// กำหนด schema สำหรับการสร้างการจอง
export const CreateBookingSchema = BookingBaseObject.refine(
  (data) => !isEndHourExceeded(data.startHour, data.hours),
  {
    message: 'เวลาสิ้นสุดการจอง (startHour + hours) ต้องไม่เกิน 20 นาฬิกา',
    path: ['hours'],
  },
);
// กำหนด schema สำหรับการแก้ไขการจอง
export const UpdateBookingSchema = BookingBaseObject.partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
  })
  .refine((data) => !isEndHourExceeded(data.startHour, data.hours), {
    message: 'เวลาสิ้นสุดการจอง (startHour + hours) ต้องไม่เกิน 20 นาฬิกา',
    path: ['hours'],
  });
// กำหนด schema สำหรับการค้นหาการจอง
export const QueryBookingsSchema = z.object({
  room: RoomCodeSchema.optional(),
  date: BookingDateSchema.optional(),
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
// กำหนด schema สำหรับการค้นหาการจองด้วยคำค้น
export const SearchBookingsSchema = z.object({
  q: z
    .string({ error: 'ต้องระบุคำค้น q ใน Query String' })
    .trim()
    .min(1, 'ต้องระบุคำค้น q ใน Query String'),
});

export type CreateBookingDto = z.infer<typeof CreateBookingSchema>;
export type UpdateBookingDto = z.infer<typeof UpdateBookingSchema>;
export type QueryBookingsDto = z.infer<typeof QueryBookingsSchema>;
export type SearchBookingsDto = z.infer<typeof SearchBookingsSchema>;
export class UpdateBookDto {
  [x: string]: any;
  title?: string;
  author?: string;
  category?: string;
  price?: number;
  year?: number;
}
// ? = ไม่จำเป็นต้องมีค่าทุกครั้งที่มีการอัปเดตข้อมูลหนังสือ
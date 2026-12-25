export class CreateBookDto {
  isbn(error: unknown, isbn: any) {
    throw new Error('Method not implemented.');
  }
  title: string;
  author: string;
  category: string;
  price: number;
  year: number;
}

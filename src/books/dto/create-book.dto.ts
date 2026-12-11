export class CreateBookDto {
  title: string;
  author: string;
  category: string;
  price: number;
  year: number;
}
// ถ้ามี schemas จะไม่ได้ใช้แล้ว dto
import 'dotenv/config'; // โหลดตัวแปรสภาพแวดล้อมจากไฟล์ .env
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { PrismaClient } from '../src/generated/prisma/client.js';

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error('DATABASE_URL is not defined');
}

const prisma = new PrismaClient({
  adapter: new PrismaMariaDb(connectionString),
});

const books = [
  { title: 'Clean Code', author: 'Robert C. Martin', category: 'Software', price: '590.00', year: 2008 },
  { title: 'The Pragmatic Programmer', author: 'Andrew Hunt', category: 'Software', price: '650.00', year: 2019 },
  { title: 'Designing Data-Intensive Applications', author: 'Martin Kleppmann', category: 'Architecture', price: '890.00', year: 2017 },
];

async function main() {
  for (const book of books) {
    const exists = await prisma.book.findFirst({
      where: {
        title: book.title, author: book.author,
        room: ''
      },
    });
    if (!exists) {
      await prisma.book.create({ data: book });
    }
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (err) => {
    console.error(err);
    await prisma.$disconnect();
    process.exit(1);
  });

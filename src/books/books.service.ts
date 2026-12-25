import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class BooksService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(params?: {
    title?: string;
    author?: string;
    category?: string;
    page?: number;
    limit?: number;
  }) {
    const page = params?.page ?? 1;
    const limit = params?.limit ?? 10;
    const where: Prisma.BookWhereInput = {};

    if (params?.title) where.title = { contains: params.title };
    if (params?.author) where.author = { contains: params.author };
    if (params?.category) where.category = params.category;

    const [data, total] = await Promise.all([
      this.prisma.book.findMany({
        where,
        orderBy: { id: 'asc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.book.count({ where }),
    ]);

    return {
      data,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async search(q: string) {
    return this.prisma.book.findMany({
      where: {
        OR: [
          { title: { contains: q } },
          { author: { contains: q } },
          { category: { contains: q } },
        ],
      },
      orderBy: { id: 'asc' },
    });
  }

  async findOne(id: number) {
    const found = await this.prisma.book.findUnique({ where: { id } });
    if (!found) {
      throw new NotFoundException(`ไม่พบข้อมูลหนังสือรหัส ${id}`);
    }
    return found;
  }

  async create(input: Prisma.BookCreateInput) {
    try {
      return await this.prisma.book.create({ data: input });
    } catch (error) {
      this.handlePrismaError(error);
    }
  }

  async update(id: number, changes: Prisma.BookUpdateInput) {
    await this.findOne(id);
    try {
      return await this.prisma.book.update({
        where: { id },
        data: changes,
      });
    } catch (error) {
      this.handlePrismaError(error);
    }
  }

  async remove(id: number): Promise<void> {
    try {
      await this.prisma.book.delete({ where: { id } });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException(`ไม่พบข้อมูลหนังสือรหัส ${id}`);
      }
      throw error;
    }
  }

  private handlePrismaError(error: unknown): never {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === 'P2002') {
        throw new ConflictException('ข้อมูลซ้ำในระบบ');
      }
      if (error.code === 'P2025') {
        throw new NotFoundException('ไม่พบข้อมูลหนังสือที่ต้องการ');
      }
    }
    throw error;
  }
}
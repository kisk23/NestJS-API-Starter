import { Injectable } from '@nestjs/common';
import { CreateBookmarkDto } from './dto/create-bookmark.dto';
import { UpdateBookmarkDto } from './dto/update-bookmark.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class BookmarkService {
  constructor(private prisma: PrismaService) {}
  async create(userId: number, createBookmarkDto: CreateBookmarkDto) {
    console.log(' createBookmarkDto in service', createBookmarkDto);
    return this.prisma.bookmark.create({
      data: {
        ...createBookmarkDto,
        userId: userId,
      },
    });
  }

  findAll() {
    return this.prisma.bookmark.findMany();
  }

  findOne(id: number) {
    return this.prisma.bookmark.findUnique({
      where: {
        id: id,
      },
    });
  }

  update(id: number, updateBookmarkDto: UpdateBookmarkDto) {
    return this.prisma.bookmark.update({
      where: {
        id: id,
      },
      data: updateBookmarkDto,
    });
  }

  remove(id: number) {
    return this.prisma.bookmark.delete({
      where: {
        id: id,
      },
    });
  }
}

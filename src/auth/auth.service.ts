import { ForbiddenException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AuthDto } from './dto';
import argon2 from 'argon2';
import { Prisma } from '@prisma/client';
import { ConflictException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwt: JwtService,
  ) {}

  // async signup(dto: AuthDto) {
  //   // 1. Hash the password (WAIT for it)
  //   const hash = await argon2.hash(dto.password);

  //   // 2. Create the user (WAIT for it)
  //   const user = await this.prisma.user.create({
  //     data: {
  //       email: dto.email,
  //       password: hash,

  //     },
  //     // select: {
  //     //   id: true,
  //     //   email: true,
  //     //   createdAt: true,
  //     // }
  //   });
  // const {password, ...rest} = user;
  //   return rest;
  //   // 3.

  // //   return {...user, password: "******"};
  // }
  async signup(dto: AuthDto) {
    const hash = await argon2.hash(dto.password);

    try {
      const user = await this.prisma.user.create({
        data: {
          email: dto.email,
          password: hash,
        },
      });

      return this.signToken(user.id, user.email);
    } catch (err) {
      if (
        err instanceof Prisma.PrismaClientKnownRequestError &&
        err.code === 'P2002'
      ) {
        throw new ConflictException('Email already in use');
      }
      throw err;
    }
  }
  async signin(dto: AuthDto) {
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });
    if (!user) {
      throw new ForbiddenException('User not found');
    }
    const passwordMatches = await argon2.verify(user.password, dto.password);
    if (!passwordMatches) {
      throw new ForbiddenException('Invalid password');
    }

    return this.signToken(user.id, user.email);
  }

  async signToken(
    userId: number,
    email: string,
  ): Promise<{ access_token: string }> {
    const payload = {
      sub: userId,
      email,
    };

    const token = await this.jwt.signAsync(payload);

    return {
      access_token: token,
    };
  }
}

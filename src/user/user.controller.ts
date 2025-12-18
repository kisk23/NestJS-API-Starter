import { Body, Controller, Get, Patch, Req, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { GetUser } from '../auth/decorator';
import type { User } from '@prisma/client';
import { EditUserDto } from './dto';
import { UserService } from './user.service';

@UseGuards(AuthGuard('jwt'))
@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}
  @Get('profile')
  getProfile(@GetUser() user: User) {
    return { user };
  }

  @Patch('profile')
  async updateProfile(@GetUser('id') userId: number, @Body() dto: EditUserDto) {
    const updatedUser = await this.userService.editUserById(userId, dto);
    const { password, ...rest } = updatedUser;
    return {
      message: `User with ID ${userId} updated`,
      updatedData: { ...updatedUser },
    };
  }
}

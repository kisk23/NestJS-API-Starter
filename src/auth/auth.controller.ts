import {
  Body,
  Controller,
  Post,
  UseInterceptors,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { AnyFilesInterceptor } from '@nestjs/platform-express';
import { AuthService } from './auth.service';
import { AuthDto } from './dto';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('signup')
  @UseInterceptors(AnyFilesInterceptor())
  signup(@Body() dto: AuthDto) {
    //It’s “not only object” because Node is telling you extra info — that it’s an obj
    // ect with a null prototype. Functionally, you can still use dto.email and dto.password as usual.
    // console.log({ dto });
    // console.log({...dto})
    return this.authService.signup(dto);
  }
  @HttpCode(HttpStatus.OK)
  @Post('signin')
  @UseInterceptors(AnyFilesInterceptor())
  signin(@Body() dto: AuthDto) {
    return this.authService.signin(dto);
  }
}

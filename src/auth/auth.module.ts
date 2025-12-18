import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtStrategy } from './strategy';

@Module({
  imports: [
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        const secret = config.get('JWT_SECRET'); // eslint-disable-line @typescript-eslint/no-unsafe-assignment
        if (!secret) {
          throw new Error('JWT_SECRET is not defined');
        }
        return {
          // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
          secret,
          signOptions: { expiresIn: config.get('JWT_EXPIRES_IN') ?? '15m' },
        };
      },
    }),
  ],

  controllers: [AuthController],
  providers: [AuthService, JwtStrategy],
})
export class AuthModule {}

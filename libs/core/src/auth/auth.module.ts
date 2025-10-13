import { Module } from '@nestjs/common';
import { AuthController } from '../../../../apps/users/src/auth/auth.controller';
import { AuthService } from './auth.service';
import { AuthGuard } from './auth.guard';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Token } from '@app/core/users/entity/token';
import { User } from '@app/core/users/entity/user';
import { TokenModule } from '@app/core/token/token.module';
import { TokenService } from '@app/core/token/token.service';
import { UsersService } from '../users/users.service';
import { UsersModule } from '../users/users.module';

@Module({
  imports: [
    JwtModule,
    TypeOrmModule.forFeature([User, Token]),
    TokenModule,
    UsersModule,
  ],
  controllers: [AuthController],
  providers: [AuthService, AuthGuard, TokenService, UsersService],
  exports: [AuthModule],
})
export class AuthModule {}

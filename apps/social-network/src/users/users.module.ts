import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entity/user';
import { UsersController } from './users.controller';
import { TokenModule } from '../token/token.module';
import { Token } from './entity/token';
import { TokenService } from '../token/token.service';

@Module({
  imports: [TypeOrmModule.forFeature([User, Token]), TokenModule],
  controllers: [UsersController],
  providers: [UsersService, TokenService],
  exports: [TypeOrmModule, UsersModule],
})
export class UsersModule {}

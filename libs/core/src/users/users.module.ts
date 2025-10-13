import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '@app/core/users/entity/user';
import { UsersController } from '../../../../apps/users/src/users/users.controller';
import { TokenModule } from '@app/core/token/token.module';
import { Token } from '@app/core/users/entity/token';
import { TokenService } from '@app/core/token/token.service';

@Module({
  imports: [TypeOrmModule.forFeature([User, Token]), TokenModule],
  controllers: [UsersController],
  providers: [UsersService, TokenService],
  exports: [TypeOrmModule, UsersModule],
})
export class UsersModule {}

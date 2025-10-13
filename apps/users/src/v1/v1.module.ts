import { Module } from '@nestjs/common';
import { UsersController } from '../users/users.controller';
import { TokenController } from '../token/token.controller';
import { AuthController } from '../auth/auth.controller';

@Module({
  imports: [UsersController, TokenController, AuthController],
  exports: [V1Module],
})
export class V1Module {}

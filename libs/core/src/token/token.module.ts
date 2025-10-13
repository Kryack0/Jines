import { Module } from '@nestjs/common';
import { TokenService } from './token.service';
import { TokenController } from '../../../../apps/users/src/token/token.controller';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [JwtModule.register({})],
  providers: [TokenService],
  controllers: [TokenController],
  exports: [JwtModule],
})
export class TokenModule {}

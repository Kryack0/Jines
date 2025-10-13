import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { dataSourceOptions } from '@app/database/data';
import { UsersModule } from '@app/core/users/users.module';
import { AuthModule } from '@app/core/auth/auth.module';
import { TokenModule } from '@app/core/token/token.module';
import { RouterModule } from '@nestjs/core';
import { V1Module } from './v1/v1.module';

@Module({
  imports: [
    TypeOrmModule.forRoot(dataSourceOptions),
    UsersModule,
    AuthModule,
    TokenModule,
    RouterModule.register([{ path: '/api/v1.0', module: V1Module }]),
  ],
  controllers: [AppController],
  providers: [],
  exports: [AppModule],
})
export class AppModule {}

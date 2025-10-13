import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { UsersService } from '@app/core/users/users.service';
import { CreateUsersDto } from '@app/core/users/dto/createUsersDto';
import { UpdateUsersDto } from '@app/core/users/dto/updateUsersDto';
import { AuthGuard } from '@app/core/auth/auth.guard';

@Controller('/users')
export class UsersController {
  constructor(private readonly userService: UsersService) {}

  @Post('/create-user')
  async createUser(@Body() dto: CreateUsersDto, @Req() req: Request) {
    const userAgent = req.headers['user-agent'];
    return await this.userService.createUsers(dto, userAgent);
  }

  @UseGuards(AuthGuard)
  @Patch('/update-user')
  async updateUsers(@Body() dto: UpdateUsersDto, @Req() req: Request) {
    const authHeader = req.headers['authorization'];
    const token = authHeader?.replace('Bearer ', '');
    return await this.userService.updateUsers(dto, token);
  }

  @UseGuards(AuthGuard)
  @Get('/search-one-user/:userId')
  async searchOneUser(@Param('userId', ParseIntPipe) userId: number) {
    return await this.userService.searchOneUser(userId);
  }

  @Delete('/delete-user/:userId')
  async deleteUser(@Param('userId', ParseIntPipe) userId: number) {
    return await this.userService.deleteUser(userId);
  }
}

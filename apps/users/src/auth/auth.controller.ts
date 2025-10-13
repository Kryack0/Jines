import { Body, Controller, Post, Req } from '@nestjs/common';
import { AuthService } from '@app/core/auth/auth.service';
import { LoginDto } from '@app/core/auth/dto/loginDto';
import { RegistrationDto } from '@app/core/auth/dto/registrationDto';

@Controller('/auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('/login')
  async login(@Body() dto: LoginDto, @Req() req: Request) {
    const userAgent = req.headers['user-agent'];
    return await this.authService.login(dto, userAgent);
  }

  @Post('/registration')
  async registrationUser(@Body() dto: RegistrationDto, @Req() req: Request) {
    const userAgent = req.headers['user-agent'];
    return await this.authService.registrationUser(dto, userAgent);
  }
}

import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as process from 'node:process';

@Injectable()
export class TokenService {
  constructor(private readonly jwtService: JwtService) {}

  async generateToken(userId: number, email: string) {
    const payload = { sub: userId, email: email };

    const accessToken = await this.jwtService.signAsync(payload, {
      secret: process.env.SECRET_ACCESS_JWT,
      expiresIn: process.env.ACCESS_TOKEN,
    });

    const refreshToken = await this.jwtService.signAsync(payload, {
      secret: process.env.SECRET_REFRESH_JWT,
      expiresIn: process.env.REFRESH_TOKEN,
    });

    const now = new Date();
    const expireAt = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);

    return { accessToken, refreshToken, expireAt };
  }
}

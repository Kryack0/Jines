import { Injectable } from '@nestjs/common';
import { LoginDto } from './dto/loginDto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../users/entity/user';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { TokenService } from '../token/token.service';
import { Token } from '../users/entity/token';
import { RegistrationDto } from './dto/registrationDto';
import { UsersService } from '../users/users.service';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User) private readonly userRepository: Repository<User>,
    private readonly tokenService: TokenService,
    @InjectRepository(Token)
    private readonly tokenRepository: Repository<Token>,
    private readonly userService: UsersService,
  ) {}

  async login(dto: LoginDto, userAgent: string) {
    const user = await this.userRepository.findOneOrFail({
      where: { email: dto.email },
    });
    const math = await bcrypt.compare(dto.password, user.password);
    if (math) {
      const token = await this.tokenService.generateToken(user.id, user.email);
      const saveToken = this.tokenRepository.create({
        tokens: token.refreshToken,
        userAgent: userAgent,
        expireAt: token.expireAt,
        user,
      });
      if (!math) {
        return 'Неправельний пароль...';
      }
      const accessToken = token.accessToken;
      await this.tokenRepository.save(saveToken);
      return { accessToken, saveToken };
    }
  }

  async registrationUser(dto: RegistrationDto, userAgent: string) {
    const user = await this.userRepository.findOne({
      where: { email: dto.email },
    });
    if (user !== null) {
      return 'Користувач із таким емейл уже існує';
    }
    await this.userService.createUsers(dto, userAgent);
  }
}

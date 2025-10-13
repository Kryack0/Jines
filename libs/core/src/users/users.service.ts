import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '@app/core/users/entity/user';
import { Repository } from 'typeorm';
import { CreateUsersDto } from '@app/core/users/dto/createUsersDto';
import * as bcrypt from 'bcrypt';
import { UpdateUsersDto } from '@app/core/users/dto/updateUsersDto';
import { Token } from '@app/core/users/entity/token';
import { TokenService } from '@app/core/token/token.service';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(Token)
    private readonly tokenRepository: Repository<Token>,
    private readonly tokenService: TokenService,
    private readonly jwtService: JwtService,
  ) {}

  async createUsers(dto: CreateUsersDto, userAgent: string) {
    const salt = 10;
    const password = dto.password;
    const hashPassword = await bcrypt.hash(password, salt);
    const user = this.userRepository.create({
      email: dto.email,
      login: dto.login,
      password: hashPassword,
    });

    await this.userRepository.save(user);
    const token = await this.tokenService.generateToken(user.id, dto.email);
    const refresh = this.tokenRepository.create({
      tokens: token.refreshToken,
      userAgent: userAgent,
      expireAt: token.expireAt,
      user,
    });
    user.tokens = [refresh];
    await this.tokenRepository.save(refresh);
    return { email: user.email, login: user.login, id: user.id, token };
  }

  async updateUsers(dto: UpdateUsersDto, token) {
    const decode = this.jwtService.decode(token);
    const user = await this.userRepository.findOne({
      where: { id: decode.sub },
    });
    if (dto.login) {
      if (dto.login === user.login) {
        return `Новий логін: ${dto.login}, такий же як і старий: ${user.login}`;
      }
      user.login = dto.login;
    }

    if (dto.newPassword) {
      const hash = user.password;
      const match = await bcrypt.compare(dto.password, hash);
      if (match) {
        const salt = 10;
        const hashPassword = await bcrypt.hash(dto.newPassword, salt);
        user.password = hashPassword;
      }
      if (!match) {
        return `Не вірно ведено пароль: ${dto.password}`;
      }
    }
    await this.userRepository.save(user);
    return 'Ваші дані оновлено';
  }

  async searchOneUser(userId: number) {
    const user = await this.userRepository.findOne({ where: { id: userId } });
    if (user === null) {
      return `Користувача із таким Id: ${userId} не знайдено`;
    }
    return { login: user.login, createdAt: user.createdAt };
  }

  async deleteUser(userId: number) {
    const user = await this.userRepository.findOne({ where: { id: userId } });
    if (user === null) {
      return `Користувача із таким айді: ${userId} не знайдено`;
    }
    await this.userRepository.delete({ id: userId });
    return 'Користувача успішно видалено';
  }
}

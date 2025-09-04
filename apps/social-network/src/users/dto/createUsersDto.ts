import { IsEmail, IsString } from 'class-validator';

export class CreateUsersDto {
  @IsEmail()
  email: string;

  @IsString()
  login: string;

  @IsString()
  password: string;
}

import { IsOptional, IsString } from 'class-validator';

export class UpdateUsersDto {
  @IsOptional()
  @IsString()
  login: string;

  @IsOptional()
  @IsString()
  password: string;

  @IsOptional()
  @IsString()
  newPassword: string;
}

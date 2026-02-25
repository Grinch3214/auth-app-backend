import {
  IsString,
  IsNotEmpty,
  IsEmail,
  MaxLength,
  MinLength,
} from 'class-validator';

export class RegisterRequest {
  @IsString({ message: 'Name must be string' })
  @IsNotEmpty({ message: 'Name required!' })
  @MaxLength(45)
  name: string = '';

  @IsEmail()
  email: string = '';

  @IsNotEmpty()
  @MinLength(5)
  password: string = '';
}

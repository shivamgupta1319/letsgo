import { IsString, IsNotEmpty, IsOptional, IsEmail, MinLength } from 'class-validator';

export class SignUpDto {
    @IsString()
    @IsNotEmpty()
    phone: string;

    @IsString()
    @MinLength(4)
    pin: string;

    @IsString()
    @IsOptional()
    name?: string;
}

export class LoginDto {
    @IsString()
    @IsNotEmpty()
    phone: string;

    @IsString()
    @MinLength(4)
    pin: string;
}

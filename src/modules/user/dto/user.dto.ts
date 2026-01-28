import { IsString, IsOptional, IsUrl } from 'class-validator';

export class UpdateProfileDto {
    @IsString()
    @IsOptional()
    name?: string;

    @IsString()
    @IsOptional()
    profile_pic?: string;

    @IsString()
    @IsOptional()
    upi_qr_code?: string;
}

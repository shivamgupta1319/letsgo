import { IsString, IsNotEmpty, IsUUID, IsNumber, Min, Max, IsOptional } from 'class-validator';

export class CreateRatingDto {
    @IsUUID()
    ride_id: string;

    @IsUUID()
    reviewee_id: string;

    @IsNumber()
    @Min(1)
    @Max(5)
    stars: number;

    @IsString()
    @IsOptional()
    comment?: string;
}

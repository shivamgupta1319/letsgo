import { IsNumber, IsString, IsNotEmpty, IsDateString, IsOptional, Min } from 'class-validator';

export class CreateRideDto {
    @IsNumber()
    source_lat: number;

    @IsNumber()
    source_long: number;

    @IsNumber()
    dest_lat: number;

    @IsNumber()
    dest_long: number;

    @IsDateString()
    departure_time: string;

    @IsString()
    @IsOptional()
    recurrence_rule?: string;

    @IsNumber()
    @Min(1)
    seats_available: number;

    @IsNumber()
    @Min(0)
    price_per_seat: number;
}

export class SearchRideDto {
    @IsNumber()
    @IsOptional()
    source_lat: number;

    @IsNumber()
    @IsOptional()
    source_long: number;

    @IsNumber()
    @IsOptional()
    dest_lat: number;

    @IsNumber()
    @IsOptional()
    dest_long: number;

    // Future: Add date range search
}

export class RequestRideDto {
    @IsString()
    @IsNotEmpty()
    ride_offer_id: string;

    @IsNumber()
    @Min(1)
    seats: number;
}

import { IsString, IsNotEmpty, IsUUID } from 'class-validator';

export class SendMessageDto {
    @IsUUID()
    ride_id: string;

    @IsString()
    @IsNotEmpty()
    content: string;
}

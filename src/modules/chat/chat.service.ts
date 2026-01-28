import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ChatMessageEntity } from '../../db/entities/chat-message.entity';
import { SendMessageDto } from './dto/chat.dto';

@Injectable()
export class ChatService {
    constructor(
        @InjectRepository(ChatMessageEntity)
        private chatRepo: Repository<ChatMessageEntity>,
    ) { }

    async saveMessage(senderId: string, dto: SendMessageDto) {
        const message = this.chatRepo.create({
            sender_id: senderId,
            ride_id: dto.ride_id,
            content: dto.content,
        });
        return this.chatRepo.save(message);
    }

    async getMessages(rideId: string) {
        return this.chatRepo.find({
            where: { ride_id: rideId },
            order: { created_at: 'ASC' },
            relations: ['sender'],
        });
    }
}

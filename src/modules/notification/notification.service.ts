import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { InjectQueue } from '@nestjs/bull';
import { Queue } from 'bull'; // Trying to keep it check if import type works? No, let's use 'any' for simplicity if it persists, or 'import type'.
// actually, let's use `import type { Queue } from 'bull';` but `InjectQueue` metadata might fail.
// Let's use `any` for the property type in constructor to be safe with this specific NestJS + TS Config issue.
import { NotificationEntity } from '../../db/entities/notification.entity';
import { CreateNotificationDto } from './dto/notification.dto';

@Injectable()
export class NotificationService {
    constructor(
        @InjectRepository(NotificationEntity)
        private notificationRepo: Repository<NotificationEntity>,
        @InjectQueue('notifications')
        private notificationQueue: any,
    ) { }

    async sendNotification(dto: CreateNotificationDto) {
        // 1. Save to DB
        const notification = this.notificationRepo.create({
            user_id: dto.userId,
            type: dto.type,
            message: dto.message,
        });
        const saved = await this.notificationRepo.save(notification);

        // 2. Add to Queue for Push Notification
        await this.notificationQueue.add('sendPush', {
            userId: dto.userId,
            message: dto.message,
            notificationId: saved.id,
        });

        return saved;
    }

    async getNotifications(userId: string) {
        return this.notificationRepo.find({
            where: { user_id: userId },
            order: { created_at: 'DESC' },
        });
    }

    async markAsRead(id: string) {
        await this.notificationRepo.update(id, { is_read: true });
    }
}

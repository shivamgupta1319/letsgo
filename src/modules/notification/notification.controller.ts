import { Controller, Get, Post, Body, Param, Patch, UseGuards, Request } from '@nestjs/common';
import { JwtAuthGuard } from '../../modules/auth/guards/jwt-auth.guard';
import { NotificationService } from './notification.service';
import { CreateNotificationDto } from './dto/notification.dto';

@Controller('notifications')
@UseGuards(JwtAuthGuard)
export class NotificationController {
    constructor(private readonly notificationService: NotificationService) { }

    @Get()
    getNotifications(@Request() req) {
        return this.notificationService.getNotifications(req.user.id);
    }

    @Patch(':id/read')
    markAsRead(@Param('id') id: string) {
        return this.notificationService.markAsRead(id);
    }

    // Admin/System internal endpoint strictly for testing flow from client side here
    // In real app, this would be triggered by internal events (Ride Accepted etc.)
    @Post('test-send')
    sendTestNotification(@Body() dto: CreateNotificationDto) {
        return this.notificationService.sendNotification(dto);
    }
}

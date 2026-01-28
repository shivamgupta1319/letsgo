import { Process, Processor } from '@nestjs/bull';
import { Job } from 'bull';

@Processor('notifications')
export class NotificationProcessor {
    @Process('sendPush')
    async handleSendPush(job: any) {
        console.log('Processing push notification job:', job.data);
        // Simulate push notification delay
        await new Promise(resolve => setTimeout(resolve, 100));
        console.log(`[DUMMY FCM] Sent push to user ${job.data.userId}: ${job.data.message}`);
    }
}

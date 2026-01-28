import { DataSource } from 'typeorm';
import { config } from 'dotenv';
import { UserEntity } from './entities/user.entity';
import { RideOfferEntity } from './entities/ride-offer.entity';
import { RideRequestEntity } from './entities/ride-request.entity';
import { ChatMessageEntity } from './entities/chat-message.entity';
import { NotificationEntity } from './entities/notification.entity';
import { RatingEntity } from './entities/rating.entity';

config();

export const AppDataSource = new DataSource({
    type: 'postgres',
    url: process.env.DATABASE_URL,
    entities: [UserEntity, RideOfferEntity, RideRequestEntity, ChatMessageEntity, NotificationEntity, RatingEntity],
    migrations: [__dirname + '/migrations/*{.ts,.js}'],
    synchronize: false, // Don't use verify with migrations
});

import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { UserEntity } from './user.entity';
import { RideOfferEntity } from './ride-offer.entity';

@Entity('chat_messages')
export class ChatMessageEntity {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ name: 'ride_id' })
    ride_id: string;

    @ManyToOne(() => RideOfferEntity)
    @JoinColumn({ name: 'ride_id' })
    ride: RideOfferEntity;

    @Column({ name: 'sender_id' })
    sender_id: string;

    @ManyToOne(() => UserEntity)
    @JoinColumn({ name: 'sender_id' })
    sender: UserEntity;

    @Column()
    content: string;

    @CreateDateColumn()
    created_at: Date;
}

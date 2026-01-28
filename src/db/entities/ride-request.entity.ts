import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { UserEntity } from './user.entity';
import { RideOfferEntity } from './ride-offer.entity';

export enum RideRequestStatus {
    PENDING = 'pending',
    ACCEPTED = 'accepted',
    REJECTED = 'rejected',
    CANCELLED = 'cancelled',
}

@Entity('ride_requests')
export class RideRequestEntity {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ name: 'ride_offer_id' })
    ride_offer_id: string;

    @ManyToOne(() => RideOfferEntity)
    @JoinColumn({ name: 'ride_offer_id' })
    ride_offer: RideOfferEntity;

    @Column({ name: 'passenger_id' })
    passenger_id: string;

    @ManyToOne(() => UserEntity)
    @JoinColumn({ name: 'passenger_id' })
    passenger: UserEntity;

    @Column({ type: 'enum', enum: RideRequestStatus, default: RideRequestStatus.PENDING })
    status: RideRequestStatus;

    @Column()
    seats_requested: number;

    @CreateDateColumn()
    created_at: Date;

    @UpdateDateColumn()
    updated_at: Date;
}

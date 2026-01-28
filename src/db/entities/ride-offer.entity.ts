import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { UserEntity } from './user.entity';

export enum RideStatus {
    ACTIVE = 'active',
    COMPLETED = 'completed',
    CANCELLED = 'cancelled',
}

@Entity('ride_offers')
export class RideOfferEntity {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ name: 'driver_id' })
    driver_id: string;

    @ManyToOne(() => UserEntity)
    @JoinColumn({ name: 'driver_id' })
    driver: UserEntity;

    @Column('float')
    source_lat: number;

    @Column('float')
    source_long: number;

    @Column('float')
    dest_lat: number;

    @Column('float')
    dest_long: number;

    @Column({ type: 'timestamp' })
    departure_time: Date;

    @Column({ nullable: true })
    recurrence_rule: string; // e.g. "FREQ=WEEKLY;BYDAY=MO,TU"

    @Column()
    seats_available: number;

    @Column('decimal')
    price_per_seat: number;

    @Column({ type: 'enum', enum: RideStatus, default: RideStatus.ACTIVE })
    status: RideStatus;

    @CreateDateColumn()
    created_at: Date;

    @UpdateDateColumn()
    updated_at: Date;
}

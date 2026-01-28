import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { UserEntity } from './user.entity';
import { RideOfferEntity } from './ride-offer.entity';

@Entity('ratings')
export class RatingEntity {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ name: 'reviewer_id' })
    reviewer_id: string;

    @ManyToOne(() => UserEntity)
    @JoinColumn({ name: 'reviewer_id' })
    reviewer: UserEntity;

    @Column({ name: 'reviewee_id' })
    reviewee_id: string;

    @ManyToOne(() => UserEntity)
    @JoinColumn({ name: 'reviewee_id' })
    reviewee: UserEntity;

    @Column({ name: 'ride_id' })
    ride_id: string;

    @ManyToOne(() => RideOfferEntity)
    @JoinColumn({ name: 'ride_id' })
    ride: RideOfferEntity;

    @Column('int')
    stars: number; // 1 to 5

    @Column({ nullable: true })
    comment: string;

    @CreateDateColumn()
    created_at: Date;
}

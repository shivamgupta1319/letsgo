import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RatingEntity } from '../../db/entities/rating.entity';
import { RideOfferEntity, RideStatus } from '../../db/entities/ride-offer.entity';
import { CreateRatingDto } from './dto/rating.dto';

@Injectable()
export class RatingService {
    constructor(
        @InjectRepository(RatingEntity)
        private ratingRepo: Repository<RatingEntity>,
        @InjectRepository(RideOfferEntity)
        private rideRepo: Repository<RideOfferEntity>,
    ) { }

    async rateUser(reviewerId: string, dto: CreateRatingDto) {
        const ride = await this.rideRepo.findOne({ where: { id: dto.ride_id } });
        if (!ride) {
            throw new BadRequestException('Ride not found');
        }

        // Basic check: Ensure reviewer was part of the ride (Driver or Passenger)
        // For MVP, we skip complex validation of "did this user actually ride?" 
        // Assuming UI sends valid data + token.

        const rating = this.ratingRepo.create({
            reviewer_id: reviewerId,
            reviewee_id: dto.reviewee_id,
            ride_id: dto.ride_id,
            stars: dto.stars,
            comment: dto.comment,
        });

        return this.ratingRepo.save(rating);
    }

    async getAverageRating(userId: string) {
        const result = await this.ratingRepo
            .createQueryBuilder('rating')
            .select('AVG(rating.stars)', 'avg')
            .where('rating.reviewee_id = :userId', { userId })
            .getRawOne();

        return { average_rating: parseFloat(result.avg) || 0 };
    }
}

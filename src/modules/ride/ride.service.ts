import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RideOfferEntity, RideStatus } from '../../db/entities/ride-offer.entity';
import { RideRequestEntity } from '../../db/entities/ride-request.entity';
import { CreateRideDto, SearchRideDto, RequestRideDto } from './dto/ride.dto';

@Injectable()
export class RideService {
    constructor(
        @InjectRepository(RideOfferEntity)
        private rideOfferRepo: Repository<RideOfferEntity>,
        @InjectRepository(RideRequestEntity)
        private rideRequestRepo: Repository<RideRequestEntity>,
    ) { }

    async createRide(driverId: string, dto: CreateRideDto) {
        const ride = this.rideOfferRepo.create({
            ...dto,
            driver_id: driverId,
            status: RideStatus.ACTIVE,
        });
        return this.rideOfferRepo.save(ride);
    }

    async searchRides(dto: SearchRideDto) {
        // Basic implementation: Return all active rides.
        // In real implementation: Filter by lat/long using a distance calculation.
        // For now, let's just return active rides to verify flow.
        // If lat/long provided, we could do basic filtering in memory or custom query.
        return this.rideOfferRepo.find({
            where: { status: RideStatus.ACTIVE },
            relations: ['driver'],
            order: { departure_time: 'ASC' },
        });
    }

    async requestRide(passengerId: string, dto: RequestRideDto) {
        const offer = await this.rideOfferRepo.findOne({ where: { id: dto.ride_offer_id } });
        if (!offer) {
            throw new NotFoundException('Ride offer not found');
        }
        // Check seats (Simplified check)
        if (offer.seats_available < dto.seats) {
            throw new Error('Not enough seats available');
        }

        const request = this.rideRequestRepo.create({
            ride_offer_id: dto.ride_offer_id,
            passenger_id: passengerId,
            seats_requested: dto.seats,
        });
        // In a real scenario, we might decrement seats here or on acceptance.
        return this.rideRequestRepo.save(request);
    }
}

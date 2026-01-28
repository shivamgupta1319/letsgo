import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RideController } from './ride.controller';
import { RideService } from './ride.service';
import { RideOfferEntity } from '../../db/entities/ride-offer.entity';
import { RideRequestEntity } from '../../db/entities/ride-request.entity';

@Module({
  imports: [TypeOrmModule.forFeature([RideOfferEntity, RideRequestEntity])],
  controllers: [RideController],
  providers: [RideService],
  exports: [RideService],
})
export class RideModule { }

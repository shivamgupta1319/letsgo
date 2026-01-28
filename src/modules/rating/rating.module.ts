import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RatingController } from './rating.controller';
import { RatingService } from './rating.service';
import { RatingEntity } from '../../db/entities/rating.entity';
import { RideOfferEntity } from '../../db/entities/ride-offer.entity';

@Module({
  imports: [TypeOrmModule.forFeature([RatingEntity, RideOfferEntity])],
  controllers: [RatingController],
  providers: [RatingService],
  exports: [RatingService],
})
export class RatingModule { }

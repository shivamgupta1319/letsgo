import { Controller, Post, Get, Body, Param, UseGuards, Request } from '@nestjs/common';
import { JwtAuthGuard } from '../../modules/auth/guards/jwt-auth.guard';
import { RatingService } from './rating.service';
import { CreateRatingDto } from './dto/rating.dto';

@Controller('rating')
@UseGuards(JwtAuthGuard)
export class RatingController {
    constructor(private readonly ratingService: RatingService) { }

    @Post()
    rateUser(@Request() req, @Body() dto: CreateRatingDto) {
        return this.ratingService.rateUser(req.user.id, dto);
    }

    @Get(':userId')
    getRating(@Param('userId') userId: string) {
        return this.ratingService.getAverageRating(userId);
    }
}

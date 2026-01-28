import { Controller, Get, Post, Body, UseGuards, Request, Query } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RideService } from './ride.service';
import { CreateRideDto, SearchRideDto, RequestRideDto } from './dto/ride.dto';

@Controller('ride')
@UseGuards(JwtAuthGuard)
export class RideController {
    constructor(private readonly rideService: RideService) { }

    @Post('offer')
    createRide(@Request() req, @Body() dto: CreateRideDto) {
        return this.rideService.createRide(req.user.id, dto);
    }

    @Get('search')
    searchRides(@Query() dto: SearchRideDto) {
        return this.rideService.searchRides(dto);
    }

    @Post('request')
    requestRide(@Request() req, @Body() dto: RequestRideDto) {
        return this.rideService.requestRide(req.user.id, dto);
    }
}

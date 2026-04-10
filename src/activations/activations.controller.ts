import { Body, Controller, Delete, Get, Param, ParseUUIDPipe, Post } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { ActivationsService } from './activations.service';
import { ActivatePromoCodeDto } from './dto/activate-promo-code.dto';

@ApiTags('activations')
@Controller('activations')
export class ActivationsController {
  constructor(private readonly activationsService: ActivationsService) {}

  @Post()
  @Throttle({ default: { ttl: 60000, limit: 5 } })
  @ApiOperation({ summary: 'Activate promo code by email' })
  activate(@Body() dto: ActivatePromoCodeDto) {
    return this.activationsService.activate(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all activations' })
  findAll() {
    return this.activationsService.findAll();
  }

  @Get('promo-code/:promoCodeId')
  @ApiOperation({ summary: 'Get activations by promo code' })
  findByPromoCode(@Param('promoCodeId', ParseUUIDPipe) promoCodeId: string) {
    return this.activationsService.findByPromoCode(promoCodeId);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Cancel activation' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.activationsService.remove(id);
  }
}

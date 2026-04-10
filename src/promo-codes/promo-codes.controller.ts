import { Body, Controller, Delete, Get, Param, ParseUUIDPipe, Post } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { PromoCodesService } from './promo-codes.service';
import { CreatePromoCodeDto } from './dto/create-promo-code.dto';

@ApiTags('promo-codes')
@Controller('promo-codes')
export class PromoCodesController {
  constructor(private readonly promoCodesService: PromoCodesService) {}

  @Post()
  @ApiOperation({ summary: 'Create promo code' })
  create(@Body() dto: CreatePromoCodeDto) {
    return this.promoCodesService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all promo codes' })
  findAll() {
    return this.promoCodesService.findAll();
  }

  @Get('admin/all')
  @ApiOperation({ summary: 'Get all promo codes with activations' })
  findAllWithActivations() {
    return this.promoCodesService.findAllWithActivations();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get promo code by id' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.promoCodesService.findOne(id);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete promo code' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.promoCodesService.remove(id);
  }
}

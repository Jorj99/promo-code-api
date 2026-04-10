import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PromoCode } from './entities/promo-code.entity';
import { CreatePromoCodeDto } from './dto/create-promo-code.dto';
import { ErrorService } from '../common/errors/error.service';
import { PromoCodeError } from '../common/errors/error.enum';

@Injectable()
export class PromoCodesService {
  constructor(
    @InjectRepository(PromoCode)
    private readonly promoCodeRepository: Repository<PromoCode>,
    private readonly errorService: ErrorService,
  ) {}

  async create(dto: CreatePromoCodeDto): Promise<PromoCode> {
    const existing = await this.promoCodeRepository.findOneBy({ code: dto.code });
    if (existing) {
      this.errorService.throw409(PromoCodeError.ALREADY_EXISTS);
    }

    const promoCode = this.promoCodeRepository.create(dto);
    return this.promoCodeRepository.save(promoCode);
  }

  async findAll(): Promise<PromoCode[]> {
    return this.promoCodeRepository.find();
  }

  async findAllWithActivations(): Promise<PromoCode[]> {
    return this.promoCodeRepository.find({ relations: ['activations'] });
  }

  async findOne(id: string): Promise<PromoCode> {
    const promoCode = await this.promoCodeRepository.findOne({
      where: { id },
      relations: ['activations'],
    });

    if (!promoCode) {
      this.errorService.throw404(PromoCodeError.NOT_FOUND);
    }

    return promoCode;
  }

  async findByCode(code: string): Promise<PromoCode> {
    const promoCode = await this.promoCodeRepository.findOne({
      where: { code },
      relations: ['activations'],
    });

    if (!promoCode) {
      this.errorService.throw404(PromoCodeError.NOT_FOUND);
    }

    return promoCode;
  }

  async remove(id: string) {
    const promoCode = await this.findOne(id);
    await this.promoCodeRepository.remove(promoCode);
    return { message: 'Promo code deleted' };
  }
}

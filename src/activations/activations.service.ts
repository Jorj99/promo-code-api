import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Activation } from './entities/activation.entity';
import { ActivatePromoCodeDto } from './dto/activate-promo-code.dto';
import { PromoCode } from '../promo-codes/entities/promo-code.entity';
import { ErrorService } from '../common/errors/error.service';
import { ActivationError, PromoCodeError } from '../common/errors/error.enum';

@Injectable()
export class ActivationsService {
  constructor(
    @InjectRepository(Activation)
    private readonly activationRepository: Repository<Activation>,
    private readonly errorService: ErrorService,
  ) {}

  async activate(dto: ActivatePromoCodeDto) {
    return this.activationRepository.manager.transaction(async (manager) => {
      const promoCode = await manager.findOne(PromoCode, {
        where: { code: dto.code },
        lock: { mode: 'pessimistic_write' },
      });

      if (!promoCode) {
        this.errorService.throw404(PromoCodeError.NOT_FOUND);
      }

      if (new Date(promoCode.expiresAt) < new Date()) {
        this.errorService.throw400(PromoCodeError.EXPIRED);
      }

      const activationsCount = await manager.count(Activation, {
        where: { promoCode: { id: promoCode.id } },
      });

      if (activationsCount >= promoCode.activationLimit) {
        this.errorService.throw400(ActivationError.LIMIT_REACHED);
      }

      const alreadyActivated = await manager.findOne(Activation, {
        where: { email: dto.email, promoCode: { id: promoCode.id } },
      });

      if (alreadyActivated) {
        this.errorService.throw409(ActivationError.ALREADY_ACTIVATED);
      }

      const activation = manager.create(Activation, {
        email: dto.email,
        promoCode,
      });

      await manager.save(activation);

      return { message: 'Promo code activated successfully' };
    });
  }

  async findAll(): Promise<Activation[]> {
    return this.activationRepository.find({ relations: ['promoCode'] });
  }

  async findByPromoCode(promoCodeId: string): Promise<Activation[]> {
    return this.activationRepository.find({
      where: { promoCode: { id: promoCodeId } },
      relations: ['promoCode'],
    });
  }

  async remove(id: string) {
    const activation = await this.activationRepository.findOneBy({ id });

    if (!activation) {
      this.errorService.throw404(ActivationError.NOT_FOUND);
    }

    await this.activationRepository.remove(activation);
    return { message: 'Activation cancelled' };
  }
}

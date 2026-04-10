import { Column, Entity, ManyToOne, Unique } from 'typeorm';
import { BaseEntity } from '../../common/base.entity';
import { PromoCode } from '../../promo-codes/entities/promo-code.entity';

@Entity()
@Unique(['email', 'promoCode'])
export class Activation extends BaseEntity {
  @Column()
  email: string;

  @ManyToOne(() => PromoCode, (promoCode) => promoCode.activations, {
    onDelete: 'CASCADE',
  })
  promoCode: PromoCode;
}

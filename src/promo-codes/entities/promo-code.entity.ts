import { Column, Entity, OneToMany } from 'typeorm';
import { BaseEntity } from '../../common/base.entity';
import { Activation } from '../../activations/entities/activation.entity';

@Entity()
export class PromoCode extends BaseEntity {
  @Column({ unique: true })
  code: string;

  @Column()
  discount: number;

  @Column()
  activationLimit: number;

  @Column()
  expiresAt: Date;

  @OneToMany(() => Activation, (activation) => activation.promoCode)
  activations: Activation[];
}

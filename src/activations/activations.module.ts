import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Activation } from './entities/activation.entity';
import { ActivationsService } from './activations.service';
import { ActivationsController } from './activations.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Activation])],
  controllers: [ActivationsController],
  providers: [ActivationsService],
})
export class ActivationsModule {}

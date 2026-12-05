// this file is the collection all of FilesInterceptor(CalculationsController, CalculationsService နဲ့ Calculation Entity)

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Calculation } from './entities/calculation.entity.js';
import { CalculationsController } from './calculations.controller.js';
import { CalculationsService } from './calculations.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([Calculation])],
  controllers: [CalculationsController],
  providers: [CalculationsService],
})
export class CalculationsModule {}
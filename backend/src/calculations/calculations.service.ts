
import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Calculation } from './entities/calculation.entity.js';

@Injectable()
export class CalculationsService {
  constructor(
    @InjectRepository(Calculation)
    private calculationRepository: Repository<Calculation>,
  ) {}

  async create(num1: number, num2: number, operator: string) {
    let result: number;

    switch (operator) {
      case '+':
        result = num1 + num2;
        break;

      case '-':
        result = num1 - num2;
        break;

      case '*':
        result = num1 * num2;
        break;

      case '%':
        if (num2 === 0) {
          throw new BadRequestException('Cannot divide by zero');
        }
        result = num1 % num2;
        break;

      default:
        throw new BadRequestException('Invalid operator');
    }

    const calculation = this.calculationRepository.create({
      num1,
      num2,
      operator,
      result,
    });

    return await this.calculationRepository.save(calculation);
  }
// နောက်ဆုံး Data 10 ခုပဲ ယူ/ DESC means Descending
 async findAll() {
  return await this.calculationRepository.find({
    order: {
      id: 'DESC',
    },
    take: 10,
  });
}
}
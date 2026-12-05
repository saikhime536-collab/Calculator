
import { Controller, Post, Get, Body } from '@nestjs/common';
import { CalculationsService } from './calculations.service.js';
import { ApiBody } from '@nestjs/swagger';

@Controller('calculations')
export class CalculationsController {
  constructor(
    private readonly calculationsService: CalculationsService,
  ) {}

 
@Post()
@ApiBody({
  schema: {
    type: 'object',
    properties: {
      num1: {
        type: 'number',
        example: 20,
      },
      num2: {
        type: 'number',
        example: 30,
      },
      operator: {
        type: 'string',
        example: '+',
      },
    },
    required: ['num1', 'num2', 'operator'],
  },
})
create(
  @Body()
  body: {
    num1: number;
    num2: number;
    operator: string;
  },
)
   {
    return this.calculationsService.create(
      Number(body.num1),
      Number(body.num2),
      body.operator,
    );
  }

  @Get()
  findAll() {
    return this.calculationsService.findAll();
  }
}
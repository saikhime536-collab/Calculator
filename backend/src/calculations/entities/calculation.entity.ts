
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
 
} from 'typeorm';

@Entity('calculations')
export class Calculation {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('double precision')
  num1: number;

  @Column('varchar')
  operator: string;

  @Column('double precision')
  num2: number;

  @Column('double precision')
  result: number;

 
}
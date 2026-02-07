import { Banco } from 'src/banco/entities/banco.interface';
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';

@Entity('polizas')
export class Poliza {

  @PrimaryGeneratedColumn()
  id: number;

  @Column({name: 'numero_documento', nullable: true})
  numeroDocumento: string;

  @Column({ nullable: true })
  cuota: string;

  @Column({ nullable: true })
  empresaPaga: string;

  @Column({ nullable: true })
  referencia: string ;

  @Column({ nullable: true })
  medio: string;

  @ManyToOne(() => Banco, {eager: true})
  @JoinColumn({ name: 'banco_id' })
  banco: Banco | null;

  @Column({ nullable: true })
  numeroOperacion: string;

  @Column({ type: 'date', nullable: true })
  fecha: Date;

  @Column({ nullable: true })
  moneda: string;

  @Column('decimal', { precision: 12, scale: 2, nullable: true })
  importe: number;

  @Column('decimal', { precision: 10, scale: 3, nullable: true })
  tipoCambio: number;

  @Column('decimal', { precision: 12, scale: 2, nullable: true })
  equivalenteSoles: number;
}
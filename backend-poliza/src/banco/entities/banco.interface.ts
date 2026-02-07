import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Poliza } from '../../polizas/entities/poliza.entity';

@Entity('bancos')
export class Banco {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ unique: true })
    nombre: string;

    @OneToMany(() => Poliza, (poliza) => poliza.banco)
    poliza: Poliza[];
}
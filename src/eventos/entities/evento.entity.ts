import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('eventos')
export class Evento {
  @PrimaryGeneratedColumn()
  id!: number; 

  @Column()
  nombre!: string;

  @Column()
  fecha!: Date;

  @Column() 
  tipo_de_evento!: string;

  @Column({ nullable: true }) 
  descripcion?: string;

  @Column()
  ubicacion!: string;
}
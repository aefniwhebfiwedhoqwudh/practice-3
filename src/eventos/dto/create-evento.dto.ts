import { ApiProperty } from '@nestjs/swagger'; 
import { IsString, IsNotEmpty } from 'class-validator';

export class CreateEventoDto {
  @ApiProperty({ example: 'Conferencia  de web' }) 
  @IsNotEmpty()
  nombre!: string;

  @ApiProperty({ example: '2026-05-10T10:00:00Z' })
  @IsNotEmpty()
  fecha!: string;

  @ApiProperty({ example: ' Zacatecas' })
  @IsString()
  @IsNotEmpty()
  ubicacion!: string;

  @ApiProperty({ example: 'conferencia ' })
  @IsString()
  descripcion!: string;
  
  @ApiProperty({ example: 'educativo' })
  @IsString()
  tipo_de_evento!: string;
}
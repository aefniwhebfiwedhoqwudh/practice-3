import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateEventoDto } from './dto/create-evento.dto';
import { UpdateEventoDto } from './dto/update-evento.dto';
import { Evento } from './entities/evento.entity';

@Injectable()
export class EventosService {
  constructor(
    @InjectRepository(Evento)
    private readonly eventoRepository: Repository<Evento>, 
  ) {}

  async create(createEventoDto: CreateEventoDto) {
    const nuevoEvento = this.eventoRepository.create(createEventoDto);
    return await this.eventoRepository.save(nuevoEvento); 
  }

  async findAll() {
    return await this.eventoRepository.find(); 
  }

  async findOne(id: number) {
    const evento = await this.eventoRepository.findOneBy({ id });
    if (!evento) throw new NotFoundException(`Evento con id ${id} no encontrado`);
    return evento;
  }

  async update(id: number, updateEventoDto: UpdateEventoDto) {
    const evento = await this.eventoRepository.preload({
      id: id,
      ...updateEventoDto,
    });
    if (!evento) throw new NotFoundException(`No se pudo actualizar el evento ${id}`);
    return await this.eventoRepository.save(evento);
  }

  async remove(id: number) {
    const evento = await this.findOne(id);
    await this.eventoRepository.remove(evento);
    return { message: `Evento ${id} eliminado correctamente` };
  }
}
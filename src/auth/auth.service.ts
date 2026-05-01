import { Injectable, BadRequestException, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { User } from './entities/auth.entity';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly jwtService: JwtService, 
  ) {}


  async register(registerDto: RegisterDto) {
    const { password, email, nombre } = registerDto;

    const user = await this.userRepository.findOneBy({ email });
    if (user) throw new BadRequestException('El correo ya existe');

    const newUser = this.userRepository.create({
      email,
      nombre,
      password: await bcrypt.hash(password, 10),
    });

    await this.userRepository.save(newUser);
    
    const { password: _, ...userWithoutPass } = newUser;
    return userWithoutPass;
  }


  async login(loginDto: LoginDto) {
    const { email, password } = loginDto;

    const user = await this.userRepository.findOneBy({ email });
    if (!user) throw new UnauthorizedException('Credenciales inválidas');

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) throw new UnauthorizedException('Credenciales inválidas');

    const payload = { id: user.id, email: user.email };
    return {
      token: this.jwtService.sign(payload),
      user: { id: user.id, email: user.email, nombre: user.nombre }
    };
  }
}
import {
  BadRequestException,
  Body,
  Controller,
  HttpCode,
  Post,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post('register')
  async register(@Body() body: CreateUserDto) {
    const { email, password } = this.credentials(body);
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    if (!name || name.length > 120) {
      throw new BadRequestException('Nhập họ tên từ 1 đến 120 ký tự.');
    }

    return this.usersService.create({
      name,
      email,
      password,
      phone: typeof body.phone === 'string' ? body.phone.trim() : undefined,
      address: typeof body.address === 'string' ? body.address.trim() : undefined,
    });
  }

  @Post('login')
  @HttpCode(200)
  async login(@Body() body: Pick<CreateUserDto, 'email' | 'password'>) {
    const { email, password } = this.credentials(body);
    return this.usersService.login(email, password);
  }

  private credentials(body: Pick<CreateUserDto, 'email' | 'password'>) {
    const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : '';
    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new BadRequestException('Email không hợp lệ.');
    }
    const password = body?.password;
    if (typeof password !== 'string' || password.length < 8 || password.length > 128) {
      throw new BadRequestException('Mật khẩu cần từ 8 đến 128 ký tự.');
    }

    return { email, password };
  }
}

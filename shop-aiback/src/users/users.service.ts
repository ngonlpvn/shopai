import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, mongo } from 'mongoose';
import { randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { CreateUserDto } from './dto/create-user.dto';
import { User } from './schemas/user.schema';

const keyLength = 64;

function deriveKey(password: string, salt: string): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    scrypt(password, salt, keyLength, (error, key) => {
      if (error) reject(error);
      else resolve(key);
    });
  });
}

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private readonly userModel: Model<User>) {}

  async create({ name, email, phone, address, password }: CreateUserDto) {
    const salt = randomBytes(16).toString('hex');
    const hash = await deriveKey(password, salt);
    try {
      const user = await this.userModel.create({
        name,
        email,
        phone,
        address,
        passwordHash: salt + ':' + hash.toString('hex'),
      });
      return this.profile(user);
    } catch (error) {
      if (error instanceof mongo.MongoServerError && error.code === 11000) {
        throw new BadRequestException('Email này đã được đăng ký rồi!');
      }
      throw error;
    }
  }

  async login(email: string, password: string) {
    const user = await this.userModel
      .findOne({ email })
      .select('+passwordHash')
      .exec();
    const [salt, hash] = user?.passwordHash?.split(':') ?? [];
    const expected = Buffer.from(hash ?? '', 'hex');
    const actual = await deriveKey(password, salt || 'shopai-demo');

    if (!user || expected.length !== keyLength || !timingSafeEqual(expected, actual)) {
      throw new UnauthorizedException('Email hoặc mật khẩu không đúng.');
    }
    return this.profile(user);
  }

  private profile(user: User) {
    return {
      name: user.name,
      email: user.email,
      phone: user.phone ?? '',
      address: user.address ?? '',
    };
  }
}

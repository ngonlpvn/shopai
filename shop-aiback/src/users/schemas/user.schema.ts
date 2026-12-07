import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true }) // Tự động thêm ngày tạo và ngày cập nhật
export class User extends Document {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  email: string;

  @Prop()
  phone: string;

  @Prop({ required: true, select: false })
  passwordHash: string;

  @Prop()
  address: string;
}

export const UserSchema = SchemaFactory.createForClass(User);

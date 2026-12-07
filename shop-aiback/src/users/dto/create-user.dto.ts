// src/users/dto/create-user.dto.ts
export class CreateUserDto {
    readonly name: string;
    readonly email: string;
    readonly phone?: string; // Dấu ? nghĩa là không bắt buộc
    readonly password: string;
    readonly address?: string;
  }
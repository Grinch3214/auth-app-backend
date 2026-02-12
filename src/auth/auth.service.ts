// auth.service.ts
import { Injectable, ConflictException } from '@nestjs/common';
import { eq } from 'drizzle-orm';
import { db } from '../db';
import { users } from '../db/schema';
import { RegisterRequest } from './dto/register.dto';

@Injectable()
export class AuthService {
  async register(dto: RegisterRequest) {
    const { name, email, password } = dto;

    const existingUser = await db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    if (existingUser.length > 0) {
      throw new ConflictException('Пользователь с таким email уже существует');
    }

    // const hashedPassword = await bcrypt.hash(password, 10);

    const [newUser] = await db
      .insert(users)
      .values({
        name,
        email,
        password, // or I can use hashedPassword
      })
      .returning();

    return newUser;
  }
}

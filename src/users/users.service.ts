import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import * as bcrypt from 'bcrypt';
@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ){}
  // users.service.ts
async create(createUserDto: CreateUserDto): Promise<User> {
  const hashedPassword = await bcrypt.hash(createUserDto.password, 10);
  const newUser = this.usersRepository.create({
    ...createUserDto,
    password: hashedPassword
  });
  return await this.usersRepository.save(newUser);
}

  findAll(): Promise<User[]> {
    return this.usersRepository.find();
  }

  async findOne(id: number): Promise<User> {
    const user = await this.usersRepository.findOneBy({ id });
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return user;
  }

  async findByEmail(email: string): Promise<User> {
    const user = await this.usersRepository.findOneBy({ email });
    if (!user) {
      throw new NotFoundException(`User with email ${email} not found`);
    }
    return user;
  }

 // users.service.ts
async update(id: number, updateUserDto: UpdateUserDto) {
  // ၁။ အရင်ဆုံး အဲ့ဒီ ID နဲ့ user ရှိမရှိ အရင်ရှာမယ်
  const user = await this.findOne(id);
  
  // ၂။ ရှိရင် update လုပ်မယ်
  const passwordToHash = updateUserDto.password ? await bcrypt.hash(updateUserDto.password, 10) : undefined;
  const updateData = {
    ...updateUserDto,
    ...(passwordToHash && { password: passwordToHash }) // password ရှိရင်သာ update လုပ်မယ်
  };  
  const updatedUser = this.usersRepository.merge(user, updateData);
  return await this.usersRepository.save(updatedUser);
}

  async remove(id: number): Promise<void> {
    await this.usersRepository.delete(id);
  }
}

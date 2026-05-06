import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity() // ဒါဆိုရင် 'user' ဆိုတဲ့ table ဆောက်ပေးမှာပါ
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column({ unique: true })
  email!: string;

  @Column({nullable: true})
  password!: string;

  @Column({ default: true })
  isActive!: boolean;
}
import { Controller, Request, Post, UseGuards, UnauthorizedException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import type { Request as ExpressRequest } from 'express';
import { User } from '../users/entities/user.entity';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

 // @UseGuards(AuthGuard('local'))
  @Post('login')
  async login(@Request() req: ExpressRequest & { user?: User }) {
    return this.authService.validateUser(req.body.username, req.body.password).then(validatedUser => {
      if (validatedUser) {
        return this.authService.login(validatedUser);
      } else {
        throw new UnauthorizedException('Invalid credentials');
      }
    });
  }
  // @UseGuards(AuthGuard('local')) // 'local' ဆိုတာ စောစောက Strategy ရဲ့ နာမည်ပါ
  // @Post('login')
  // async login(@Request() req: ExpressRequest & { user?: unknown }) {
  //   return req.user; // Login အောင်မြင်ရင် validate() က ပြန်ပေးလိုက်တဲ့ user data ဒီမှာ ရပါပြီ
  // }
}

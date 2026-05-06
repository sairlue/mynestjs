import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  // 'jwt' ဆိုတာက သင် JwtStrategy မှာ ပေးခဲ့တဲ့ name နဲ့ တူရပါမယ်
}
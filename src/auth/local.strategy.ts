import { Strategy } from 'passport-local';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service';

@Injectable()
export class LocalStrategy extends PassportStrategy(Strategy) {
  constructor(private authService: AuthService) {
    super({ usernameField: 'email' });
  }

  // ဒီ function က passport ကနေ အလိုအလျောက် ခေါ်ပေးမယ့် function ဖြစ်ပါတယ်
  async validate(username: string, password: string): Promise<any> {
    const user = await this.authService.validateUser(username, password);
    if (!user) {
      throw new UnauthorizedException(); // User မရှိရင် ဒါမှမဟုတ် password မှားရင် error ပေးမယ်
    }
    return user;
  }
}

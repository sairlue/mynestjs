import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(), // Header ထဲက Token ကို ယူမယ်
      ignoreExpiration: false, // သက်တမ်းကုန်တာကို လက်မခံဘူး
      secretOrKey: 'your_jwt_secret_key', // Token ထုတ်တုန်းက သုံးခဲ့တဲ့ Secret Key
    });
  }

  async validate(payload: any) {
    // Token မှန်ရင် ဒီ function ထဲရောက်လာမယ်
    // ဒီမှာ return ပြန်တဲ့ data ကို request.user ထဲမှာ သုံးလို့ရသွားမယ်
    return { userId: payload.sub, username: payload.username };
  }
}
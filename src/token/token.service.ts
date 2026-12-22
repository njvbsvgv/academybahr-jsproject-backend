import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class TokenService {
  constructor(
    private readonly jwtService: JwtService,
  ) {}

  async generateToken(userId: string, role: string | string[]): Promise<string> {
    const payload = {
      sub: userId,
      role: role,
    };

    const token = await this.jwtService.signAsync(payload);

    return token;
  }
}
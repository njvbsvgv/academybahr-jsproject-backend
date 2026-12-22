import { Injectable } from '@nestjs/common';
import bcrypt from 'bcryptjs';

@Injectable()
export class HashPasswordService {
  async hashHandler(password: string) {
    const hashedPass = await bcrypt.hash(password, 10);
    return hashedPass;
  }

  async coparePass(password: string, hashPassword: string) {
    const comparedPass = await bcrypt.compare(password, hashPassword);
    return comparedPass;
  }
}

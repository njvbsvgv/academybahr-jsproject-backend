import { Injectable } from '@nestjs/common';
import { randomInt } from 'crypto';

@Injectable()
export class ConfirmCodeService {
  confirmCodes = new Map<string, string>();
  constructor() {}
  confirmCodeGenerator(phoneNumber: string, expireTime: number) {
    const code = randomInt(1000, 10000).toString();

    this.confirmCodes.set(phoneNumber, code);

    setTimeout(
      () => {
        this.confirmCodes.delete(phoneNumber);
      },
      expireTime * 60 * 1000,
    );

    return code;
  }

  checkConfirmCode(
    phoneNumber: string,
    code: string,
  ): { message: 'expired' | 'success' | 'error' } {
    const savedCode = this.confirmCodes.get(phoneNumber);

    if (!savedCode) {
      return { message: 'expired' };
    }

    if (savedCode !== code) {
      return { message: 'error' };
    }
    return { message: 'success' };
  }
}

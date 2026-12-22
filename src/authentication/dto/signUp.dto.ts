import { IsNotEmpty, IsString, Matches } from 'class-validator';
import { IsEmailOrPhone } from '../../is-email-or-phone.validator/is-email-or-phone.validator.js';

export class SignUpStep1Dto {
  @IsNotEmpty({ message: 'emailOrmPhoneNumber field is required!' })
  @IsEmailOrPhone({
    message: 'Please enter a valid email address or phone number.',
  })
  emailOrPhoneNumber!: string;
}

export class SignUpStep2Dto {
  @IsNotEmpty({ message: "confirmCode field is required!" })
  @IsString({ message: "confirmCode field is required!" })
  confirmCode!: string
}

export class SignUpStep3Dto {
  @IsNotEmpty({ message: "password field is required!" })
  @Matches(/^(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/, {
    message: "Password must contain at least one uppercase letter and one special character!",
  })
  password!: string

  @IsNotEmpty({ message: "confirmPassword filed is required!" })
  @Matches(/^(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/, {
    message: "Password must contain at least one uppercase letter and one special character!",
  })
  confirmPassword!: string
}
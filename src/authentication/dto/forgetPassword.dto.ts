import { IsNotEmpty, IsString, Matches } from "class-validator";
import { IsEmailOrPhone } from "../../is-email-or-phone.validator/is-email-or-phone.validator.js";

export class ForgetPasswordStep1Dto {
    @IsNotEmpty({ message: 'emailOrmPhoneNumber field is required!' })
    @IsEmailOrPhone({
        message: 'Please enter a valid email address or phone number.',
    })
    emailOrPhoneNumber!: string
}

export class ForgetPasswordStep2Dto {
    @IsNotEmpty({ message: 'emailOrmPhoneNumber field is required!' })
    @IsEmailOrPhone({
        message: 'Please enter a valid email address or phone number.',
    })
    emailOrPhoneNumber!: string

    @IsNotEmpty({ message: "confirmCode field is required!" })
    @IsString({ message: "confirmCode field is required!" })
    confirmCode!: string

    @IsNotEmpty({ message: "password field is required!" })
    @Matches(/^(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/, {
        message: "Password must contain at least one uppercase letter and one special character!",
    })
    new_password!: string
}
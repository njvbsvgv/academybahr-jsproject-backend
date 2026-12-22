import { IsNotEmpty, Matches } from "class-validator";
import { IsEmailOrPhone } from "../../is-email-or-phone.validator/is-email-or-phone.validator.js";

export class SignInDto {
    @IsNotEmpty({ message: 'emailOrmPhoneNumber field is required!' })
    @IsEmailOrPhone({
        message: 'Please enter a valid email address or phone number.',
    })
    emailOrPhoneNumber!: string

    @IsNotEmpty({ message: "password field is required!" })
    @Matches(/^(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/, {
        message: "Password must contain at least one uppercase letter and one special character!",
    })
    password!: string
}
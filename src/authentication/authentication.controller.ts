import {
  Body,
  Controller,
  Post
} from '@nestjs/common';
import { successHandler } from '../helper/success/successHandler.js';
import { AuthenticationService } from './authentication.service.js';
import { SignUpStep1Dto, SignUpStep2Dto, SignUpStep3Dto } from './dto/signUp.dto.js';
import { SignInDto } from './dto/signIn.dto.js';
import { ForgetPasswordStep1Dto, ForgetPasswordStep2Dto } from './dto/forgetPassword.dto.js';

@Controller('auth')
export class AuthenticationController {
  constructor(private readonly authenticationService: AuthenticationService) { }

  @Post("/register/step1")
  async registerStep1(@Body() data: SignUpStep1Dto) {
    const step1Data = await this.authenticationService.signUpStep1(data.emailOrPhoneNumber)
    return successHandler("register step1 successfully✅", 200, step1Data)
  }

  @Post("/register/step2")
  async registerStep2(@Body() data: SignUpStep2Dto) {
    const checkConfirmCode = await this.authenticationService.signUpStep2(data)
    if (checkConfirmCode) {
      return successHandler(checkConfirmCode?.message ?? "", checkConfirmCode?.statusCode ?? 0, { checkConfirmCode: checkConfirmCode.checkConfirmCode })
    }
  }

  @Post("/register/step3")
  async registerStep3(@Body() data: SignUpStep3Dto) {
    const newUserData = await this.authenticationService.signUpStep3(data)
    return successHandler("Create a new user successfully✅", 201, newUserData)
  }

  @Post("/generateConfirmCode")
  async generateConfirmCode(@Body() data: SignUpStep1Dto) {
    const confirmCode = await this.authenticationService.generateConfirmCode(data.emailOrPhoneNumber)
    return successHandler("Generate ConfirmCode Successfully✅", 201, { newConfirmCode: confirmCode })
  }

  @Post("/login")
  async login(@Body() data: SignInDto) {
    const token = await this.authenticationService.singin(data.emailOrPhoneNumber, data.password)
    return successHandler("Login Successfully✅✅✅", 200, {accessToken: token})
  }

  @Post("/forgetPasswordStep1")
  async forgetPasswordStep1(@Body() data: ForgetPasswordStep1Dto) {
    const checkUser = await this.authenticationService.forgetPasswordStep1(data.emailOrPhoneNumber)
    return successHandler("ForgetPassword Step1 Successfully", 200, checkUser)
  }

  @Post("/forgetPasswordStep2")
  async forgetPasswordStep2 (@Body() data: ForgetPasswordStep2Dto) {
    await this.authenticationService.forgetPasswordStep2(data)
    return successHandler("Update Password Successfully✅", 200)
  }
}

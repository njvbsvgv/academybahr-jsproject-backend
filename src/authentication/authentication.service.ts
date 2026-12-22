import { Injectable } from '@nestjs/common';
import { ConfirmCodeService } from '../helper/confirmCode/confirmCodeGenerator.js';
import { errorResponse } from '../helper/error/errorResponse.js';
import { UserService } from '../user/user.service.js';
import { SignUpStep2Dto, SignUpStep3Dto } from './dto/signUp.dto.js';
import { ForgetPasswordStep2Dto } from './dto/forgetPassword.dto.js';
import { confirmCodeMessageHandler } from '../helper/confirmCode/confirmCodeMessageHandler.js';
import { TokenService } from '../token/token.service.js';

@Injectable()
export class AuthenticationService {
  constructor(
    private readonly userServices: UserService,
    private readonly confiemCodeServices: ConfirmCodeService,
    private readonly tokenService: TokenService
  ) { }

  newEmailOrPhoneNumber: string = ""

  async saveEmailOrPhoneNumber(emailOrPhoneNumber: string) {
    const newEmailOrPhoneNumber = emailOrPhoneNumber
    return newEmailOrPhoneNumber
  }

  async generateConfirmCode(emailOrPhoneNumber: string) {
    const confirmCode = this.confiemCodeServices.confirmCodeGenerator(emailOrPhoneNumber, 2)
    return confirmCode
  }

  async signUpStep1(emailOrPhoneNumber: string) {
    const findUser = await this.userServices.findUserByEmailOrPhoneNumber(emailOrPhoneNumber)
    if (!findUser) {
      this.newEmailOrPhoneNumber = emailOrPhoneNumber

      // const confirmCode = this.confiemCodeServices.confirmCodeGenerator(data.emailOrPhoneNumber, 2)
      const confirmCode = await this.generateConfirmCode(emailOrPhoneNumber)
      console.log("confirmCode ==>", confirmCode)

      return {
        confirmCode,
        expiredTime: "2"
      }
    } else {
      return errorResponse("An account with this phone number or email already exists!")
    }
  }

  async signUpStep2(data: SignUpStep2Dto): Promise<{ message?: string, statusCode?: number, checkConfirmCode?: boolean }> {
    const confirmCodeValidation = this.confiemCodeServices.checkConfirmCode(this.newEmailOrPhoneNumber, data.confirmCode)

    return confirmCodeMessageHandler(confirmCodeValidation.message, () => {
      return {
        checkConfirmCode: true,
        message: "The verification code is correct.✅",
        statusCode: 200
      }
    })
  }

  async signUpStep3(data: SignUpStep3Dto) {
    const password = data.password
    const confirmPassword = data.confirmPassword

    if (password.toLocaleLowerCase() != confirmPassword.toLocaleLowerCase()) {
      return errorResponse("password is wrong!")
    } else {
      const newUser = await this.userServices.createFirstUser({ emailOrPhoneNumber: this.newEmailOrPhoneNumber, password: password })
      const token = await this.tokenService.generateToken(newUser.id, "user")
      return {accessToken: token}
    }
  }


  async singin(emailOrPhoneNumber: string, password: string) {
    const findUser = await this.userServices.findUserByEmailOrPhoneNumber(emailOrPhoneNumber)
    if (!findUser) return errorResponse("user is not found!")

    const passwordValidation = await this.userServices.coparePasswordHandler(password, findUser.password)

    if (!passwordValidation) return errorResponse("password is wrong!")

    const token = await this.tokenService.generateToken(findUser.id, findUser.role)

    return token
  }

  async forgetPasswordStep1(emailOrPhoneNumber: string) {
    const findUser = await this.userServices.findUserByEmailOrPhoneNumber(emailOrPhoneNumber)

    if (!findUser) return errorResponse("user is not found!")

    const confirmCode = this.confiemCodeServices.confirmCodeGenerator(emailOrPhoneNumber, 2)

    return { checkUser: true, confirmCode }
  }

  async forgetPasswordStep2 (data: ForgetPasswordStep2Dto) {
    const confirmCodeValidation = this.confiemCodeServices.checkConfirmCode(data.emailOrPhoneNumber, data.confirmCode)
    
    return confirmCodeMessageHandler(confirmCodeValidation.message, async () => {

      await this.userServices.updateUserPassword(data.emailOrPhoneNumber, data.new_password)

      // return {
      //   message: "Update Password Successfully✅",
      //   statusCode: 200
      // }
    })

    
  }
}

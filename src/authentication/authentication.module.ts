import { Module } from '@nestjs/common';
import { UserModule } from '../user/user.module.js';
import { AuthenticationController } from './authentication.controller.js';
import { AuthenticationService } from './authentication.service.js';
import { ConfirmCodeService } from '../helper/confirmCode/confirmCodeGenerator.js';
// import { TokenService } from '../helper/token/tokenGenerator.js';
import { JwtService } from '@nestjs/jwt';
import { TokenModule } from '../token/token.module.js';
import { JwtStrategy } from './strategies/jwt.strategy.js';

@Module({
  imports: [UserModule, TokenModule],
  controllers: [AuthenticationController],
  providers: [AuthenticationService, ConfirmCodeService, JwtStrategy],
})
export class AuthenticationModule {}

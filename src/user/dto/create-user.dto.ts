import { IsNotEmpty, IsString, IsUUID, Length, Max, Min } from 'class-validator';
import { IsEmailOrPhone } from '../../is-email-or-phone.validator/is-email-or-phone.validator.js';

export class CreateFirstUser {
  @IsNotEmpty({ message: 'emailOrmPhoneNumber field is required!' })
  @IsEmailOrPhone({
    message: 'Please enter a valid email address or phone number.',
  })
  emailOrPhoneNumber!: string;

  @IsNotEmpty({ message: 'message field is required!' })
  password!: string;
}

export class CreateUserDto {
  @IsNotEmpty({ message: 'emailOrmPhoneNumber field is required!' })
  @IsEmailOrPhone({
    message: 'Please enter a valid email address or phone number.',
  })
  emailOrPhoneNumber!: string;

  @IsNotEmpty({ message: 'firstName field is required!' })
  @IsString({ message: 'The value must be a string.' })
  @Length(5, 20, { message: "The value must be at least 5 characters long., The value must not exceed 20 characters." })
  firstName!: string;

  @IsNotEmpty({ message: 'lastName field is required!' })
  @IsString({ message: 'The value must be a string.' })
  @Length(5, 25, { message: "The value must be at least 10 characters long., The value must not exceed 50 characters." })
  lastName!: string;

  @IsNotEmpty({ message: 'message field is required!' })
  password!: string;

  @IsNotEmpty({ message: 'photo field is required!' })
  photo!: string;

  photo_list!: { id: string; src: string }[];
}


export class DeleteUserDto {
  @IsNotEmpty({ message: 'emailOrmPhoneNumber field is required!' })
  @IsEmailOrPhone({
    message: 'Please enter a valid email address or phone number.',
  })
  emailOrPhoneNumber!: string;
}

export class UpdateUserInformationDto {
  @IsNotEmpty({ message: 'emailOrmPhoneNumber field is required!' })
  @IsEmailOrPhone({
    message: 'Please enter a valid email address or phone number.',
  })
  emailOrPhoneNumber!: string;

  @IsNotEmpty({ message: 'message field is required!' })
  password!: string;

  @IsNotEmpty({ message: 'firstName field is required!' })
  @IsString({ message: 'The value must be a string.' })
  @Length(5, 20, { message: "The value must be at least 5 characters long., The value must not exceed 20 characters." })
  firstName!: string;

  @IsNotEmpty({ message: 'lastName field is required!' })
  @IsString({ message: 'The value must be a string.' })
  @Length(5, 25, { message: "The value must be at least 10 characters long., The value must not exceed 25 characters." })
  lastName!: string;
}

export class UpdateUserInformationParamDto {
  @IsUUID()
  UserId!: string
}

export class DeletePhotoFromGalleryDto {
  @IsUUID()
  UserId: string;

  @IsUUID()
  PhotoId: string
}

export class UpdateProfilePhotoDto extends DeletePhotoFromGalleryDto {}
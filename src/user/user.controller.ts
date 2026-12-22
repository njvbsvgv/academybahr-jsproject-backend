import { Body, Controller, Delete, Get, Param, Patch, Post, Put, UploadedFile, UseGuards, UseInterceptors } from '@nestjs/common';
import { UserService } from './user.service.js';
import { successHandler } from '../helper/success/successHandler.js';
import {
    DeletePhotoFromGalleryDto,
    DeleteUserDto,
    UpdateProfilePhotoDto,
    UpdateUserInformationDto,
    UpdateUserInformationParamDto
} from './dto/create-user.dto.js';
import { JwtAuthGuard } from '../authentication/gaurds/jwt-auth.guard.js';
import { RolesGuard } from '../roles/roles.guard.js';
import { Public, Roles } from '../roles/roles.decorator.js';
import { FileInterceptor } from '@nestjs/platform-express';
import { uploadImageOptions } from '../helper/upload/upload.js';

@Controller('user')
@UseGuards(JwtAuthGuard, RolesGuard)
export class UserController {
    constructor(
        private readonly userServices: UserService
    ) { }

    @Get("/list")
    @Roles("admin")
    async getAllUser() {
        const allUser = await this.userServices.getAllUser()
        return successHandler("get all user successfully✅", 200, { list: allUser, totalCount: allUser.length })
    }

    @Delete("/deleteUser")
    @Roles("admin")
    async deleteUserByEmailOrPhoneNumber(@Body() data: DeleteUserDto) {
        await this.userServices.deleteUserByEmailOrPhoneNumber(data.emailOrPhoneNumber)
        return successHandler("delete user successfully✅", 200)
    }

    @Put("/promoteUserToAdmin/:id")
    @Roles("admin")
    async promoteUserRoleToAdmin(@Param("id") id: string) {
        await this.userServices.promoteRoleToAdmin(id)
        return successHandler("promote user role to admin successfuully✅", 200)
    }

    @Delete("/deleteAdminRole/:id")
    @Roles("admin")
    async deleteAdminRole(@Param("id") id: string) {
        await this.userServices.deleteAdminRole(id)
        return successHandler("delete admin role successfully✅", 200)
    }

    @Put("/updateUserInformation/:UserId")
    @Roles("user")
    async updateUser(
        @Param() param: UpdateUserInformationParamDto,
        @Body() data: UpdateUserInformationDto,
    ) {
        const updateResult = await this.userServices.updateUserInformation(param.UserId, data)
        return successHandler("update user successfully✅", 200, updateResult)
    }

    @Post("/addPhotoInotGallery/:UserId")
    @UseInterceptors(
        FileInterceptor("photo", uploadImageOptions())
    )
    @Roles("user")
    async addPhotoIntoGallery(
        @Param() param: UpdateUserInformationParamDto,
        @UploadedFile() photo: Express.Multer.File
    ) {
        const updateResult = await this.userServices.addPhotoIntoGallery(param.UserId, photo)
        return successHandler("add photo successfully✅", 201, updateResult)
    }

    @Delete("/deletePhotoFromGallery/:UserId/:PhotoId")
    async deletePhotoFromGallery(
        @Param() param: DeletePhotoFromGalleryDto
    ) {
        const deleteResult = await this.userServices.deletePhotoFromGallery(param.UserId, param.PhotoId)
        return successHandler("delete photo successfully✅", 200, deleteResult)
    }

    @Patch("/updateProfilePhoto/:UserId/:PhotoId")
    async updateProfilePhoto (
        @Param() param: UpdateProfilePhotoDto
    ) {
        await this.userServices.updateUserProfilePhoto(param.UserId, param.PhotoId)
        return successHandler("update profile photo successfully✅", 200)
    }
}

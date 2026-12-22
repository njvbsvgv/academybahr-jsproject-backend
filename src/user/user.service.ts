import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from '../entitys/user.entity.js';
import { Repository } from 'typeorm';
import { errorResponse } from '../helper/error/errorResponse.js';
import { HashPasswordService } from '../helper/hash/hashPassword.js';
import { CreateFirstUser, CreateUserDto, UpdateUserInformationDto } from './dto/create-user.dto.js';
import { StorageService } from '../storage/storage.service.js';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly user_repository: Repository<UserEntity>,
    private readonly hashPasswordServices: HashPasswordService,
    private readonly storageService: StorageService
  ) { }

  async findUserByEmailOrPhoneNumber(emailOrPhoneNumber: string) {
    const findUser = await this.user_repository.findOne({ where: { emailOrPhoneNumber: emailOrPhoneNumber } })
    return findUser
  }

  async findUserById(id: string) {
    const user = await this.user_repository.findOne({ where: { id } })
    if (!user) return errorResponse("user is not found!")
    return user

  }

  async coparePasswordHandler(password: string, hashPassword: string) {
    const compare = await this.hashPasswordServices.coparePass(password, hashPassword)
    return compare
  }

  async createFirstUser(data: CreateFirstUser) {
    const findUser = await this.findUserByEmailOrPhoneNumber(data.emailOrPhoneNumber)
    if (!findUser) {
      const hashPass = await this.hashPasswordServices.hashHandler(data.password)
      const newUser = this.user_repository.create({ ...data, password: hashPass })
      return await this.user_repository.save(newUser)
    } else {
      return errorResponse("A user with this email address or phone number already exists.")
    }
  }

  async createUser(data: CreateUserDto) {
    const findUser = await this.findUserByEmailOrPhoneNumber(data.emailOrPhoneNumber)
    if (findUser) {
      return errorResponse("A user with this email address or phone number already exists.")
    } else {
      const hashPass = await this.hashPasswordServices.hashHandler(data.password)
      const newUser = this.user_repository.create({ ...data, password: hashPass })
      return await this.user_repository.save(newUser)
    }
  }

  async getAllUser() {
    const allUser = await this.user_repository.find()
    return allUser
  }

  async deleteUserByEmailOrPhoneNumber(emailOrPhoneNumber: string) {
    const findUser = await this.findUserByEmailOrPhoneNumber(emailOrPhoneNumber)

    if (!findUser) {
      return errorResponse("user is not found!")
    } else {
      findUser.photo_list.map(async photo => await this.storageService.deleteImage(photo.url))
      const deleteUserResult = await this.user_repository.delete({ emailOrPhoneNumber: emailOrPhoneNumber })
      if (!deleteUserResult.affected) {
        return errorResponse("internal server error!", 404)
      } else {
        return deleteUserResult.affected
      }
    }
  }

  async updateUserPassword(emailOrPhoneNumber: string, newPassword: string) {
    const findUser = await this.findUserByEmailOrPhoneNumber(emailOrPhoneNumber)

    const hashPassword = await this.hashPasswordServices.hashHandler(newPassword)
    const updateResult = await this.user_repository.update({ id: findUser?.id }, { password: hashPassword })

    if (!updateResult.affected) return errorResponse("internal server error!")

    return updateResult.affected
  }

  async updateUserInformation(userId: string, data: UpdateUserInformationDto) {
    const findUser = await this.findUserById(userId)
    // const newPhoto = findUser.photo == "" ? await this.storageService.uploadImage("users", photo) : findUser.photo
    const hashPass = await this.hashPasswordServices.hashHandler(data.password)
    const { password, ...findUserAllData } = findUser
    const { password: allDataPassword, ...allData } = data
    const updateResult = await this.user_repository.update({ id: userId }, { ...findUserAllData, ...allData, password: hashPass })
    if (!updateResult.affected) return errorResponse("internal server error!")
    const findUserUpdated = await this.findUserById(userId)
    return findUserUpdated
  }

  async addPhotoIntoGallery(id: string, photo: Express.Multer.File) {
    const findUser = await this.findUserById(id)
    if (findUser.photo_list.length == 4) return errorResponse("Maximum photo limit reached. You can upload up to 4 photos.")
    const newPhoto = await this.storageService.uploadImage("users", photo)
    const newPhotoData = { id: crypto.randomUUID(), url: newPhoto }
    findUser.photo_list = [...findUser.photo_list, newPhotoData]
    !findUser.photo ? findUser.photo = newPhoto : null
    const updateResult = await this.user_repository.update({ id }, findUser)
    if (!updateResult.affected) return errorResponse("No changes were made. The requested update could not be completed.")
    return findUser
  }

  async deletePhotoFromGallery(userId: string, photoId: string) {
    let findUser = await this.findUserById(userId)
    const findPhoto = findUser.photo_list.find(photo => photo.id == photoId)
    if (findUser.photo == findPhoto?.url) {
      findUser.photo = "null"
    }
    findUser.photo_list.map((photo) => this.storageService.deleteImage(photo.id == photoId ? photo.url : ""))
    const filterGallery = findUser.photo_list.filter(photo => photo.id != photoId)
    findUser = { ...findUser, photo_list: filterGallery }
    const updateResult = await this.user_repository.update({id: userId}, findUser)
    if (!updateResult.affected) return errorResponse("internal server error!")
    return findUser
  }

  async updateUserProfilePhoto (userId: string, photoId: string) {
    const findUser = await this.findUserById(userId)
    const findPhoto = findUser.photo_list.find((photo) => photo.id == photoId)
    const updateResult = await this.user_repository.update({id: userId}, {photo: findPhoto?.url})
    if (!updateResult.affected) return errorResponse("internal server error!")
  }

  async promoteRoleToAdmin(userId: string) {
    if (!userId || userId == ":id") {
      errorResponse("user id is wrong!")
    }
    const findUser = await this.findUserById(userId)
    if (findUser.role.includes("admin")) return errorResponse("This user already has the admin role!")
    const updateResult = await this.user_repository.update({ id: userId }, { role: [...findUser.role, "admin"] })
    if (!updateResult.affected) return errorResponse("update user role wrong!")
  }

  async deleteAdminRole(id: string) {
    const findUser = await this.findUserById(id);
    const updateRole = findUser.role.filter(
      (role) => role !== 'admin',
    );
    const deleteResult = await this.user_repository.update(
      { id },
      { role: updateRole },
    );
    if (!deleteResult.affected) {
      return errorResponse('User role update failed!');
    }
  }
}

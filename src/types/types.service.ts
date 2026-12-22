import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { TypeEntity } from '../entitys/type.entity.js';
import { In, Repository, UpdateResult } from 'typeorm';
import { CreateTypeDto, UpdateTypeDto } from './dto/create-type.dto.js';
import { errorResponse } from '../helper/error/errorResponse.js';
import { StorageService } from '../storage/storage.service.js';

@Injectable()
export class TypesService {
  constructor(
    @InjectRepository(TypeEntity)
    private readonly type_repository: Repository<TypeEntity>,
    private readonly storageServices: StorageService
  ) { }

  async findTypeByTitle(title: string) {
    const findResult = await this.type_repository.findOne({ where: { title: title.trim() } })
    return findResult
  }

  async findAllTypeByIds(typeIds: string[]) {
    const  types = await this.type_repository.find({
      where: {
        id: In(typeIds),
      },
    });
    const updateType = types.map(({id, title, imageUrl, description}) => ({id, title, imageUrl, description}))
    return updateType
  }

  async findTypeById(id: string) {
    const findType = await this.type_repository.findOne({ where: { id } })
    if (!findType) errorResponse("type is not found")
    return findType
  }

  async createType(data: CreateTypeDto, photo: Express.Multer.File) {
    const findType = await this.findTypeByTitle(data.title)
    if (findType) return errorResponse("This type with this title already exists.")
    const newImage = await this.storageServices.uploadImage("types", photo)
    const newType = this.type_repository.create({...data, imageUrl: newImage})
    return await this.type_repository.save(newType)
  }

  async getTypeList() {
    const list = await this.type_repository.find()
    return { list, totalCount: list.length }
  }

  async getSingleType(typeId: string) {
    const findType = this.findTypeById(typeId)

    if (!findType) return errorResponse("type is not found!")

    return findType
  }


  async deleteTypeById(id: string) {
    const findType = await this.findTypeById(id)

    if (!findType) return errorResponse("type is not found!")

    const deleteResult = await this.type_repository.delete({ id: id })

    if (!deleteResult.affected) errorResponse("internal server error!", 500)
  }

  async updateType (typeId: string, data: UpdateTypeDto, photoUrl: Express.Multer.File) {
    const findType = await this.findTypeById(typeId)
    let newPhoto: string = ""
    if (photoUrl) {

      findType?.imageUrl != "" ? await this.storageServices.deleteImage(findType?.imageUrl ?? "") : null
      newPhoto = await this.storageServices.uploadImage("types", photoUrl)
    }
    if (newPhoto != "") {
      data = {...data, photo: newPhoto}
    }
    const {photo, ...allData} = data
    const updateResult = await this.type_repository.update({id: typeId}, {...allData, imageUrl: data.photo})
    if (!updateResult.affected) return errorResponse("internal server error!")
    const findProductUpdated = await this.findTypeById(typeId)
    return findProductUpdated
  }
}

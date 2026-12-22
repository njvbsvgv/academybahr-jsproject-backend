import { Body, Controller, Delete, Get, Param, Post, Put, UploadedFile, UseGuards, UseInterceptors } from '@nestjs/common';
import { TypesService } from './types.service.js';
import { successHandler } from '../helper/success/successHandler.js';
import { CreateTypeDto, UpdateTypeDto, UpdateTypeParamDto } from './dto/create-type.dto.js';
import { Public, Roles } from '../roles/roles.decorator.js';
import { JwtAuthGuard } from '../authentication/gaurds/jwt-auth.guard.js';
import { RolesGuard } from '../roles/roles.guard.js';
import { FileInterceptor } from '@nestjs/platform-express';
import { uploadImageOptions } from '../helper/upload/upload.js';

@Controller('types')
@UseGuards(JwtAuthGuard, RolesGuard)
export class TypesController {
  constructor(private readonly typesService: TypesService) { }

  @Get("/list")
  @Public()
  async getTypeList() {
    const data = await this.typesService.getTypeList()
    return successHandler("Get Type List Successfully✅", 200, data)
  }

  @Post("/createType")
  @UseInterceptors(FileInterceptor('photo', uploadImageOptions()))
  @Roles("admin")
  async createNewType(
    @Body() data: CreateTypeDto,
    @UploadedFile() photo: Express.Multer.File,
  ) {
    const result = await this.typesService.createType(data, photo)
    return successHandler("Create A New Type Successfully✅", 201, result)
  }

  @Delete("/deleteType/:id")
  @Roles("admin")
  async deleteTypeById(@Param("id") id: string) {
    await this.typesService.deleteTypeById(id)
    return successHandler("delete type successfully✅", 200)
  }

  @Put("/update/:id")
  @UseInterceptors(FileInterceptor("photo", uploadImageOptions()))
  async updateType(
    @Param() param: UpdateTypeParamDto,
    @Body() data: UpdateTypeDto,
    @UploadedFile() photo: Express.Multer.File
  ) {
    const updateResult = await this.typesService.updateType(param.id, data, photo)
    return successHandler("update type successfully✅", 200, updateResult)
  }
}

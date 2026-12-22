import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Put,
  Query,
  UploadedFile,
  UseGuards,
  UseInterceptors
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { errorResponse } from '../helper/error/errorResponse.js';
import { successHandler } from '../helper/success/successHandler.js';
import { uploadImageOptions } from '../helper/upload/upload.js';
import {
  CreateProductDto, DeletePhotoFromGalleryDto, GetProductListDto,
  GetSingleProductDto, UpdateProductDto, UpdateProductDtoParam
} from './dto/product.js';
import { ProductsService } from './products.service.js';
import { JwtAuthGuard } from '../authentication/gaurds/jwt-auth.guard.js';
import { RolesGuard } from '../roles/roles.guard.js';
import { Public, Roles } from '../roles/roles.decorator.js';

@Controller('products')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ProductsController {
  constructor(
    private readonly productsService: ProductsService,
  ) { }

  @Post('createProduct')
  @Roles("admin")
  @UseInterceptors(
    FileInterceptor('photo', uploadImageOptions())
  )
  async createProduct(
    @Body() data: CreateProductDto,
    @UploadedFile() photo: Express.Multer.File,
  ) {
    if (!photo) {
      errorResponse("Product image is required")
    }
    const newProductData = await this.productsService.createProduct(data, photo)
    return successHandler("Create New Product Successfully✅", 201, newProductData)
  }

  @Get("/list")
  @Public()
  async getProducts(@Query() query: GetProductListDto) {
    const data = await this.productsService.getProductByFiltering(query)
    return successHandler("get products successfully✅", 200, data)
  }

  @Get("/single/:id")
  @Public()
  async getSingleProduct(@Param() { id }: GetSingleProductDto) {
    const singleData = await this.productsService.getProductById(id, "id")
    return successHandler("get single product successfully✅", 200, singleData)
  }

  @Delete("/delete/:id")
  @Roles("admin")
  async deleteProduct(@Param("id") id: string) {
    await this.productsService.deleteProduct(id)
    return successHandler("delete a product successfully✅", 200)
  }

  @Post("/addPhotoToGallery/:ProductId")
  @Roles("admin")
  @UseInterceptors(FileInterceptor("photo", uploadImageOptions()))
  async addPhotoToGallery(
    @Param("ProductId") ProductId: string,
    @UploadedFile() photo: Express.Multer.File
  ) {
    const uploadResult = await this.productsService.addPhotoToGallery(ProductId, photo)
    return successHandler("upload new photo successfully✅", 201, uploadResult)
  }

  @Delete("/deletePhotoFromGallery/:ProductId/:PhotoId")
  @Roles("admin")
  async deletePhotoFromGallery(
    @Param() data: DeletePhotoFromGalleryDto
  ) {
    // console.log("data ==>", data)
    await this.productsService.deletePhotoFromGallery(data.ProductId, data.PhotoId)
    return successHandler("delete photo successfully✅", 200)
  }

  @Patch("/selectPhotoFromGallery/:ProductId/:PhotoId")
  @Roles("admin")
  async updateProductPhoto(
    @Param() data: DeletePhotoFromGalleryDto
  ) {
    await this.productsService.selectPhotoFromGallery(data.ProductId, data.PhotoId)
    return successHandler("select photo successfullt✅", 200)
  }

  @Put("/update/:ProductId")
  @Roles("admin")
  async updateProduct(@Param() param: UpdateProductDtoParam, @Body() data: UpdateProductDto) {
    const productUpdated = await this.productsService.updateProduct(param.ProductId, data)
    return successHandler("update product successfully✅", 200, productUpdated)
  }
}
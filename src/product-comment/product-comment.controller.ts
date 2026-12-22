import { Body, Controller, Delete, Get, Param, Post, Put, UseGuards } from '@nestjs/common';
import { ProductCommentService } from './product-comment.service.js';
import {
  CreateProductCommentDto,
  CreateProductCommentParamsDto,
  DeleteProductCommentParamsDto,
  EditeProductCommentDto,
  EditeProductCommentParamsDto,
  getCommentListParamsDto,
  LikeAndDislikeProductCommentDto,
  LikeAndDisLikeProductCommentParamsDto
} from './dto/create-product-comment.dto.js';
import { successHandler } from '../helper/success/successHandler.js';
import { JwtAuthGuard } from '../authentication/gaurds/jwt-auth.guard.js';
import { RolesGuard } from '../roles/roles.guard.js';
import { Public, Roles } from '../roles/roles.decorator.js';

@Controller('productComment')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ProductCommentController {
  constructor(
    private readonly commentService: ProductCommentService
  ) { }

  @Post("/create/:ProductId/:UserId")
  @Roles("user", "admin")
  async createProduct(
    @Param() params: CreateProductCommentParamsDto,
    @Body() data: CreateProductCommentDto
  ) {
    await this.commentService.createComment(data, params)
    return successHandler("create a new comment for product successfully✅", 201)
  }

  @Get("/list/:ProductId")
  @Public()
  async getList(
    @Param() data: getCommentListParamsDto
  ) {
    const list = await this.commentService.getCommentList(data.ProductId)
    return successHandler("get comment list successfully✅", 200, { list, totalCount: list.length })
  }

  @Put("/updateComment/:ProductId/:UserId/:CommentId")
  @Roles("user", "admin")
  async editeCommentData(
    @Param() params: EditeProductCommentParamsDto,
    @Body() data: EditeProductCommentDto
  ) {
    await this.commentService.editeComment(data, params)
    return successHandler("edite comment successfully✅", 200)
  }

  @Delete("/deleteComment/:ProductId/:UserId/:CommentId")
  @Roles("user", "admin")
  async deleteComment(
    @Param() params: DeleteProductCommentParamsDto
  ) {
    await this.commentService.deleteComment(params)
    return successHandler("delete a comment successfully✅", 200)
  }

  @Post("/likeAndDislike/:ProductId/:UserId/:CommentId")
  @Roles("admin", "user")
  async likeAndDislikeHandler(
    @Param() params: LikeAndDisLikeProductCommentParamsDto,
    @Body() data: LikeAndDislikeProductCommentDto
  ) {
    await this.commentService.commentLikeAndDisikeHandler(data, params)
    return successHandler(data.check ? "like comment successfully✅" : "dislike comment successfully✅", 200)
  }
}

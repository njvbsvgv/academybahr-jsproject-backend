import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProductCommentDisLikeEntity, ProductCommentLikeEntity } from '../entitys/linke-dislike.entity.js';
import { ProductCommentEntity } from '../entitys/product-comment.entiry.js';
import {
  CreateProductCommentDto,
  CreateProductCommentParamsDto,
  DeleteProductCommentParamsDto,
  EditeProductCommentParamsDto,
  LikeAndDislikeProductCommentDto,
  LikeAndDisLikeProductCommentParamsDto,
} from './dto/create-product-comment.dto.js';
import { ProductsService } from '../products/products.service.js';
import { errorResponse } from '../helper/error/errorResponse.js';
import {
  createNewLikeOrDisLike,
  findCommentAndUpdate,
  findUserLikeOrDisLikeAndDelete,
  findUserLikeOrDislikeAndError
} from '../helper/like-dislike-helper/index.js';

@Injectable()
export class ProductCommentService {
  constructor(
    @InjectRepository(ProductCommentEntity)
    private readonly comment_repository: Repository<ProductCommentEntity>,

    @InjectRepository(ProductCommentLikeEntity)
    private readonly commentLike_repository: Repository<ProductCommentLikeEntity>,

    @InjectRepository(ProductCommentDisLikeEntity)
    private readonly commentDisLike_repository: Repository<ProductCommentDisLikeEntity>,


    private readonly productService: ProductsService
  ) { }

  async findCommentByUserIdOrProductId(productId: string, userId: string) {
    const findData = await this.comment_repository.find({ where: { product_id: productId, user_id: userId } })
    return findData
  }

  async getCommentList(productId: string) {
    const list = await this.comment_repository.find({ where: { product_id: productId } })
    return list
  }

  async createComment(data: CreateProductCommentDto, param: CreateProductCommentParamsDto) {
    await this.productService.getProductById(param.ProductId, "ProductId")

    const findComment = await this.findCommentByUserIdOrProductId(param.ProductId, param.UserId)

    if (findComment.length == 2) {
      return errorResponse("You can submit a maximum of 2 comments per product!")
    }

    const newComment = this.comment_repository.create({ ...data, product_id: param.ProductId, user_id: param.UserId, dislikeCount: 0, likeCount: 0 })
    await this.comment_repository.save(newComment)
  }

  async editeComment(data: CreateProductCommentDto, param: EditeProductCommentParamsDto) {
    const findComment = await this.comment_repository.findOne({ where: { id: param.CommentId, product_id: param.ProductId, user_id: param.UserId } })

    if (!findComment) return errorResponse("This comment does not belong to you.")

    const updateResult = await this.comment_repository.update(
      { id: param.CommentId, product_id: param.ProductId, user_id: param.UserId },
      data
    )

    if (!updateResult.affected) return errorResponse("internal server error!")
  }

  async deleteComment(params: DeleteProductCommentParamsDto) {
    const findComment = await this.comment_repository.findOne({ where: { id: params.CommentId, product_id: params.ProductId, user_id: params.UserId } })

    if (!findComment) return errorResponse("This comment does not belong to you.")

    const deleteResult = await this.comment_repository.delete({ product_id: params.ProductId, id: params.CommentId, user_id: params.UserId })

    if (!deleteResult.affected) return errorResponse("internal server error!")
  }

  async commentLikeAndDisikeHandler(data: LikeAndDislikeProductCommentDto, params: LikeAndDisLikeProductCommentParamsDto) {
    if (data.check) {
      await findUserLikeOrDislikeAndError(this.commentLike_repository, params, "You have already liked this comment.")

      await findUserLikeOrDisLikeAndDelete(this.commentDisLike_repository, params, "error in deleteResult action!")

      const {totalLike, totalDisLike} = await createNewLikeOrDisLike({
        commentLikeEntity: this.commentLike_repository,
        commentDisLikeEntity: this.commentDisLike_repository,
        location: "like",
        params:  params
      })

      await findCommentAndUpdate({
        commentEntity: this.comment_repository,
        params: params,
        data: {
          totalLike,
          totalDisLike
        }
      })
    }
    else {
      await findUserLikeOrDislikeAndError(this.commentDisLike_repository, params, "You have already disLiked this comment.")

      await findUserLikeOrDisLikeAndDelete(this.commentLike_repository, params, "error in deleteResult action!")

      const {totalLike, totalDisLike} = await createNewLikeOrDisLike({
        commentLikeEntity: this.commentLike_repository,
        commentDisLikeEntity: this.commentDisLike_repository,
        location: "dislike",
        params:  params
      })

      await findCommentAndUpdate({
        commentEntity: this.comment_repository,
        params: params,
        data: {
          totalLike,
          totalDisLike
        }
      })
    }
  }
}

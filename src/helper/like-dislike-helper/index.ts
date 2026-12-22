import { Repository } from "typeorm";
import { ProductCommentDisLikeEntity, ProductCommentLikeEntity } from "../../entitys/linke-dislike.entity.js";
import { LikeAndDisLikeProductCommentParamsDto } from "../../product-comment/dto/create-product-comment.dto.js";
import { errorResponse } from "../error/errorResponse.js";
import { ProductCommentEntity } from "../../entitys/product-comment.entiry.js";

type EntityType = Repository<ProductCommentLikeEntity | ProductCommentDisLikeEntity>
type ParamsType = LikeAndDisLikeProductCommentParamsDto

export const findUserLikeOrDislikeAndError = async (
    entity: EntityType,
    params: ParamsType,
    errorMessage: string
): Promise<void> => {
    const findUserLike = await entity.findOne({ where: { comment_id: params.CommentId, user_id: params.UserId } })

    if (findUserLike) errorResponse(errorMessage)
}


export const findUserLikeOrDisLikeAndDelete = async (
    entity: EntityType,
    params: ParamsType,
    errorMessage: string
): Promise<void> => {

    const findComment = await entity.findOne({where: { comment_id: params.CommentId, user_id: params.UserId }})

    if (findComment) {
        const deleteResult = await entity.delete({ comment_id: params.CommentId, user_id: params.UserId })
        if (!deleteResult.affected) return errorResponse(errorMessage)
    }
}


export const createNewLikeOrDisLike = async (
    {
        commentLikeEntity,
        commentDisLikeEntity,
        location,
        params
    }: {
        commentLikeEntity: Repository<ProductCommentLikeEntity>,
        commentDisLikeEntity: Repository<ProductCommentDisLikeEntity>,
        location: "like" | "dislike",
        params: ParamsType
    }
): Promise<{ totalLike: number, totalDisLike: number }> => {
    const newLike = location == "like" ? commentLikeEntity.create({ user_id: params.UserId, comment_id: params.CommentId }) :
        commentDisLikeEntity.create({ user_id: params.UserId, comment_id: params.CommentId })
    location === "like" ? await commentLikeEntity.save(newLike) : await commentDisLikeEntity.save(newLike)

    const [getTotalLike, getTotalDisLike] = await Promise.all([
        commentLikeEntity.count({
            where: { comment_id: params.CommentId }
        }),
        commentDisLikeEntity.count({
            where: { comment_id: params.CommentId }
        })
    ])

    return {
        totalLike: getTotalLike,
        totalDisLike: getTotalDisLike
    }
}

export const findCommentAndUpdate = async (
    { commentEntity, params, data }: {
        commentEntity: Repository<ProductCommentEntity>,
        params: ParamsType,
        data: {
            totalLike: number,
            totalDisLike: number
        }
    }
): Promise<void> => {

    const updateResult = await commentEntity.update(
        { id: params.CommentId, product_id: params.ProductId },
        { likeCount: data.totalLike, dislikeCount: data.totalDisLike }
    )
    if (!updateResult.affected) return errorResponse("update likeCount error!")
}
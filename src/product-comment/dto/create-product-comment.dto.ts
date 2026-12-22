import { IsBoolean, IsNotEmpty, IsUUID } from "class-validator";

export class CreateProductCommentDto {
    @IsNotEmpty({message: "title field require!"})
    title: string

    @IsNotEmpty({message: "caption field is required!"})
    caption: string
}

export class getCommentListParamsDto {
    @IsUUID()
    ProductId!: string
}

export class CreateProductCommentParamsDto {
    @IsUUID()
    ProductId: string;

    @IsUUID()
    UserId: string
}


export class EditeProductCommentParamsDto {
    @IsUUID()
    ProductId: string;

    @IsUUID()
    UserId: string

    @IsUUID()
    CommentId!: string
}

export class DeleteProductCommentParamsDto extends EditeProductCommentParamsDto {}

export class EditeProductCommentDto extends CreateProductCommentDto {}

export class LikeAndDisLikeProductCommentParamsDto extends EditeProductCommentParamsDto {}

export class LikeAndDislikeProductCommentDto {
    @IsBoolean()
    check: boolean
}
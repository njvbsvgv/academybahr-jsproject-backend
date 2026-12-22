import { Column, Entity, PrimaryGeneratedColumn, Unique } from "typeorm";

@Entity("ProductCommentLike")
@Unique(["comment_id", "user_id"])
export class ProductCommentLikeEntity {
    @PrimaryGeneratedColumn("uuid")
    id!: string;

    @Column({ type: "uuid" })
    comment_id!: string;

    @Column({ type: "uuid" })
    user_id!: string;
}


@Entity("ProductCommentDisLike")
@Unique(["comment_id", "user_id"])
export class ProductCommentDisLikeEntity {
    @PrimaryGeneratedColumn("uuid")
    id!: string;

    @Column({ type: "uuid" })
    comment_id!: string;

    @Column({ type: "uuid" })
    user_id!: string;
}
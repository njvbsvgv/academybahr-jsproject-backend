import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("ProductComment")
export class ProductCommentEntity {
    @PrimaryGeneratedColumn("uuid")
    id!: string;

    @Column({ type: "uuid" })
    product_id!: string;

    @Column({ type: "uuid" })
    user_id!: string;

    @Column()
    title!: string;

    @Column()
    caption!: string;

    @Column({ default: 0 })
    likeCount!: number

    @Column({default: 0})
    dislikeCount!: number
}
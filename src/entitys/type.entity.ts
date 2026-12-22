import { Column, Entity, ManyToMany, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { ProductEntity } from "./product.entity.js";

@Entity("Type")
export class TypeEntity {
    @PrimaryGeneratedColumn("uuid")
    id!: string

    @Column({ default: "" })
    imageUrl!: string

    @Column({ nullable: false })
    title!: string

    @Column({ nullable: false })
    description!: string

    @ManyToMany(() => ProductEntity, (product) => product.types)
    products!: ProductEntity[];
}
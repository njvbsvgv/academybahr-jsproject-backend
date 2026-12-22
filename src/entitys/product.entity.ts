import { Column, Entity, JoinTable, ManyToMany, OneToOne } from "typeorm";
import { PrimaryGeneratedColumn } from "typeorm/browser";
import { TypeEntity } from "./type.entity.js";
import { CartEntity } from "./cart.entity.js";

@Entity("Product")
export class ProductEntity {
    @PrimaryGeneratedColumn("uuid")
    id!: string

    @Column({ nullable: false })
    title!: string

    @Column({ nullable: false })
    description!: string

    @Column({ default: "" })
    photo!: string

    @Column({ type: "jsonb", default: () => "'[]'::json" })
    photo_list!: {
        id: string
        url: string
    }[]

    @Column({ nullable: false })
    price!: number

    @Column({ nullable: false })
    stock_quantity!: number

    @ManyToMany(() => TypeEntity, (type) => type.products)
    @JoinTable()
    types!: TypeEntity[];

    @ManyToMany(() => CartEntity, (cart) => cart.product)
    cart!: CartEntity[]
}
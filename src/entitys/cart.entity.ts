import { Entity, JoinColumn, JoinTable, ManyToMany, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import type {Relation} from "typeorm"
import { CustomerEntity } from "./customer.entity.js";
import { ProductEntity } from "./product.entity.js";

@Entity("Cart")
export class CartEntity {
    @PrimaryGeneratedColumn("uuid")
    id!: string

    @OneToOne(() => CustomerEntity, (customer) => customer.cart)
    @JoinColumn()
    customer!: Relation<CustomerEntity>

    @ManyToMany(() => ProductEntity, (product) => product.cart)
    @JoinTable()
    product!: ProductEntity[]
}
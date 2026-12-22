import { Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import type { Relation } from "typeorm";
import { UserEntity } from "./user.entity.js";
import { CartEntity } from "./cart.entity.js";

@Entity("Customer")
export class CustomerEntity {
    @PrimaryGeneratedColumn("uuid")
    id!: string

    @OneToOne(() => UserEntity, (user) => user.customer)
    @JoinColumn()
    user!: Relation<UserEntity>

    @OneToOne(() => CartEntity, (cart) => cart.customer)
    @JoinColumn()
    cart!: Relation<CartEntity>
}
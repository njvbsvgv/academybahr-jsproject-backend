import type { Relation } from 'typeorm';
import {
  Column,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { CustomerEntity } from './customer.entity.js';

@Entity('User')
export class UserEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ unique: true })
  emailOrPhoneNumber!: string;

  @Column({ default: '' })
  firstName!: string;

  @Column({ nullable: false })
  password!: string

  @Column({ default: '' })
  lastName!: string;

  @Column({ default: '' })
  fullName!: string;

  @Column({ default: null })
  photo!: string;

  @Column({ type: "jsonb", default: [] })
  photo_list!: {
    id: string,
    url: string
  }[]

  @Column({ type: "jsonb", default: ["user"] })
  role!: string[]

  @OneToOne(() => CustomerEntity, (customer) => customer.user)
  @JoinColumn()
  customer!: Relation<CustomerEntity>;
}

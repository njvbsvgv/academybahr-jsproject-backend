import {
    IsNotEmpty,
    IsString,
    IsNumber,
    IsOptional,
    IsUrl,
    IsUUID,
    Min,
    MaxLength,
    MinLength
} from "class-validator";
import { Type } from 'class-transformer';
import { OmitType } from "@nestjs/mapped-types";

export class CreateProductDto {
    @IsNotEmpty({ message: "title field is required!" })
    @IsString({ message: "title must be a string!" })
    @MinLength(3, { message: "title must be at least 3 characters!" })
    @MaxLength(100, { message: "title must be at most 100 characters!" })
    title!: string;

    @IsNotEmpty({ message: "description field is required!" })
    @IsString({ message: "description must be a string!" })
    @MinLength(10, { message: "description must be at least 10 characters!" })
    description!: string;

    @IsOptional()
    @IsUrl({}, { message: "photo must be a valid URL!" })
    photo?: string;

    @IsNotEmpty({ message: "price field is required!" })
    // @IsNumber(
    //     { maxDecimalPlaces: 2 },
    //     { message: "price must be a valid number!" }
    // )
    // @Min(10000, { message: "price must be greater than zero!" })
    price!: number;

    @IsNotEmpty({ message: "stock_quantity field is required!" })
    // @IsNumber({}, { message: "stock_quantity must be a number!" })
    // @Min(0, { message: "stock_quantity cannot be negative!" })
    stock_quantity!: number;

    @IsNotEmpty({ message: "typeId field is required!" })
    // @IsUUID("4", { message: "typeId must be a valid UUID!" })
    typeId!: string;
}


export class GetProductListDto {
  @IsOptional()
  @IsString()
  @MinLength(1)
  title?: string;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  RowsOfPage?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  PageNumber?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  MinPrice?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  MaxPrice?: number;
}

export class GetSingleProductDto {
    @IsNotEmpty({message: "id param is required!"})
    id!: string
}

export class AddPhotoToGalleryDto {}

export class DeletePhotoFromGalleryDto {
    @IsUUID()
    ProductId!: string
    @IsUUID()
    PhotoId!: string
}

export class UpdateProductDto extends OmitType(
    CreateProductDto,
    ["photo"] as const
) {}

export class UpdateProductDtoParam {
    @IsUUID()
    ProductId!: string
}
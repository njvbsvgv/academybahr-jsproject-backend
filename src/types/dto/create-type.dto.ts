import { IsNotEmpty, IsOptional, IsString, IsUrl, IsUUID } from "class-validator";

export class CreateTypeDto {
    @IsOptional()
    @IsUrl({}, { message: "photo must be a valid URL!" })
    photo!: string

    @IsNotEmpty({ message: "title field is required!" })
    @IsString({ message: "title field is required!" })
    title!: string

    @IsNotEmpty({ message: "title field is required!" })
    @IsString({ message: "title field is required!" })
    description!: string
}


export class UpdateTypeDto extends CreateTypeDto {}

export class UpdateTypeParamDto {
    @IsUUID()
    id!: string
}
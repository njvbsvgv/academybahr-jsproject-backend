import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProductEntity } from '../entitys/product.entity.js';
import { errorResponse } from '../helper/error/errorResponse.js';
import { normalizeTypeIds } from '../helper/normalize/normalize-array.helper.js';
import { createPagination } from '../helper/query/pagination.helper.js';
import { StorageService } from '../storage/storage.service.js';
import { TypesService } from '../types/types.service.js';
import { CreateProductDto, GetProductListDto, UpdateProductDto } from './dto/product.js';

@Injectable()
export class ProductsService {
    constructor(
        @InjectRepository(ProductEntity)
        private readonly product_repository: Repository<ProductEntity>,
        private readonly storageServices: StorageService,
        private readonly typeServices: TypesService,
    ) { }

    async createProduct(data: CreateProductDto, image: Express.Multer.File) {
        const imageUrl = await this.storageServices.uploadImage("products", image)
        const newGallery = [{ id: crypto.randomUUID(), url: imageUrl }]
        data = { ...data, photo: imageUrl, price: Number(data.price) }
        const typeIds = normalizeTypeIds(data.typeId)
        const types = await this.typeServices.findAllTypeByIds(typeIds)
        const newProduct = this.product_repository.create({ ...data, types: types, photo_list: newGallery })
        return await this.product_repository.save(newProduct)
    }

    async getProductById(id: string, key: string) {
        console.log("id ==>", `:${id}`)
        // if (!id || id == key) {
        //     errorResponse("id param is required!")
        // }
        const product = await this.product_repository.findOne({ where: { id }, relations: { types: true } })
        if (!product) return errorResponse("the product is not found!")
        return product
    }

    async getProductByFiltering(queryParams: GetProductListDto) {
        const {
            title,
            RowsOfPage,
            PageNumber,
            MinPrice,
            MaxPrice,
        } = queryParams;

        // Validate price range
        if (
            MinPrice !== undefined &&
            MaxPrice !== undefined &&
            MinPrice > MaxPrice
        ) {
            throw new BadRequestException(
                'minPrice cannot be greater than maxPrice',
            );
        }

        const queryBuilder = this.product_repository
            .createQueryBuilder('product')
            .leftJoinAndSelect('product.types', 'type');

        // Filter by title
        if (title?.trim()) {
            queryBuilder.andWhere(
                'product.title ILIKE :title',
                { title: `%${title.trim()}%` },
            );
        }

        // Filter by minimum price
        if (MinPrice !== undefined) {
            queryBuilder.andWhere(
                'product.price >= :minPrice',
                { minPrice: MinPrice },
            );
        }

        // Filter by maximum price
        if (MaxPrice !== undefined) {
            queryBuilder.andWhere(
                'product.price <= :maxPrice',
                { maxPrice: MaxPrice },
            );
        }

        // Pagination
        const isPaginationActive =
            RowsOfPage !== undefined || PageNumber !== undefined;

        const limit = RowsOfPage ?? 10;
        const page = PageNumber ?? 1;

        if (isPaginationActive) {
            queryBuilder
                .take(limit)
                .skip((page - 1) * limit);
        }

        // Sorting
        queryBuilder.orderBy('product.id', 'DESC');

        const [list, totalCount] =
            await queryBuilder.getManyAndCount();

        return {
            list,
            totalCount,
            ...(isPaginationActive && {
                pagination: createPagination(
                    totalCount,
                    page,
                    limit,
                ),
            }),
        };
    }

    async deleteProduct(id: string) {
        const findProduct = await this.getProductById(id, "id")
        const isGallery = findProduct.photo_list.length > 0 ? true : false
        if (isGallery) {
            findProduct.photo_list.map(async (image) => await this.storageServices.deleteImage(image.url))
        }
        await this.storageServices.deleteImage(findProduct.photo)
        const deleteResult = await this.product_repository.delete({ id })
        if (!deleteResult.affected) return errorResponse("internal server error!")
        return deleteResult.affected
    }

    async findPhotoFromGallery(productId: string, photoId: string) {
        const findProduct = await this.getProductById(productId, "id")
        const findPhoto = findProduct.photo_list.find(image => image.id == photoId)
        const findPhotoIndex = findProduct.photo_list.findIndex(photo => photo.id == photoId)
        if (!findPhoto) errorResponse("the photo is not found!")
        return { findProduct, findPhoto, findPhotoIndex }
    }

    async addPhotoToGallery(productId: string, image: Express.Multer.File) {
        const findProduct = await this.getProductById(productId, "ProductId")
        if (findProduct.photo_list.length == 4) {
            errorResponse("You have reached the maximum limit of 4 photos in the gallery.!")
        }
        const newPhoto = await this.storageServices.uploadImage("products", image)
        const newPhotoData = { id: crypto.randomUUID(), url: newPhoto }
        const updateResult = await this.product_repository.update({ id: productId }, { photo_list: [...findProduct.photo_list, newPhotoData] })
        if (!updateResult.affected) errorResponse("internal server error")
        return newPhotoData
    }

    async deletePhotoFromGallery(productId: string, photoId: string) {
        const { findProduct } = await this.findPhotoFromGallery(productId, photoId)
        const filterPhoto = findProduct.photo_list.filter(image => image.id != photoId)
        const updateResult = await this.product_repository.update({ id: productId }, { photo_list: filterPhoto })
        if (!updateResult.affected) return errorResponse("internal server error!")
    }

    async selectPhotoFromGallery(productId: string, photoId: string) {
        const { findPhoto, findPhotoIndex } = await this.findPhotoFromGallery(productId, photoId)
        const updateResult = await this.product_repository.update({ id: productId }, { photo: findPhoto?.url })
        if (!updateResult.affected) errorResponse("internal server error!")
    }

    async updateProduct(productId: string, data: UpdateProductDto) {
        await this.getProductById(productId, 'ProductId');

        const { typeId, ...productData } = data;

        if (Object.keys(productData).length > 0) {
            await this.product_repository.update(
                { id: productId },
                productData,
            );
        }

        if (typeId !== undefined) {
            const typeIds = normalizeTypeIds(typeId);

            const types = await this.typeServices.findAllTypeByIds(typeIds);

            if (types.length !== typeIds.length) {
                throw new NotFoundException('Some types were not found');
            }

            const currentProduct = await this.product_repository.findOne({
                where: { id: productId },
                relations: {
                    types: true,
                },
            });

            await this.product_repository
                .createQueryBuilder()
                .relation(ProductEntity, 'types')
                .of(productId)
                .addAndRemove(
                    types.map(type => type.id),
                    currentProduct!.types.map(type => type.id),
                );
        }

        return await this.getProductById(productId, 'ProductId');
    }
}

import {
    Injectable,
    InternalServerErrorException,
} from '@nestjs/common';

import { ConfigService } from '@nestjs/config';

import {
    S3Client,
    PutObjectCommand,
    DeleteObjectCommand,
} from '@aws-sdk/client-s3';

import { randomUUID } from 'crypto';

@Injectable()
export class StorageService {
    private readonly s3: S3Client;
    private readonly bucket: string;
    private readonly publicUrl: string;

    constructor(private readonly configService: ConfigService) {
        this.bucket = this.configService.getOrThrow<string>(
            'ARVAN_BUCKET_NAME',
        );

        this.publicUrl = this.configService.getOrThrow<string>(
            'ARVAN_PUBLIC_URL',
        );

        this.s3 = new S3Client({
            region: this.configService.getOrThrow<string>(
                'ARVAN_REGION',
            ),
            endpoint: this.configService.getOrThrow<string>(
                'ARVAN_ENDPOINT',
            ),
            forcePathStyle: true,
            credentials: {
                accessKeyId: this.configService.getOrThrow<string>(
                    'ARVAN_ACCESS_KEY',
                ),
                secretAccessKey: this.configService.getOrThrow<string>(
                    'ARVAN_SECRET_KEY',
                ),
            },
        });
    }

    async uploadImage(
        fileStorageName: string,
        file: Express.Multer.File,
    ): Promise<string> {
        try {
            const extensionMap: Record<string, string> = {
                'image/jpeg': 'jpg',
                'image/png': 'png',
                'image/webp': 'webp',
            };

            const extension = extensionMap[file.mimetype];

            if (!extension || !file.buffer) {
                throw new Error('Invalid image file');
            }

            const key = `${fileStorageName}/${randomUUID()}.${extension}`;

            await this.s3.send(
                new PutObjectCommand({
                    Bucket: this.bucket,
                    Key: key,
                    Body: file.buffer,
                    ContentType: file.mimetype,
                }),
            );

            return `${this.publicUrl}/${key}`;
        } catch (error) {
            console.error('Storage upload error:', error);

            throw new InternalServerErrorException(
                'Image upload failed',
            );
        }
    }

    async deleteImage(imageUrl: string): Promise<void> {
        try {
            const publicUrl = this.publicUrl.replace(/\/$/, '');

            if (!imageUrl.startsWith(`${publicUrl}/`)) {
                throw new Error('Invalid image URL');
            }

            const key = imageUrl.slice(publicUrl.length + 1);

            await this.s3.send(
                new DeleteObjectCommand({
                    Bucket: this.bucket,
                    Key: key,
                }),
            );
        } catch (error) {
            console.error('Storage delete error:', error);

            throw new InternalServerErrorException(
                'Image deletion failed',
            );
        }
    }
}

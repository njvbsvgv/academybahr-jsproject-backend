import { BadRequestException } from '@nestjs/common';
import { MulterOptions } from '@nestjs/platform-express/multer/interfaces/multer-options.interface';
import { diskStorage } from 'multer';
import { mkdirSync } from 'node:fs';
import { extname, resolve } from 'node:path';
import { randomUUID } from 'node:crypto';
import { memoryStorage } from 'multer';

export type FileType = 'image' | 'video' | 'voice';

interface FileUploadOptions {
  storage: string;
  type: FileType;
  maxSize?: number;
}

const FILE_TYPES: Record<FileType, string[]> = {
  image: [
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/gif',
    'image/avif',
  ],

  video: [
    'video/mp4',
    'video/mpeg',
    'video/quicktime',
    'video/webm',
  ],

  voice: [
    'audio/mpeg',
    'audio/wav',
    'audio/x-wav',
    'audio/ogg',
    'audio/webm',
    'audio/mp4',
    'audio/aac',
  ],
};

const DEFAULT_MAX_SIZE: Record<FileType, number> = {
  image: 10 * 1024 * 1024,
  video: 100 * 1024 * 1024,
  voice: 20 * 1024 * 1024,
};

const MIME_EXTENSIONS: Record<string, string> = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'image/gif': '.gif',
  'image/avif': '.avif',

  'video/mp4': '.mp4',
  'video/mpeg': '.mpeg',
  'video/quicktime': '.mov',
  'video/webm': '.webm',

  'audio/mpeg': '.mp3',
  'audio/wav': '.wav',
  'audio/x-wav': '.wav',
  'audio/ogg': '.ogg',
  'audio/webm': '.webm',
  'audio/mp4': '.m4a',
  'audio/aac': '.aac',
};

export function fileUploadHelper(
  options: FileUploadOptions,
): MulterOptions {

  const { storage, type } = options;

  const destination = resolve(process.cwd(), storage);

  const allowedMimeTypes = FILE_TYPES[type];

  const maxSize = options.maxSize ?? DEFAULT_MAX_SIZE[type];

  return {
    storage: diskStorage({

      destination: (_req, _file, callback) => {
        try {
          mkdirSync(destination, { recursive: true });
          callback(null, destination);
        } catch {
          callback(
            new Error('Unable to create upload directory'),
            destination,
          );
        }
      },

      filename: (_req, file, callback) => {
        const extension =
          MIME_EXTENSIONS[file.mimetype] ?? extname(file.originalname);

        callback(null, `${randomUUID()}${extension}`);
      },

    }),

    limits: {
      fileSize: maxSize,
      files: 1,
    },

    fileFilter: (_req, file, callback) => {

      if (!allowedMimeTypes.includes(file.mimetype)) {
        return callback(
          new BadRequestException(
            `Invalid file type. Expected ${type}`,
          ),
          false,
        );
      }

      callback(null, true);
    },
  };
}

export function uploadImageOptions(): MulterOptions {
  return {
    storage: memoryStorage(),
    limits: {
      fileSize: 10 * 1024 * 1024,
    },
    fileFilter: (req, file, callback) => {
      if (!file.mimetype.startsWith('image/')) {
        return callback(
          new BadRequestException('Only image files are allowed'),
          false,
        );
      }

      callback(null, true);
    },
  };
}
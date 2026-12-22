// export const errorResponse = (responseModel: any, message: string) => {
//   return new responseModel(message);
// };

import { BadRequestException } from "@nestjs/common";


export const errorResponse = (message: string, statusCode?: number) => {
  throw new BadRequestException(message, {cause: statusCode ? String(statusCode) : "400"});
};

export const successHandler = (message: string, statusCode: number, data?: any) => {
    return data ? { message, statusCode, data: data } : { message, statusCode }
}
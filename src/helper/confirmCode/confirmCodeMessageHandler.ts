import { errorResponse } from "../error/errorResponse.js"

export const confirmCodeMessageHandler = (message: "success" | "error" | "expired", successHandler: () => any) => {
    if (message == "success") {
        return successHandler()
    }
    else if (message == "error") {
        return errorResponse("The verification code is incorrect........")
    }
    else {
        return errorResponse("The verification time code has expired.")
    }
}
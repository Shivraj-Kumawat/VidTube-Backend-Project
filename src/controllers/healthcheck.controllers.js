import {ApiError} from "../utils/ApiError.js"
import {ApiResponse} from "../utils/ApiResponse.js"
import {asyncHandler} from "../utils/asyncHandler.js"


const healthcheck = asyncHandler(async (req, res) => {
    const response = new ApiResponse(200, { message: "Server is running successfully" }, "Health check passed")
    return res.status(response.statusCode).json(response)
})

export {
    healthcheck
    }
    

import { User } from "../models/user.model.js";
import { ApiError } from "../utils/AipError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import jwt from "jsonwebtoken"

export const verifyJWT = asyncHandler(async(req, res, next)=>{
 
    try {
            const Token = req.cookie?.accessToken || req.header(Authorization)?.replace("Bearer","")
        
            if (!Token) {
                throw new ApiError(401,"unAuthorized request");
                
            }
            const decodedToken = jwt.verify(Token, process.env.ACCESS_TOKEN_SECRET)

            const user = await User.findById(decodedToken?._id).select("-password -refreshToken")

            if (!user) {
                throw new ApiError(402,"Invalid Access Token");
                
            }
            req
            .user = user;
            next()

    } catch (error) {
        throw new ApiError(402,error?.message || "Invalid Access all Token");
        
    }})

const asyncHandler = (reqeestHandler) =>{
    return (req, res, next)=>{
        Promise.resolve(reqeestHandler(req, res, next)).catch((error)=>next(error))
    }
}

export {asyncHandler}
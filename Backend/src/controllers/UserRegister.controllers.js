import {asyncHandler} from '../utils/asyncHandler.js'
import {User} from '../models/user.models.js'
import {ApiError} from '../utils/CustomError.js'
import {ApiResponse} from '../utils/CustomResponse.js'
import {uploadOnCloundinary} from '../utils/cloudinary.js'

const userRegister = asyncHandler(async (req, res) =>
{
    console.log("req.body is:", req.body);
    console.log("req.files is:", req.files);
    
    
    

    const {userName, email, password, fullName} = req.body


    const localAvatarPath = req.files?.avatar[0]?.path
    let localCoverImagePath = '';

    if(req.files && Array.isArray(req.files.coverImage) )
    {
        localCoverImagePath = req.files.coverImage[0].path
    }


    if(

        [userName, email, password, fullName].some(field => field?.trim() === "")
    )
    {

        throw new ApiError(400, 'All fields are required')
    }

    
    const registeredUser = await User.findOne(
    {
        $or: [{email}, {userName}]
    }
    )


    if(registeredUser)
    {
        throw new ApiError(400, "User with this name or email already existed")
    }


    if(!localAvatarPath) 
    {
        throw new ApiError(400, 'Avatar is required field')
    }


    const cloudinaryAvatar = await uploadOnCloundinary(localAvatarPath)
    let cloudinaryCoverImage = null

    if(!cloudinaryAvatar)
    {
        throw new ApiError(500, 'Failed to upload image please try again')
    }

    if(localCoverImagePath)
    {
        const uploadedCoverImage = await uploadOnCloundinary(localCoverImagePath)

        if(!uploadedCoverImage)
        {
            throw new ApiError(500, "Fialed to upload cover image please try again")
        }
        
        cloudinaryCoverImage = uploadedCoverImage
    }


    const newRegisteredUser = await User.create(
    {
        avatar: cloudinaryAvatar.url,
        coverImage: cloudinaryCoverImage?.url || '',
        email,
        fullName,
        password,
        userName,
    }
    )


    const newCreatedUser = await User.findOne(newRegisteredUser._id).select("-password -refreshToken")


    if(!newCreatedUser)
    {
        throw new ApiError(500, "Failed to register please try again")
    }



    res.status(201)
    .json(
        new ApiResponse(200, "Successfully registered user", newCreatedUser)
    )



})

export {userRegister}
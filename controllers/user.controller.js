let userCollection = require('../models/user.model');
let asyncHandler = require('express-async-handler');
const ErrorHandler = require('../utils/errorHandler.utils');
const generateJWTToken = require('../utils/jwt.utils');
const blogCollection = require('../models/blog.model');

const registerUser = asyncHandler(async(req,res)=>{
    let {name,email,password} =  req.body;
    let newUser = await userCollection.create({
        name,
        email,
        password
    });
    res.status(200).json({
        success:true,
        message:"User regsitered successfully...",
        newUser
    })
});

const loginUser = asyncHandler(async(req,res)=>{
    let {email,password} = req.body;
    let user = await userCollection.findOne({email});
    // console.log(user);
    if(!user) throw new ErrorHandler('user not found',404);
    const isMatched = await user.comparePassword(password);
    // console.log(isMatched);
    const token = generateJWTToken(user._id);
    res.cookie("myCookie",token,{
        httpOnly:true,
        maxAge:1*60*60*1000
    })
    res.status(200).json({
        success:true,
        message:'User LoggedIn Successfully...'
    })
});
const logoutUser = asyncHandler(async(req,res)=>{
    res.clearCookie('myCookie');
    res.status(200).json({
        success:true,
        message:'User logged out successfully...'
    })
});
const userProfile = asyncHandler(async(req,res)=>{
    let userId = req.params.id;
    const user = await userCollection.findOne({_id:userId}).populate("blogs");
    res.status(200).json({
        success:true,
        message:'User profile is shown successfully...',
        user
    })
})
const updateUserDetails = asyncHandler(async(req,res)=>{
    let {name,email} = req.body;
    let userId = req.user._id;
    let user = await userCollection.findOne({_id:userId});
    if(!user) throw new ErrorHandler('no user found',404);
    let updatedUser = await userCollection.findByIdAndUpdate(userId,{
        name,email
    })
    res.status(200).json({
        success:true,
        message:'User details updated successfully',
        updatedUser
    })
});

const updateUserPassword = asyncHandler(async(req,res,next)=>{
    let currentUserId = req.user._id;
    let user = await userCollection.findById(currentUserId);
    let {newPassword,confirmPassword,oldPassword} = req.body;
    let isMatch = await user.comparePassword(oldPassword);
    if(!isMatch) return next(new ErrorHandler('Invalid Credentials'));
    if(newPassword!==confirmPassword) throw new ErrorHandler("Password is not matched",400);
    user.password = confirmPassword;
    let result = user.save();
    console.log(result);
    res.status(200).json({
        success:true,
        message:'user password updated successfully...'
    })
})

const deleteUserProfile = asyncHandler(async(req,res)=>{
    let userId = req?.user?._id;
    let user = await userCollection.findOne({_id:userId});
    if(!user) throw new ErrorHandler("No user found",404);
    let deletedUser = await userCollection.findByIdAndDelete(userId);
    await blogCollection.deleteMany({createdBy:userId});
    res.status(200).json({
        success:true,
        message:'User account deleted successfully...',
        deletedUser
    })
});

module.exports = {
    registerUser,
    loginUser,
    logoutUser,
    userProfile,
    updateUserDetails,
    deleteUserProfile
};
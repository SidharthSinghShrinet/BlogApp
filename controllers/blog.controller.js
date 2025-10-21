const blogCollection = require('../models/blog.model');
const userCollection = require('../models/user.model');
const asyncHandler = require('express-async-handler');
const ErrorHandler = require('../utils/errorHandler.utils');

const addBlog = asyncHandler(async(req,res)=>{
    let {title,content} = req.body;
    let userId = req.user._id;
    let newBlog = await blogCollection.create({
        title,
        content,
        createdBy:userId,
    });
    await userCollection.findByIdAndUpdate(userId,{$inc:{totalBlogs:1}});
    await userCollection.findByIdAndUpdate(userId,{$push:{blogs:newBlog._id}});
    res.status(200).json({
        success:true,
        message:'Blog created successfully...',
        newBlog
    });
});
const fetchAllBlogs = asyncHandler(async(req,res)=>{
    let allBlogs = await blogCollection.find();
    if(allBlogs.length===0) throw new ErrorHandler('no blog found',404);
    res.status(200).json({
        success:true,
        message:'All Blogs Fetched Successfully...',
        allBlogs
    });
});
const fetchOneBlog = asyncHandler(async(req,res)=>{
    let {id} = req.params;
    let blog = await blogCollection.findById(id).populate("createdBy");
    if(!blog) throw new ErrorHandler('no blog found',404);
    res.status(200).json({
        success:true,
        message:'blog fetched successfully',
        blog
    })
});
const updateBlog = asyncHandler(async(req,res)=>{
    let {title,content} = req.body;
    let blogId = req.params.id;
    let currentUserId = req.user._id;
    let blog = await blogCollection.findOne({_id:blogId,createdBy:currentUserId});
    if(!blog) throw new ErrorHandler('no blog found',404);
    let updatedBlog = await blogCollection.findByIdAndUpdate(blog._id,{title,content},{new:true,runValidators:true});
    res.status(200).json({
        success:true,
        message:'blog updated successfully...',
        updatedBlog
    })
});
const deleteBlog = asyncHandler(async(req,res)=>{
    const userId = req.user._id;
    const blogId = req.params.id;
    const blog = await blogCollection.findOne({_id:blogId,createdBy:userId});
    if(!blog) throw new ErrorHandler('blog not found',404);
    let deletedBlog = await blogCollection.deleteOne({_id:blog._id});
    await userCollection.findByIdAndUpdate(userId,{$inc:{totalBlogs:-1}});
    await userCollection.findByIdAndUpdate(userId,{$pull:{blogs:blog._id}});
    res.status(200).json({
        success:true,
        message:'User deleted successfully...',
        deletedBlog
    })
});

module.exports = {
    addBlog,
    fetchAllBlogs,
    fetchOneBlog,
    updateBlog,
    deleteBlog
};
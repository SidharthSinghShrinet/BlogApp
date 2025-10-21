const ErrorHandler = require("../utils/errorHandler.utils");
const userCollection = require('../models/user.model');
const jwt = require('jsonwebtoken');

const authenticate = async(req,res,next) =>{
    let cookies = req.cookies.myCookie;
    if(!cookies) throw new ErrorHandler('Please login!',400);
    let decodedToken = jwt.verify(cookies,process.env.SECRET_KEY);
    let id = decodedToken.id;
    let myUser = await userCollection.findById(id);
    // console.log(user);
    if(!myUser) throw new ErrorHandler('Session Expired, Please Login Again!',401);
    req.user = myUser;
    next();
}

module.exports = {
    authenticate
};
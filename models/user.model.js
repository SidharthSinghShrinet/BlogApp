let mongoose = require('mongoose');
let bcryptjs = require('bcryptjs');

let userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        trim:true,
        lowercase:true
    },
    password:{
        type:String,
        required:true,
        minlength:3,
        // select:false    It will hide the password.
    },
    totalBlogs:{
        type:Number,
        default:0
    },
    blogs:{
        type:Array,
        default:[],
        ref:"Blog",
    },
},{
    timestamps:true
})

//! It is the way to hash the password
userSchema.pre("save",async function(next){
    if(!this.isModified("password")) next();
    let salt = await bcryptjs.genSalt(10);
    let hashedPassword = await bcryptjs.hash(this.password,salt);
    this.password = hashedPassword;
    next();
})

//! It is used to compare the entered password and existing password (in db);
userSchema.methods.comparePassword = async function(enteredPassword){
    return await bcryptjs.compare(enteredPassword,this.password);
};
module.exports = mongoose.model("User",userSchema);
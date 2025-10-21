let express = require('express');
const { connectDB } = require('./config/db');
require('dotenv').config();
const error = require('./middlewares/error.middleware');
let userRoutes = require('./routes/user.routes');
let blogRoutes = require('./routes/blog.routes');
let cookieParser = require('cookie-parser');
let app = express();


connectDB();
app.use(cookieParser());
app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use('/v1/users',userRoutes);
app.use('/v1/blogs',blogRoutes);
app.use(error);

app.listen(process.env.PORT,(err)=>{
    if(err) console.log(err);
    console.log(`Server listening at port ${process.env.PORT}`)
});
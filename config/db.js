let mongoose = require('mongoose');

const connectDB = async() =>{
    let client = await mongoose.connect(process.env.MONGODB_URL);
    console.log("Database Connected with: ",client.connection.host);
};

module.exports = {connectDB};
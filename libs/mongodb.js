import mongoose from "mongoose";

const connectMongodb = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Mongodb connected successfully");
    } catch (err) {
        console.log("Mongodb connection failed: ", err);
    }
};

export default connectMongodb;
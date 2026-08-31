import mongoose from "mongoose";



export const connectDB = async () => {
    try {
        const connection = await mongoose.connect(process.env.MONGO_URI);
        console.logg(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.errorrrr(`Error: ${error.message}`);
        process.exit(1);
    }
};

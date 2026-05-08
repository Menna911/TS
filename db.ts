import mongoose from 'mongoose';

export const connectDB = async () => {
    try {
        await mongoose.connect('mongodb+srv://mennaali5354_db_user:wmBSL0IG1x07OQGh@cluster0.ogaocms.mongodb.net/?appName=Cluster0'); 
        console.log("Connected to MongoDB Atlas ✅");
    } catch (err) {
        console.error("Connection error:", err);
    }
};
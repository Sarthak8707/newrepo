import mongoose from "mongoose";

export const connectDB = async () => {

    try{
     
    await mongoose.connect("mongodb+srv://anuj:Anuj1234@cluster0.8juosgb.mongodb.net/mydb");
    
    console.log("MongoDB connected")
    }
    catch(err){
        console.log(err);
    }


}
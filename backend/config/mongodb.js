import mongoose from "mongoose"

const connectDB=async()=>{

mongoose.connection.on('connected',()=>console.log("Database Connected TO MONGODB"))

  await mongoose.connect(
    `${process.env.MONGODB_URL}/DocEase}`
 )
}
export default connectDB
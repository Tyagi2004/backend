import express from "express";
import connectDB from "./db/index.js";
import dotenv from "dotenv";

dotenv.config();
// const app = express();

connectDB()
.then(()=>{
  app.listen(process.env.PORT||8000,()=>{
    console.log(`server is running at the port ${PORT}`);
  });
})
.catch((err)=>{
console.log("MONGODB connection failed !!", err);

})

// app.get("/", (req, res) => {
//     res.send("Server Running");
// });

// app.listen(8000, () => {
//     console.log("Server Started");
// });
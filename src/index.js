import express from "express";
import connectDB from "./db/index.js";
import dotenv from "dotenv";

dotenv.config();

const app = express();

connectDB();

app.get("/", (req, res) => {
    res.send("Server Running");
});

app.listen(8000, () => {
    console.log("Server Started");
});
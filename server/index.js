import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import morgan from "morgan"
import imageRouter from "./routes/ImageRoutes.js"
import mongoose from "mongoose"
import { v2 as cloudinary } from 'cloudinary';
import bodyParser from "body-parser"

const app = express();

app.use(morgan("dev"));
dotenv.config();

app.use(cors());
app.use(bodyParser.json({limit: "50mb"}))

async function startServer() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB');
        // cloudinary Configuration
        cloudinary.config({
            cloud_name: process.env.CLOUD_NAME,
            api_key: process.env.CLOUD_KEY,
            api_secret: process.env.CLOUD_SECRET
        });

        app.use("/api", imageRouter);
        app.listen(process.env.PORT, () => {
            console.log(`Serving on port ${process.env.PORT}`);
        });
    } catch (err) {
        console.error('Failed to connect to MongoDB', err);
        process.exit(1);
    }
}



startServer();

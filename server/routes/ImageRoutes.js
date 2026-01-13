import { application, response, Router } from "express";
import { v2 as cloudinary } from 'cloudinary';
import Image from "../model/imageModel.js";
const imageRouter = Router();

imageRouter.get("/test", (req, res)=>{
    req.json("Test response")
})

//upload images to cloudinary and store cloudinary url in db. image sent as base64 format
imageRouter.post("/upload", async(req,res)=>{
    try{
        const {image, title} = req.body
        if(!image){
            return res.status(400).json({message: "Image not found"})
        }
        const result = await cloudinary.uploader.upload_large(image)
        console.log(result);
        await new Image({title, imageURL:result.secure_url, public_id: result.public_id}).save()
        res.status(200).json({message: "Image uploaded succesfully"})
    } catch(error){
        res.status(500).json({message: `Error: ${error.message}`})
    }
})

//basic get all images from db
imageRouter.get("/getAllImages", async(req,res)=>{
    try{
        const allImages = await Image.find()
        if(!allImages.length){
            return res.status(400).json({message:"no images found"})
        }
        res.status(200).json(allImages);
    }catch(error){
        res.status(500).json({ message: `Error: ${error.message}` })
    }
})

//update image title by id
imageRouter.put("/image/:id", async(req,res)=>{
    try{
        const id = req.params.id

        const {newTitle} = req.body || {} // safe destructuring

        const updatedTitle = await Image.findByIdAndUpdate(id, {title: newTitle}, {new: true})

        if (updatedTitle===null){
            return res.status(404).json({message: "image not found"})
        }
        res.status(200).json({message: "title updated"})

    }catch(error){
        res.status(500).json({ message: `Error: ${error.message}` }) 
    }
})

imageRouter.delete("/image/:id", async (req,res)=>{
     try {
         const id = req.params.id
         const deletedImage = await Image.findByIdAndDelete(id)
         if (deletedImage === null) {
             return res.status(404).json({ message: "image not found" })
         }
         await cloudinary.uploader.destroy(deletedImage.public_id)
         res.status(200).json({message:"image deleted"})
     } catch (error) {
         res.status(500).json({ message: `Error: ${error.message}` }) 
     }
})
export default imageRouter;
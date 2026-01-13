import { mongoose, Schema } from "mongoose";

const ImageSchema = new Schema({
    title: String,
    imageURL: String,
    public_id: String,

})

const Image = mongoose.model('ImageCollection', ImageSchema);

export default Image;
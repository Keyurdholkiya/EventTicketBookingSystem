import mongoose from 'mongoose';
const { Schema } = mongoose;

const blogSchema = new Schema({
  name:String,
  email:String,
  password:Number
});

export const model = mongoose.model('Register', blogSchema);

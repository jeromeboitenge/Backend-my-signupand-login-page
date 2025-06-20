import mongoose from "mongoose";

export const userSchema = new mongoose.Schema({
  name: {
    type: String, // ✅ use capital "S"
    required: true, // optional but recommended
  },
  email:{
    type:String,
    unique:true
  },
  phone:{
    type:String
  },
  password:{
    type:String,
    required:true
  }
});

// Optionally export a model
export const User = mongoose.model("User", userSchema);

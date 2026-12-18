import mongoose from "mongoose";

const studentSchema = mongoose.Schema({
  firstName: {
    type: String,
    required: true,
    trim: true,
  },

  lastName: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  grId: {
    type: Number,
    unique: true,
  },
  course: {
    type: String,
    enum: ["fullstack", "graphics", "video editing", "ui/ux"],
    required: true,
  },
  isActive: {
    type: String,
    enum: ["active", "suspend", "hold", "terminate"],
    default: "active",
  },
  phoneNumber: {
    type: String,
    required: true,
    match: [/^[6-9]\d{9}$/, "Please enter a valid 10-digit mobile number"],
    unique: true,
  },
  isVerified: {
    type: Boolean,
    default: false,
  },
  
});

const studentModel = mongoose.model("sms12pm", studentSchema);

export default studentModel;

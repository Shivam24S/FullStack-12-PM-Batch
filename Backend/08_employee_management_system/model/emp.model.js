import mongoose from "mongoose";
import { type } from "node:os";

const employeeSchema = mongoose.Schema({
  empName: {
    type: String,
    require: true,
    trim: true,
  },
  empId: {
    type: String,
    unique: true,
    require: true,
  },

  salary: {
    type: Number,
    require: true,
  },

  email: {
    type: String,
    require: true,
    unique: true,
  },

  designation: {
    type: String,
    require: true,
    enum: ["HR", "Manager", "CEO", "emp"],
    default: "emp",
  },

  phoneNumber: {
    type: String,
    require: true,
    unique: true,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
});

const employeeModel = mongoose.model("emp-12pm", employeeSchema);

export default employeeModel;

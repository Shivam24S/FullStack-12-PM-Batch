import mongoose from "mongoose";
import employeeModel from "../model/emp.model.js";
import HttpError from "../middleware/HttpError.js";

const registerEmp = async (req, res, next) => {
  try {
    const { empName, empId, salary, email, designation, phoneNumber } =
      req.body;

    const newEmployee = new employeeModel({
      empName,
      empId,
      salary,
      email,
      designation,
      phoneNumber,
    });

    if (!newEmployee) {
      return next(new HttpError(400, "failed to add employee"));
    }

    await newEmployee.save();

    res.status(201).json({ success: true, message: "emp added ", newEmployee });
  } catch (error) {
    return next(new HttpError(500, error.message));
  }
};

export default { registerEmp };

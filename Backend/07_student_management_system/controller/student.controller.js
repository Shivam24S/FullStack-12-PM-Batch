import studentModel from "../model/student.model.js";
import HttpError from "../middleware/HttpError.js";

const registerStudent = async (req, res, next) => {
  try {
    const { firstName, lastName, email, course, phoneNumber } = req.body;

    const student = {
      firstName,
      lastName,
      email,
      grId: new Date().getTime(),
      course,
      phoneNumber,
    };

    const newStudent = new studentModel(student);

    await newStudent.save();

    return res.status(201).json({
      success: true,
      message: "student added successfully",
      newStudent,
    });
  } catch (error) {
    return next(new HttpError(error.message, 500));
  }
};

const add = async (req, res, next) => {
  try {
    const { firstName, lastName, email, course, phoneNumber } = req.body;

    const newStudent = await studentModel.create({
      firstName,
      lastName,
      email,
      course,
      phoneNumber,
    });

    return res.status(201).json({
      success: true,
      message: "student added successfully",
      newStudent,
    });
  } catch (error) {
    return next(new HttpError(error.message, 500));
  }
};

const allStudents = async (req, res, next) => {
  try {
    const studentsList = await studentModel.find({});

    if (studentsList.length === 0) {
      return next(new HttpError("student data not found", 404));
    }

    return res.status(200).json({
      success: true,
      message: "student data fetch successfully",
      studentsList,
    });
  } catch (error) {
    return next(new HttpError(error.message, 500));
  }
};

const getStudentByID = async (req, res, next) => {
  try {
    const id = req.params.id;

    const student = await studentModel.findById(id);

    if (!student) {
      return next(new HttpError("student not found with this id", 404));
    }

    return res
      .status(200)
      .json({ success: true, message: "student found", student });
  } catch (error) {
    return next(new HttpError(error.message, 500));
  }
};

const deleteStudentById = async (req, res, next) => {
  try {
    const id = req.params.id;

    const deleteStudent = await studentModel.findByIdAndDelete(id);

    return res.status(200).json({ success: true, message: "student delete " });
  } catch (error) {
    return next(new HttpError(error.message, 500));
  }
};

const deleteAll = async (req, res, next) => {
  try {
    await studentModel.deleteMany();
    return res
      .status(200)
      .json({ success: true, message: "all student data deleted " });
  } catch (error) {
    return next(new HttpError(error.message, 500));
  }
};

const updateStudent = async (req, res, next) => {
  try {
    const { id } = req.params;

    const StudentUpdate = await studentModel.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidator: true,
    });

    if (!StudentUpdate) {
      return next(new HttpError("failed to update student ", 400));
    }
    return res.status(200).json({
      success: true,
      message: "student data updated successfully",
      StudentUpdate,
    });
  } catch (error) {
    return next(new HttpError(error.message, 500));
  }
};

const updateManually = async (req, res, next) => {
  try {
    const { id } = req.params;

    const student = await studentModel.findById(id);

    if (!student) {
      return next(new HttpError("student not found with this id", 404));
    }

    const updates = Object.keys(req.body);

    console.log("update", updates);

    const allowedField = ["firstName", "lastName", "phoneNumber", "course"];

    const isValidUpdates = updates.every((field) =>
      allowedField.includes(field),
    );

    if (!isValidUpdates) {
      return next(new HttpError("only allowed field can be updated", 400));
    }

    updates.forEach((update) => {
      student[update] = req.body[update];
    });

    await student.save();

    res.status(200).json({
      success: true,
      message: "student data updated successfully",
      student,
    });
  } catch (error) {
    return next(new HttpError(error.message, 500));
  }
};

export default {
  registerStudent,
  add,
  allStudents,
  getStudentByID,
  deleteStudentById,
  deleteAll,
  updateStudent,
  updateManually,
};

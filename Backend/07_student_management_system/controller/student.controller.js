import studentModel from "../model/student.model.js";
import HttpError from "../middleware/httpError.js";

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

    res.status(201).json({
      success: true,
      message: "student added successfully",
      newStudent,
    });
  } catch (error) {
    next(new HttpError(error.message, 500));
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

    res.status(201).json({
      success: true,
      message: "student added successfully",
      newStudent,
    });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
};

const allStudents = async (req, res, next) => {
  try {
    const studentsList = await studentModel.find({});

    if (studentsList.length === 0) {
      next(new HttpError("student data not found", 404));
    }

    res.status(200).json({
      success: true,
      message: "student data fetch successfully",
      studentsList,
    });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
};

const getStudentByID = async (req, res, next) => {
  try {
    const id = req.params.id;

    const student = await studentModel.findById(id);

    if (!student) {
      next(new HttpError("student not found with this id", 404));
    }

    res.status(200).json({ success: true, message: "student found", student });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
};
export default { registerStudent, add, allStudents,getStudentByID };

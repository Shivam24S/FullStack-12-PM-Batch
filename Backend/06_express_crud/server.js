import express from "express";
import HttpError from "./middlewares/HttpError.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("hello from server");
});

const taskList = [
  {
    id: 1,
    task: "learn daily new things",
    description: "learn daily new things",
  },
  {
    id: 2,
    task: "practice more and more",
    description: "practice more and more to become perfect",
  },
];

app.get("/tasklist", (req, res, next) => {
  try {
    if (taskList.length === 0) {
      res.status(200).json({ message: "no task data found" });
    }

    res.status(200).json({
      success: true,
      message: "task data found successfully",
      total: taskList.length,
      taskList,
    });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
});

// create

app.post("/add", (req, res, next) => {
  const { task, description } = req.body;

  if (task === undefined || description === undefined) {
    next(new HttpError("task and description data is required", 400));
  }

  const newTask = {
    id: new Date().getTime(),
    task,
    description,
  };

  taskList.push(newTask);

  res
    .status(201)
    .json({ success: true, message: "new task added successfully", newTask });
});

// undefined routes

app.use((req, res, next) => {
  next("requested route is not found", 404);
});

// centralize error handling

app.use((error, req, res, next) => {
  if (res.headersSent) {
    next(error);
  }

  res
    .status(error.statusCode || 500)
    .json({ error: error.message || "internal server error" });
});

const port = 5000;
app.listen(port, (err) => {
  if (err) {
    return console.log("error,(error.message");
  }
  console.log(`server running on port ${port}`);
});

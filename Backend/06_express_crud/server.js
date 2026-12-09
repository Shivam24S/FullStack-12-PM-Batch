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
      res.status(404).json({ message: "no task data found" });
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

app.get("/task/:id", (req, res, next) => {
  try {
    const { id } = req.params;

    console.log("id", id);

    const task = taskList.find((t) => t.id === Number(id));

    if (!task) {
      res.status(404).json({ message: "no task data found" });
    }

    res.status(200).json({
      success: true,
      message: "task data found successfully",
      task,
    });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
});

// create

app.post("/add", (req, res, next) => {
  try {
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
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
});

//patch
app.patch("/updateTask/:id", (req, res, next) => {
  try {
    const id = parseInt(req.params.id);

    const taskFound = taskList.find((t) => t.id === id);

    if (!taskFound) {
      next(new HttpError("task not found with this id", 404));
    }

    const { task, description } = req.body;

    if (task && task.trim() !== "") {
      taskFound.task = task;
    }
    if (description && description.trim() !== "") {
      taskFound.description = description;
    }

    res.status(200).json({ message: "update successfully..!", taskFound });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
});

//put
app.put("/updateTask/:id", (req, res, next) => {
  try {
    const id = Number(req.params.id);

    const index = taskList.findIndex((t) => t.id === id);
    if (index === -1) {
      throw new Error("task not found with this index");
    }
    const { task, description } = req.body;

    taskList[index] = {
      id: taskList[index].id,
      task,
      description,
    };
    const updatedTask = taskList[index];
    res
      .status(200)
      .json({ message: "task updated successfully..!", updatedTask });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
});

// delete

app.delete("/deleteTask/:id", (req, res, next) => {
  try {
    const { id } = req.params;

    const index = taskList.findIndex((t) => t.id === Number(id));

    if (index === -1) {
      res.status(404).json({ message: "no task data found" });
    }

    taskList.splice(index, 1);

    res
      .status(200)
      .json({ success: true, message: "task data deleted successfully" });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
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

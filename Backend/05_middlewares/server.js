import express from "express";

import cors from "cors";
import { checkAuth } from "./middleware/checkAuth.js";

const app = express();

//1. application level

app.use(express.json());

// 2. route handling

const router = express.Router();

app.use("/admin", router);

router.get("/", (req, res) => {
  res.json("hello from server");
});

router.get("/about", (req, res) => {
  res.json("this is about page");
});

app.get("/help", (req, res) => {
  res.json("this is help page");
});

// custom

app.get("/admin", checkAuth, (req, res) => {
  res.json("this is admin page");
});

// 3. undefined routes handling

app.use((req, res) => {
  res.json("requested route not found");
});

// 4. external

app.use(cors());

//5 centralize error handling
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
    return console.log(err);
  }

  console.log(`server running on port ${port}`);
});

import express from "express";
import HttpError from "./middleware/httpError.js";
import connectDB from "./config/connectDB.js";

const app = express();

app.use(express.json());
app.get("/", (req, res) => {
  res.json("hello from server");
});

app.use((req, res, next) => {
  next(new HttpError("requested route not found", 404));
});
app.use((error, req, res, next) => {
  if (res.headersSent) {
    next(error);
  }

  res
    .status(error.statuscode || 500)
    .json({ error: error.message || "internal server error" });
});
const port = 5000;

async function startServer() {
  try {
    const connect = await connectDB();

    if (!connect) {
      throw new Error("failed to connect db");
    }

    app.listen(port, (err) => {
      if (err) {
        return err;
      }
      console.log(`server is running on port ${port}`);
    });
  } catch (error) {}
}

startServer();

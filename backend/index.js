import express from "express";
import dotenv from "dotenv";
dotenv.config();
import cookieParser from "cookie-parser";
import cors from "cors";
import { connectDB } from "./src/libs/db.config.js";
import { log } from "console";
import { userroute } from "./src/routes/user.route.js";
const app = express();

connectDB()
  .then(() => {
    app.listen(process.env.PORT || 8000, () => {
      console.log("Server is running on port " + (process.env.PORT || 8000));
    });
  })
  .catch((error) => {
    log("Failed to connect to database", error);
  });
app.use((req, res, next) => {
  log("Incoming request:", req.method, req.url, "Body:", req.body);
  next();
});
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://magnificent-palmier-39aef7.netlify.app",
    ], // your frontend
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/users", userroute);

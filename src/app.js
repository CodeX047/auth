import express from "express";
import path from "node:path";
import fs from "node:fs";
import authRouter from "./modules/auth/auth.routes.js";
import ownerRouter from "./modules/ipl-ms/routes/owner.routes.js";
import cookieParser from "cookie-parser";
import multer from "multer";
import apiResponse from "./common/utils/api-response.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use("/api/auth", authRouter);
app.use("/api/owner", ownerRouter);

app.get("/", (req, res) => {
  res.status(200).json("OK");
});

export default app;

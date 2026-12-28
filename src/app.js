import express from "express";
import cors from "cors";
const app = express();
//coomon middlewares 
app.use(cors({
    origin: "*",
    credentials: true
}));
app.use(express.json({limit: "16kb"}));
app.use(express.urlencoded({extended: true}));
app.use(express.static("public"));
app.use("/api/v1/healthcheck", healthcheckRouter)
export {app};
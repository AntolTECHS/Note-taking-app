import express from "express";
import notesRoutes from "./routes/notesRoutes.js";
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";
import ratelimiter from "./middleware/rateLimiter.js";
dotenv.config();

const PORT = 5001;
const app = express();

//Middleware
app.use(express.json()); //This middleware will parse JSON bodies: req.body

app.use(ratelimiter);

//app.use((req, res, next) => {
//   console.log(`Req method is ${req.method} & eq URL is ${req.url}`);
//    next();
 //});

app.use("/api/notes", notesRoutes);

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Running on port ${PORT}`);
    });
});
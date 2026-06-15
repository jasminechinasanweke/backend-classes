import express from "express";
import { connectDB } from "./config/db.js";
import dotenv from 'dotenv';
import routes from "./routes/user.routes.js";

dotenv.config();

const app = express();
const port = process.env.PORT;

connectDB();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use('/', routes);

app.listen(port, () => {
    console.log(`✅ Server is running on http://localhost:${port}`);
});
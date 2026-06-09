import express, { Router } from "express";
import useRoutes  from "./routes/user.routes.js"
 
const app = express();

const PORT = 3000;


//middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Router
app.user("/api/user,userRoutes")

app.listen(PORT, () => {
    console.log("Server running on port 3000");
});

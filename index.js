import express from "express";
import useRoutes  from "./routes/user.routes.js"
 
const app = express();

const PORT = 3000;


//middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Router
app.use("/api/users",useRoutes);

app.listen(PORT, () => {
    console.log("Server running on port 3000");
});

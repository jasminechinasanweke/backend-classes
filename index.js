import express from "express";
import { engine } from "express-handlebars";
import router from "./routes/index.js";

const app = express();

app.engine(
    "handlebars",
    engine({
        defaultLayout: "main",
        helpers: {
            eq: (a, b) => a === b,
        },
    })
);

app.set("view engine", "handlebars");

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.use("/", router);

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
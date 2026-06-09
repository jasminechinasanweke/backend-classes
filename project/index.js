
import express from "express";
import fs from "fs";
import path from "path";
import { Worker } from "worker_threads";
import { fileURLToPath } from "url";


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.get("/process-payroll", (req, res) => {

    const employees = JSON.parse(
        fs.readFileSync(
            path.join(__dirname, "payroll-employees-5000.json"),
            "utf8"
        )
    );

    const worker = new Worker(
    new URL("./worker.js", import.meta.url)
); 

    worker.postMessage(employees);

    worker.on("message", (result) => {
        res.json({
            totalEmployees: result.length,
            payroll: result
        });
    });

    worker.on("error", (err) => {
        res.status(500).json({
            error: err.message
        });
    });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});

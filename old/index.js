

// // const server = http.createServer((req, res)=>{
// //     res.write("hello from node server");
// //     res.end();
// // })

// // const PORT = 3200

// // server.listen(3200, () => console.log(`server is run on http://localhost:${PORT}`))



// // const http = require("http");



// // const server = http.createServer((req, res) => {
// //     if (req.url === "/") {
// //         res.write("welcome to our home pages")
// //         res.end();

// //     } else if (req.url === "/about") {
// //         res.write("welcome to our about pages")
// //         res.end();
// //     } else if (req.url === "/contact") {
// //         res.write("welcome to our contact pages (●'◡'●)")
// //         res.end();
// //     } else {
// //         res.write("404 not found")
// //         res.end();
// //     }
// // })

// // const PORT = 3000

// // server.listen(3000, () => {
// //     console.log(`server is run on http://localhost:${PORT}`);
// // })


// // const express = require("express");
// import { error } from "console";
// import express from "express"
// // import { Worker } from "worker_threads";

// const app = express();
// const PORT = 3000;

// // app.get("/", (req, res) => {
// //     res.send("hello jasmine")
// // })

// // app.get("/about", (req, res) => {
// //     res.send("hello mimi")
// // })

// // app.get("/contact", (req, res) => {
// //     res.send("hello chinasa")
// // })

// // app.get("/user", (req, res) => {
// //     res.json({
// //         name: "jasmine",
// //         age: "16",
// //         role: "Developer",
// //     })
// // })

// // app.get("/cpu-blocking", (req, res) => {
// //     const n = 5;

// //     function fib(x) {
// //         if (x <= 1) return x;
// //         return (x - 1) + fib(x - 2)
// //     }

// //     const start = Date.now();
// //     const result = fib.apply(n);
// //     const end = Date.now();


// //     res.json({
// //         input: n,
// //         result,
// //         timetaken: `${end - start} ms`,
// //         message: "this route is cpu intensive and blocks the event loop,cause delays in handing other requests"
// //     })

// // })

// // app.get("/non-blocking", (req, res) => {
// //     const n = 50;
// //     const memo = {};


// //     function fib(x) {
// //         if (x <= 1) return x;
// //         if (memo[x]) return memo[x];

// //         memo[x] = fib(x - 1) + fib(x - 2);  // after calculating the value, we store it is the memo object for reference
// //         return memo[x];
// //     }

// //     const start = Date.now();
// //     const result = fib(n);
// //     const end = Date.now();


// //     res.json({
// //         input: n,
// //         result,
// //         timetaken: `${end - start} ms`,
// //         message: "this route is cpu intensive and blocks the event loop,cause delays in handing other requests"
// //     })
// // })



// // app.get("/non-blocking", (req, res) => {

// //     // ==========================================
// //     // 1️⃣ INPUT LETTER
// //     // ==========================================
// //     const n = "Z";

// //     // Convert letter to alphabet position
// //     const value = n.toUpperCase().charCodeAt(0) - 64;

// //     // ==========================================
// //     // 2️⃣ MEMOIZATION STORAGE
// //     // ==========================================
// //     const memo = {};

// //     // ==========================================
// //     // 3️⃣ FIBONACCI FUNCTION
// //     // ==========================================
// //     function fib(x) {

// //         if (x <= 1) return x;

// //         if (memo[x]) return memo[x];

// //         memo[x] = fib(x - 1) + fib(x - 2);

// //         return memo[x];
// //     }

// //     // ==========================================
// //     // 4️⃣ PERFORMANCE TEST
// //     // ==========================================
// //     const start = Date.now();

// //     const result = fib(value);

// //     const end = Date.now();

// //     // ==========================================
// //     // 5️⃣ RESPONSE
// //     // ==========================================
// //     res.json({
// //         route: "/non-blocking",
// //         input_letter: n,
// //         alphabet_position: value,
// //         fibonacci_result: result,
// //         execution_time: `${end - start} ms`,
// //         status: "success",
// //         message:
// //             `The letter '${n}' corresponds to position ${value} in the alphabet, and its Fibonacci value was calculated successfully.`
// //     });
// // });



// // app.get("/user", (req, res) => {
// //     res.json({
// //         name: "jasmine chinasa",
// //         age: "16",
// //         status: "server is still responsive 👍 "
// //     })
// // })

// // app.get("/slow", (req, res) => {
// //     const worker = new Worker("./fib.worker.js", {
// //         workerData: { x: 40 }
// //     });
// //     worker.on("message", (result) => {
// //         res.json({
// //             input: 40,
// //             result: result,
// //             message: "computed in worker thead (non-blocking)"
// //         })
// //     })
// //     worker.on("erro", (erro) => {
// //         console.error("worker error", erro)
// //         res.status(500).json({ erro: "an erro occurred in the workers" })
// //     })
// // })



// // app.listen(PORT,()=>{
// // console.log(`server is runing 0n http://localhost:${PORT}`);

// // });

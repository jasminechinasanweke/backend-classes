const fn = require("./c_modules/consoleApp")
const os = require("os")
const fs = require("fs")


// console.log(os.platform())
// console.log(calc.add(3,5))
// console.log(calc.subtract(7,6))

// app.login()
fn.app()
fn.login()

// const rl = readline.createInterface({
//     input:process.stdin,
//     output:process.stdout
// })


// const userDB = {
//     username:"jasmine",
//     password:"12345678"
// }



// console.log("-----------------------welcome to login system----------------------------")


// rl.question("Enter your username:",(username)=>{
//     rl.question("Enter your password:",(password)=>{
//         if(username === userDB.username && password === userDB.password){
//             console.log("\nLogin successful! welcome")
//             console.log("welcome back", + username + "!")
//         }else{
//             console.log("\nLogin failed! invalid username or password",);
//         }
//         rl.close();
//     })
// })


// console.log(os.platform());
// console.log(os.arch());
// console.log(os.freemem());
// console.log(os.totalmem());
// console.log(os.hostname());


// fs.writeFileSync("jasmine.txt","hello my name is jasmine.and i am 5 years old.")
// console.log("file created successfully")

 


// // const data = fs.readFileSync("jasmine.txt","utf-8");
// // console.log(data);

// fs.appendFileSync("jasmine.txt","\nI am a student of class 3rd");
// // console.log("data appented successfully")


// fs.readFile("jasmine.txt","utf-8",(err,data)=>{
//     if(err) throw err;
//     console.log(data);
// })





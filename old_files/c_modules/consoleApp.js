const readline = require('readline')
const fs = require("fs")

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})
function app() {
    console.log('----------------------------------Welcome --------------------------------------',
        ' \n ------------------please sign up---------------------------')

    rl.question('Please enter your preferred username: ', (username) => {
        rl.question('Please enter your unique password: ', (password) => {
            const savedData = fs.readFileSync("usersdata.json", "utf-8")
            const parsedData = JSON.parse(savedData)

            const userdata = {
                id: parsedData.length + 1,
                username: username,
                password: password
            }

            parsedData.push(userdata)
            fs.writeFileSync("usersdata.json", JSON.stringify(parsedData, null, 2))
            console.log('Your account has been created successfully, you can now login with your credentials')
        })
    })


}


function login() {

    console.log('----------------------------------Welcome back --------------------------------------',
        ' \n ------------------please login---------------------------')



    rl.question('Please enter your username: ', (username) => {
        rl.question('Please enter your password: ', (password) => {
            const savedData = fs.readFileSync("usersdata.json", "utf-8")
            const parsedData = JSON.parse(savedData)
            const user = parsedData.find(u => u.username === username && u.password === password)
            if (user) {
                console.log('Login successful, welcome back!')
            } else {
                console.log('Login failed, please check your credentials and try again.')
                login()
                return
            }

            rl.close();

        })
    })

}



module.exports = {
    app,
    login
}
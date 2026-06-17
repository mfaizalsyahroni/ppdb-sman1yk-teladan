// const express = require('express')
// const app = express()
// const port = 3000
// const bodyParser = require('body-parser')
// const db = require('./connection')
// const response = require('./response')

// app.use(bodyParser.json())

// // Endpoint
// app.get('/', (req, res) => {
//     const sql = "SELECT * FROM siswa"
//     db.query(sql, (error, result) => {
//         // data result from mySQL database will be here 
//         // console.log(result)
//         response(200, result, "success get all data siswa PPDB", res)
//     })
// })

// //Test new parameter (research data from db in website)
// app.get('/find', (req, res) => {
//     const sql = `SELECT nama_lengkap FROM siswa WHERE nisn = ${req.query.nisn}`
//     db.query(sql, (error, result) => {
//         response(200, result, "find siswa name", res)
//     })
// })

// // npm i nodemon for auto restart server
// app.get('/register', (req, res) => {
//     res.send("username: John Kennedy, fullname: John Doe Kennedy, password: secret, re-password: secret, email: johndoe@example.com, number phone: +62 ***-****-****")
// })

// app.get('/login', (req, res) => {
//     res.send("username: John Kennedy, fullname: John Doe Kennedy, password: secret")
// })


// app.post('/url', (request, response) => {
//     response.send("Angkatan 2025/2026")
// })

// app.post('/success-login', (request, response) => {
//     response.send("alert = Login Successful✅")
// })


// app.post('/value-login', (req, res) => {
//     console.log({ requestFromOutSide: req.body })
//     res.send("alert = data successfully sent✅")
// })

// app.put('/biodata', (req, res) => {
//     console.log({ updateData: req.body })
//     res.send("alert = update data successfully🔄️")
// })

// app.get('/card-identity', (req, res) => {
//     console.log({ urlParam: req.query })
//     res.send("alert = your identity card has been created")
// })

// app.get('/username', (req, res) => {
//     console.log({ urlParam: req.query.username })
//     res.send("alert = your username has been updated")
// })

// app.get('/address', (req, res) => {
//     console.log({ urlParam: req.query.address })
//     res.send("alert = your address has been updated")
// })

// app.listen(port, () => {
//     console.log(`Example app listening on port ${port}`)
// })


// //example real project
// app.post('/register', (req, res) => {
//     console.log({ requestFromOutSide: req.body })
//     const password = req.body.password
//     if (password === passwordFromDbExist) {
//         res.status(400).send("password cannot be used, try creating a different password")
//     }
//     res.send('register successful')
// })




// const express = require('express')
// const app = express()
// const port = 3000
// const bodyParser = require('body-parser')
// const db = require('./connection')


// app.use(bodyParser.json())


// app.get("/", (req, res) => {
//     res.send("start program")
// })

// app.get("/calon_siswa", (req, res) => {
//     const nisn = req.params.nisn
//     res.send(`list ppdb SKHUN siswa by nisn ${nisn}`)
// })

// app.post("/calon_siswa/post",(req, res) => {
//     res.send("this is post")
// })

// //replace values that already in the database
// app.put("/calon_siswa/put",(req, res) => {
//     res.send("this is put or method for update data values")
// })

// app.delete("/calon_siswa/delete",(req, res) => {
//     res.send("this is delete data")
// })



// app.listen(port, () => {
//     console.log(`Example app listening on port ${port}`)
// })

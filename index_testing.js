// const express = require('express')
// const app = express()
// const port = 3000
// const bodyParser = require('body-parser')
// const db = require('./connection')


// app.use(bodyParser.json())


// app.get("/", (req, res) => {
//     res.send("start program")
// })

// app.get("/siswa", (req, res) => {
//     const nisn = req.params.nisn
//     res.send(`list ppdb SKHUN siswa by nisn ${nisn}`)
// })

// app.post("/siswa/post",(req, res) => {
//     res.send("this is post")
// })

// //replace values that already in the database
// app.put("/siswa/put",(req, res) => {
//     res.send("this is put or method for update data values")
// })

// app.delete("/siswa/delete",(req, res) => {
//     res.send("this is delete data")
// })



// app.listen(port, () => {
//     console.log(`Example app listening on port ${port}`)
// })



const express = require('express')
const app = express()
const port = 3000
const bodyParser = require('body-parser')
const db = require('./connection')
const response = require('./response')

app.use(bodyParser.json())




// app.get("/", (req, res) => {
//     res.sendStatus(404)
// })

app.get("/", (req, res) => {
    response(200, "this is data", "this is message get data siswa", res)
})
//Di Express versi terbaru, res.send() hanya menerima 1 parameter, bukan 2 parameter.

app.get("/siswa/:nisn", (req, res) => {
    const nisn = req.params.nisn

    response(
        200,
        { nisn },
        `list ppdb SKHUN siswa by nisn ${nisn}`,
        res
    )
})

app.post("/siswa", (req, res) => {
    response(200, "this is data", "this is post", res)
})

//replace values that already in the database
app.put("/siswa", (req, res) => {
    response(200, "this is data", "this is put or method for update data values", res)
})

app.delete("/siswa", (req, res) => {
    response(200, "this is data", "this is delete data", res)
})



app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})

const express = require("express")
const app = express()

const port = 3000
const bodyParser = require("body-parser")
const db = require("./connection")
const response = require("./response")



app.use(bodyParser.json())

app.get("/calon_siswa/tertinggi", (req, res) => {

    const sql = `
        SELECT *
        FROM calon_siswa
        ORDER BY name_un DESC
        LIMIT 1
    ` //ASC < > DESC

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).json({
                message: err.message
            })
        }

        res.status(200).json(result)

    })

})


app.get("/calon_siswa", (req, res) => {
    const sql = "SELECT * FROM calon_siswa"
    db.query(sql, (err, fields) => {
        if (err) throw err
        response(200, fields, "calon_siswa get all list", res)
    })
})

app.get("/calon_siswa/:nisn", (req, res) => {
    const nisn = req.params.nisn

    const sql = `
        SELECT *
        FROM calon_siswa
        WHERE nisn = ${nisn}
    `

    db.query(sql, (err, fields) => {

        if (err) throw err
        response(
            200,
            fields,
            "get detail calon_siswa",
            res
        )
    })
})

// app.get("/calon_siswa/:nisn", (req, res) => {
//     const nisn = req.params.nisn

//     const sql = `
//     SELECT * FROM calon_siswa 
//     WHERE nisn = ${nisn}`
//     db.query(sql, [nisn], (err, fields) => {
//         console.log(fields[0])
//     })
//     response(200,  fields[0], "get detail calon_siswa", res)
// }) //`specsification calon_siswa filter id by ${nisn}`,

app.post("/calon_siswa", (req, res) => {
    const { nisn, nama_lengkap, asal_sekolah, alamat, name_un } = req.body

    console.log(req.body)

    const sql = `INSERT INTO calon_siswa 
    (nisn, nama_lengkap, asal_sekolah, alamat, name_un) 
    VALUES (${nisn}, '${nama_lengkap}', '${asal_sekolah}', '${alamat}', '${name_un}')`

    // console.log("SQL:", sql)

    db.query(sql, (err, fields) => {
        if (err) response(500, "invalid", "erorr", res)
        // console.loh({ f: fields.affectedRows })
        if (fields?.affectedRows) {
            const data = {
                isSucces: fields.affectedRows,
                id: fields.insertId,
            }
            response(200, data, "Data added Succesfully", res)
        }
        // else {
        //     console.log("didn't come in")
        // }
    })
    // res.send("ok")
})  //affectedRows : value 1 is true value 0 is false



//replace values that already in the database
app.put("/calon_siswa", (req, res) => {
    const { nisn, nama_lengkap, asal_sekolah, alamat, name_un } = req.body
    const sql = `UPDATE calon_siswa SET nama_lengkap = '${nama_lengkap}', asal_sekolah = '${asal_sekolah}', alamat = '${alamat}', name_un = ${name_un} 
    WHERE nisn =${nisn}`


    db.query(sql, (err, fields) => {
        if (err) response(500, "invalid", "error", res)
        if (fields?.affectedRows) {
            const data = {
                isSucces: fields.affectedRows,
                message: fields.message,
            }
            response(200, data, "update data cs succesfully", res)
        } else {
            response(404, "user not found", "error", res)
        }
    })
})
// [
//     {
//         "status": 200,
//         "payload": {
//             "isSucces": 1,
//             "message": "(Rows matched: 1  Changed: 1  Warnings: 0"
//         },
//         "message": "update data cs succesfully",
//         "metadata": {
//             "prev": "",
//             "next": "",
//             "current": ""
//         }
//     }
// ]


app.delete("/calon_siswa", (req, res) => {
    const { nisn } = req.body
    const sql = `DELETE FROM calon_siswa WHERE nisn = ${nisn}`

    db.query(sql, (err, fields) => {
        if (err) response(500, "Invalid", "error", res)

        if (fields?.affectedRows) {
            const data = {
                isDeleted: fields.affectedRows,
            }
            response(200, data, "Deleted data Succesfully", res)
        } else {
            response(404, "user not found bor", "error", res)
        }
    })
})

// [
//     {
//         "status": 200,
//         "payload": "delete cs",
//         "message": "this is delete data",
//         "metadata": {
//             "prev": "",
//             "next": "",
//             "current": ""
//         }
//     }
// ]

// console.log(fields)
// OkPacket {
//   fieldCount: 0,
//   affectedRows: 1,
//   insertId: 0,
//   serverStatus: 2,
//   warningCount: 0,
//   message: '',
//   protocol41: true,
//   changedRows: 0
// }

// [
//     {
//         "status": 200,
//         "payload": {
//             "isDeleted": 1
//         },
//         "message": "Deleted data Succesfully",
//         "metadata": {
//             "prev": "",
//             "next": "",
//             "current": ""
//         }
//     }
// ]

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
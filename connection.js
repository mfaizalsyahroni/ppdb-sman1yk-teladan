const mysql = require('mysql')

const db = mysql.createConnection({ 
    host: "localhost",
    user: "root",
    password: "",
    database: "sman1_yk_teladan"    
})


module.exports = db

//variabel db bisa di akses di luar.
//variabel db = conection si database
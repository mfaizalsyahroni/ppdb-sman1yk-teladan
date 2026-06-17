const response = (statusCode, data, message, res) => {
    res.status(statusCode).json([
        {
            status: statusCode,
            payload: data,
            message,
            metadata: {
                prev: "",
                next: "",
                current: "",
            }
        }
    ])
    

    // res.send(statusCode, message)

    // res.status(statusCode).json({
    //     status: statusCode,
    //     message: message
    // })
    // console.log("isi res =", res)
    // console.log("typeof res =", typeof res)

    //res.json() hanya menerima 1 argument berupa object atau array.

    // res.json(statusCode, [
    //     {
    //         payload: {
    //             data,
    //             message,
    //         },
    //         metadata: {
    //             prev: "",   // URL/link ke halaman SEBELUMNYA
    //             next: "",   // URL/link ke halaman BERIKUTNYA
    //             current: "" // URL/link ke halaman SAAT INI
    //         },
    //     }
    // ])

}

module.exports = response
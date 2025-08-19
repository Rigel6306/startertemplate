
const sql = require('mysql2')

const db = sql.createPool({
    host:'localhost',
    user:'pegasus',
    password:'Pegasus1234#',
    database:'blogs',
    port:3306,
    dateStrings:true
})

module.exports = db.promise()
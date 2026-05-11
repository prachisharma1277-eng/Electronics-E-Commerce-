var mysql=require("mysql")

var Pool=mysql.createPool({
    host:'::1',
    user:'root',
    password:'1234',
    port:'3306',
    database:'productdetail',
    multipleStatements:true,
    connectionlimit:100
})
module.exports=Pool
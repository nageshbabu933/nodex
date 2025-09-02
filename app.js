// console.log('hello')

// console.log("logogos")

// var a = 1 + 2 
// console.log(a)

var http = require('http')

http.createServer(function(req,res)
{
    res.write("welcome")
    res.end()
}).listen(4040)

// console.log('hello')

// console.log("logogos")

// var a = 1 + 2 
// console.log(a)

// var http = require('http')

// http.createServer(function(req,res)
// {
//     res.write("welcome")
//     res.end()
// }).listen(4040)


var express = require('express')
const { log } = require('console')
var app = express()
var port = 5050;
app.get('/',function(req,res){
    console.log('hello')
    res.send('vachesaaaa....')

})
app.get('/home',function(req,res){
    res.send("juuueeeeueee")
})
app.get('/user',function(req,res){
    res.send("suuuuuuuuuuuu")
})
app.listen(port,function(err,res)
{
    if(err){
    console.log ('errorrrrrrr')
}else{
    console.log('server started......')
}
});

console.log("ewweewewwwewe")



var dop = express()
var exp = express()

app.get('/',function(req,res){
     console/log("adaaaadaddafa")
})
console.log("eeeeeeee")
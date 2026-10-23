var http=require('http')
var fs=require('fs')

http.createServer((req,res)=>{
    fs.readFile('sample.html',(err,data)=>{
        res.writeHead(200,{'Content-Type':'text/html'}) //{object and
        res.write(data)
        res.end()
    })

   
}).listen(7000)

// We are not using new because we're taking an already existing object of Node.js.}
        //eq and res are objects with properties and methods.
        //Content-Type is a property inside a new object that you pass to writeHead().
        //Braces {} just mean "here’s an object," not a function.
var http=require('http')
var fs=require('fs')
var url=require('url')

http.createServer((req,res)=>{

    var q=url.parse(req.url,true)
    console.log(q.pathname)
    if(q.pathname=='/')
    {
    fs.readFile('sample.html',(err,data)=>{
        res.writeHead(200,{'Content-Type':'text/html'}) //{object and
        res.write(data)
        res.end()
    })
    }else if(q.pathname=='/signup'){
    fs.readFile('signup.html',(err,data)=>{
        res.writeHead(400,{'Content-Type':'text/html'})
        res.write(data)
        res.end()
        })
    }
    else if(q.pathname=='/signupaction'){   
        res.writeHead(400,{'Content-Type':'text/html'}) // this to make server understand this is a html file 
        console.log(q.query)                
        console.log(q.query.lname)                                 
        //res.write('action')          
        //res.write('<h1>'+q.query.fname+'</h1>')
        res.write('<h1>WELCOME '+q.query.fname+' '+q.query.lname+' !<h1>')
        res.end()
   
    }
    else{
        res.writeHead(404,{'Content-Type':'text/html'})
        res.write('error')
        res.end()
    }
   
}).listen(7000,()=>{
    console.log('server started')
})
//here in the form to the url we pases the name..not the id oke
// id nd name can be given as diff name not necsaary to give same
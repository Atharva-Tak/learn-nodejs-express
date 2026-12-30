// HTTP module
const http = require('http')

const server = http.createServer((req, res)=>{
    // console.log(req)
    if(req.url === '/'){
        res.write('Welcome to our HOME page')
    }
    else if(req.url === '/about'){
        res.write('Welcome to our ABOUT page')
    }
    else 
        res.write('<h1>OOPS!!</h1>\
                   <p>The page could not be found</p>\
                   <a href="/">home</a>\
                   <a href="/about">about</a>') //can also send html!!
    // res.write('Welcome to our home page')
    // res.end()
    // OR
    // res.end('Welcome to  our home page')
    res.end()
})

server.listen(5000) //port
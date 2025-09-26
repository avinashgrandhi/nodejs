const http = require('http');

const server = http.createServer((req,res) =>{

    if(req.url === '/'){
        res.end('Welcome to our page')
    }
    else if(req.url === '/about'){
        res.end('Here is about our history');
    }
    else{res.end(`
        <h1>Oops!</h1>
        <p>We cant find this page</p>
        <a href="/"> back to home page </a>
        `)
    }
    
})

server.listen(5000);
//HTTP MODULE 

const http = require('http');

const server = http.createServer((req,res)=>{
    // res.write('Welcome to my home page');
    // res.end();
    try{
        if(req.url==='/'){
            res.write('Welcome to my home page');
            res.end();
        }
        else if(req.url === '/about'){
            res.write('This website is to test out a server i created with node js');
            res.end();
        }
        else{
            res.write(`
                <h1>Oops can't find the page you're looking for! </h1>
                <a href='/'>Home Page</a>
            `);

        res.end();
    }
    }
    catch(error){
        console.error(error);
    }

})

server.listen(4500);
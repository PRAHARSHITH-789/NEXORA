const http=require('http');
const server=http.createServer((req,res)=>{
    res.writeHead(200,{'Content-Type':'text/plain'});
    res.end('Hello World\n');
if(req.url==='/' && req.method==='GET'){
    res.write('Welcome to the Home Page\n');        }

}   );


server.listen(3000,()=>{
    console.log('Server running at http://   localhost:3000/');
}       );          

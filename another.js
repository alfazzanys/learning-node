const http = require('http');
const fs = require('fs');

const server = http.createServer((req,res) => {
  console.log(`hehehe is ${req.url} hohohoho is ${req.method}` );

  res.setHeader('content-type','text/html');

  let path = './views/';
  
  switch(req.url) {
    case '/':
      path += 'index.html'
      res.statusCode = 200;
      break;
    case '/about' || './about-me':
      path += 'about.html'
      res.statusCode = 200;
      break;
    default:
      path += '/404.html'
      res.statusCode = 404;
      break; 
  }
  fs.readFile(path, (err, data) => {
    if(err){
      console.log(err);
      res.end();
    }else {
      res.write(data);
      res.end();
    }
  });
  
});

server.listen(3000,'localhost', () => {
  console.log('ah ya 3m');
});
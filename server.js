/*
  1. make a server throuh require http 
  2. import fs to readfiles 
  3. create a server 
  4. set headar 
  5. switch case for routing 
  6. read file throuh fs don't froget to add path  
  7. lisent server 
  8. don't forget to read and write 
  9. status code 
  10. redirect using setHeadr 
  11. insert lodash library 
  12. random number using lodash 
  13. run function only once using lodash 
*/


const  http = require('http');
const  fs = require('fs')
const _ = require('lodash');
const port = 3000; 
const hostname = '127.0.0.1';


const server = http.createServer((req,res) => {
  res.statusCode = 200;
//lodash 

const randomnum = _.random(0,20); // insert a random number to console 
console.log(`the random number is ${randomnum}`);

const greet = _.once(() => {
  console.log(`hello world!`);
});

greet(); // first time will execut 
greet(); // 2nd time will not execut 


  res.setHeader('Content-Type', 'text/html');

  let path = './views/';

  switch (req.url) { 
    case '/':
      path += 'index.html'
      res.statusCode = 200;
      break;
    case '/about':
      res.statusCode = 200;
      path += 'about.html';
      break;
    case '/about-me': 
      res.statusCode = 301;
      res.setHeader('Location', '/about'); // redirct to 127.0.0.1/about page 
      res.end();
      break;
    case '/shehab':
      res.statusCode = 301;
      res.setHeader('Location','/about');
      res.end();
    case '/test-nodemon': // redirect just for testing nodemon 
      res.statusCode = 301;
      res.setHeader('Location', '/about');
      res.end();
      break;
    case '/test': // anothr test for nodemon
      res.statusCode = 301;
      res.setHeader('Location', '/about');
      res.end();
      break;
    default:
      path += '404.html';
      res.statusCode = 404;
      break;
  }
  
  fs.readFile(path,(err,data) => { 
    if(err){
      console.log(err);
      res.end();
    } else { 
      res.write(data);
      res.end(); // also we can add here [data] but it's not preferd to do it 
    }
  });


});

server.listen(port,hostname, () => {
  console.log(`server is running at http://${hostname}:${port}/`);
});
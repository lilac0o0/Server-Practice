// ------ COPY PASTE CODE ------- 

/* ------ CODE COMMENTED ------ 

const { createServer } = require('node:http');
const hostname = '127.0.0.1';
const port = 3000;
const server = createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain');
  res.end('Hello World\n');
});
server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});

------ END OF CODE COMMENT ------ */


/* ------ ANSWERS TO QUESTIONS ------
. Depending on the changed port the website should still excecute, but now using a different port
. Depending on the status code the webpage could not respond since it would be sending requests to the wrong port
. Website does not load and Code crashes (Since no other devices are seen, this is a loopback IP)
. No isses if changed everywhere
. Should also me no issues except with the content presented in the webpage that is if we update the res.end
*/

// ------ SECTION TWO ------ 

/* same as creating the server the other way

const server = http.createServer();
server.on('request', (request, response) => {
  // the same kind of magic happens here!
});

*/

/*

const { constants } = require('node:buffer');
const http = require('node:http');
const server = http.createServer((request, response) => {
    const { headers, method, url } = request; // The URL is the full URL without the server, protocol or port.
    // const { headers } = request; // all headers represented in lower case
    // if headers are repeated they are represented by comma seperated strings
    // rawHeaders - duplicates not removed, not in all lower case 
    const userAgent = headers['user-agent'];
    // POST or PUT requests for something like a body to do this we need to listen through the [ReadableStream] Interface
    // must listen to the 'data' and 'end' events, Data representing the [Buffer]
    let body = [];
    request
        .on('data', chunk => {
            body.push(chunk);
        })
        .on('end', () => { // POTENTIAL ISSUE
            body = Buffer.concat(body).toString();
            // at this point, `body` has the entire request body stored in it as a string
        })
        .on('error', err => {
            // This prints the error message and stack trace to `stderr`.
            console.error(err.stack);
        });

}).listen(8080);

*/

/*

const http = require('node:http');

http
  .createServer((request, response) => {
    const { headers, method, url } = request;
    let body = [];
    request
      .on('error', err => {
        console.error(err);
      })
      .on('data', chunk => {
        body.push(chunk);
      })
      .on('end', () => {
        body = Buffer.concat(body).toString();
        // BEGINNING OF NEW STUFF

        response.on('error', err => {
          console.error(err);
        });

        response.statusCode = 200;
        response.setHeader('Content-Type', 'application/json');
        // Note: the 2 lines above could be replaced with this next one:
        // response.writeHead(200, {'Content-Type': 'application/json'})

        const responseBody = { headers, method, url, body };

        response.write(JSON.stringify(responseBody));
        response.end();
        // Note: the 2 lines above could be replaced with this next one:
        // response.end(JSON.stringify(responseBody))

        // END OF NEW STUFF
      });
  })
  .listen(8080);
*/
/*
const http = require('node:http');

const http = require('node:http');

http
  .createServer((request, response) => {
    let body = [];
    request
      .on('data', chunk => {
        body.push(chunk);
      })
      .on('end', () => {
        body = Buffer.concat(body).toString();
        response.end(body);
      });
  })
  .listen(8080);
// request object is a ReadableStream
// response is the WritalStream
*/


  const express = require('express')
  const app = express()
  app.get('/',function(req, resp){
    resp.send('Hello world')
  })
  app.listen(8090)

/*

const http = require('node:http');


http
  .createServer((request, response) => {
    if (request.method === 'POST' && request.url === '/echo') {
      request.pipe(response);
    } else {
      response.statusCode = 404;
      response.end();
    }
  })

*/
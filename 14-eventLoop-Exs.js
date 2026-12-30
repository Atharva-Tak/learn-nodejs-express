// EVENT LOOPS:
// For more info go to nodejs.dev/learn/the-nodejs-event-loop or on youtube 'What the heck is event loop anyway' by JSConf 
// or 'Everything you need to learn about nodes event loops' by node.js themselves 

// Single thread ops happen in JS i.e. line by line execution so we use offloading

// Offloading to the browser - we only execute the immediate tasks and then 'offload' the time consuming tasks to the 
// browser so that it can exe that task when it has time so we save time and the single thread of JS is free to do next immediate tasks

// Basically it works how we do we first tend to do tasks that require less time and then after that we take on harder tasks
// Here too the immediate tasks are set to execute first and the time consuming tasks are put at the end of the line to execute
// Ex: app -> many users -> many requests -> one request involves time consuming task like database crawling -> gets put at the end of the line -> simple fast tasks get executed first

// SO HERE, event loops are our BEST FRDS coz with its help we can offload time consuming ops and keep ALL users happy  

// EXAMPLE 1:
const { readFile, writeFile } = require('fs')

console.log('started a first task')
// CHECK FILE PATH!!!!
readFile('./content/first.txt', 'utf8', (err, result) => {
  if (err) {
    console.log(err)
    return
  }
  console.log(result)
  console.log('completed first task')
})
console.log('starting next task')
// IMP!!!
// This is asyn read file as we have alr seen, and the op is;

// started a first task
// starting next task
// result
// completed first task

// This is because the immediate tasks of console.log were executed first and the readFile being a asyc function 
// and therefore the event loop will offload this task to another system in this case the file system
// So we start reading the file and then run that readFile wali line and then offload the result and 
// only when i get back to the result i.e when the FS returns the result or error THEN run the call back  


// EXAMPLE 2:
// started operating system process
console.log('first')
setTimeout(() => {
  console.log('second')
}, 0)
console.log('third')
// completed and exited operating system process

// Here you'd coz the setTimeout is set to '0' seconds it will execute right away and then think that the op is :
// first
// second
// third
// BUT NO it is:
// first 
// third
// second
// THis is because tho the setTimeout is set to 0 secs it is STILL a async function and therefore it gets offloaded 
// and the immediate tasks of logs get exe first

// EXAMPLE 3:
setInterval(() => {
  console.log('hello world')
}, 2000)
console.log(`I will run first`)

// Here the process stays alive unless we kill Process using CONTROL + C or an unexpected error occurs
// And again the log runs first and the setInterval being async gets offloaded and then since there are no 
// immediate tasks anymore it keeps running that async function

const http = require('http')

const server = http.createServer((req, res) => {
  console.log('request event')
  res.end('Hello World')
})

server.listen(5000, () => {
  console.log('Server listening on port : 5000....')
})

// Here too the .listen is a async function and essentially we are telling EVENT LOOP to KEEP LISTENING for requests on the server
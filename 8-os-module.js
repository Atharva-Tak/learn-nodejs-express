// OS module: built in module that provides multiple useful methods and properties 
// for interacting with the OS and the server   

// general setup for external and built in modules is quite similar and demonstrated as follows

const console = require('console');
const os = require('os') //No ./os so that node knows that it is a built in module
// Here all the properties are within os but;
// You can also use destructuring to get only a specific property from os 
// const {userInfo} = require('os')

// Info about the current user;
const user = os.userInfo();
console.log(user);

// To get the system uptime;
console.log(`The System Uptime is ${os.uptime} seconds`)
// above method returns the system uptime in seconds 
// FYI the seconds returned are in 100s 
// i.e. instead of incrementing the min counter at 60 it does it at 100

const currentOS = {
    name: os.type(),
    release: os.release(),
    totalMem: os.totalmem(), 
    freeMem: os.freemem()
}

console.log(currentOS)
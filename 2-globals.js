// Globals: 
// These are variables, objects, or functions that are available throughout your JavaScript environment 
// without needing to import or define them in every file.
// Basically, these are like built-in facilities provided by the JavaScript runtime, rather than things 
// you create and import yourself.

// Some IMP globals:
// console - for simply printing to the console 
console.log(__dirname) // __dirname - directory for current module(its provided for commonJS)
console.log(__filename) // __filename - File path of the current module(its provided for commonJS)

// Similarly some functions like the setTimeout and setInterval are also accesible here as globals;
setInterval(()=>{
    console.log("Hello World!")
}, 3000)

// An important one is "process", which provides information about and control over the running Node.js process;
console.log(process.version); // Node.js version
console.log(process.platform); // Gives the OS 
console.log(process.cwd()); // gives the current working directory
// We need ts since rn, we are experimenting on our local machine but since node.js is used for apps that are hosted 
// using platforms like the Digital Ocean, the servers are different i.e. the environments are different  


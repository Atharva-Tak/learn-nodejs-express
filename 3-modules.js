// Modules:
// Node uses CommonJS under the hood, and in node, every file is a module by default
// Modules - Encapsulated code of which we can share only what we want

// As you can see the code is starting to get bigger so we move stuff 
// into different files to stop one file from becoming too complex
// You'll ofc execute only one file but ur code will be split into different modules

// Moved to 4-names.js
// secret = "SUPER SECRET"
// atharva = "atharva"
// job = "job"

// Moved to 5-utils.js
// const Hello = (name)=>{
//     console.log(`Hello ${name}`)
// }

// Now by itself this would'nt work;
// Hello(atharva)
// Hello(job)

// We will need to import stuff needed for it from the respective files, But how?
// Using the global require()

const names = require('./4-names.js')
// side effect of importing/requiring a module:
// require executes the given file because the module.export line need to 
// get executed in order for us to get it's data and therefore the problem 
// of console.log(module) being executed
// Also even if a module does not have anything exported, if you require() it or use import (ES6),
// it will the module if it has any funcitons that it has invoked or any other funtionality
// i.e. the top level code meaning code in the module but not inside a function or a block 
// thus the invokation works when you require a module and it does not have anything exported

console.log(names); //ES6 syntax for JS object
// Therefore:
// Hello(names.atharva)
// Hello(names.job)

// But still Hello() was not imported and hence an error:
const Hello = require('./5-utils.js')
Hello(names.atharva)
Hello(names.job)

// Again you can also do; (ES module)(BUT ONLY ONE MODULE's SYNTAX AT A TIME)
// import * as names from './4-names.js' [1]
// OR
// import { atharva, job } from "./4-names.js"; // [2]
// import {Hello} from "./5-utils.js";
// import FunctionToSayHi from "./5-utils.js";
// here Hello can be any identifier since it was default exported
// By [1];
// Hello(names.atharva)
// Hello(names.job)

// By [2];
// Hello(atharva)
// Hello(job)
// Default export hello;
// FunctionToSayHi(atharva)

// Export as you go;
const data = require('./6-ExportAsUGo.js')
console.log(data);


// The reuire and import both of them are evaluated before the file currently 
// executing and therefore if you put log("exporting file start") and 
// log("exporting file end") before and after export then this will be executed first 
// then the importing file  
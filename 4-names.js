// We dont want to share this to any external file
// secret = "SUPER SECRET" You can export these by the CommonJS i.e. 
// exports = {} method w/o declaring them as variables 

// BUT for ES module we need to declare them as variable before; (not neccesarily only in ts but also in commonJS too its js tht we are in non strict mode)
// What it means to say is that we can directly assign a value to the module.exports in commonJS whereas in ES6 we need to declare them beforehand or export 
// them as they are declared
// export const secret = "SUPER SECRET"
const secret = "SUPER SECRET"

// We can share this
// CommonJS:
// atharva = "atharva"
// job = "job"
// ES
const atharva = "atharva"
const job = "job"


// Therefore, since a file is a module we can only share the stuff we want to share
// Which we can do as
// - - - - - IMP - - - - - 
// console.log(module) 
// - - - - - IMP - - - - - 
// From above you can see the 'exports' key has an {} as a value,
// since from this module we are not sharing anything i.e. exporting anything

// So, how to export?
// Access the exports property of the module object and assign what you want to share
// - - - - - IMP - - - - - 
// module.exports = {atharva, job}
// - - - - - IMP - - - - - 
// NOTE: This is an ES6 syntax since the key and value are the same 
// for an object and it will be shared as {atharva: "atharva", job: "job"} 

// Now go to the file you want to share this to and then import it there.

// You can also do;
export {atharva, job};

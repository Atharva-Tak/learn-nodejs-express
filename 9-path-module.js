// Path Module

const path = require('path')

console.log(path.sep) //returns the dir seperator i.e. / on windows

const filePath = path.join('/content///', 'sample///', 'text.txt') //normalises it i.e. cleans it
console.log(filePath)

const baseName = path.basename(filePath)
console.log(baseName) // the last name after a / in above case text.txt

// IMP: to get absolute paths
// const absolute = path.resolve(__dirname, 'content', 'sample', 'text.txt')
const absolute = path.resolve(__dirname, filePath)
console.log(absolute) //from the root to the base name
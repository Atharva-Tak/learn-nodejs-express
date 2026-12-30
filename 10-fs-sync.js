// file module

// can be done a/synchronously 

// synchronous ones;
const {readFileSync, writeFileSync, read} = require('fs')
console.log('Start')
// 2 paras path to file to be read and what is the encoding of that file(generally utf8)
// (if not given sm along the lines of a buffer 48 65 6c ... will be the o/p, which is nothing 
// but the raw binary/hexa bytes of the individual characters and biffer is a node.js object 
// which stores raw binary data or bytes)
const first = readFileSync('./content/first.txt', 'utf8') 
const second = readFileSync('./content/second.txt', 'utf8')

console.log(first)
console.log(second)

const third = writeFileSync('./content/resultOfSyncFS.txt', `Here is the result: \n${first}, \n${second}`) 
// Again 2 paras one is the file path and then the string you want to write in the file
//will create the file if not present and overwrite if already there

// If you want to append stuff you pass another para as {flag: 'a'}
writeFileSync('./content/resultOfSyncFS.txt', 'This is appended content by using the {flag: \'a\'}', {flag: 'a'})
console.log('Done with the task')
console.log('Starting with the next one')

// BUT as you know in sync tasks the next task does not start until the current finishes and if the 
// current task takes too much time then the others will have to wait a long time to be executed 
// ex: the above first, second and third read/write ops say take a lot of time then only the final 
// logs can be executed
// Also the first read file op takes some time and then the second ones takes time too so lot of time
// is wasted so instead both should be done simultaneouly
// also what if our application is serving multiple users? if one user does the read/write then node 
// cant serve other users while the 1st user's tasks are completed and thus all users should be able 
// to use the application simultaneously
// AND AS YOU KNOW THAT is where the async tasks come into play...!
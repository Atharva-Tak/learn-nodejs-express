// file module
// First do the Bro code's JS's Async revision and then come!!
// can be done a/synchronously 

// // asynchronous ones;
// const {readFile, writeFile, write} = require('fs')
// console.log('Start')
// // Uses callbacks in addition to the 2 paras in sync wale functions which as you know 
// // call them when we're done with a specific functionality
// readFile('./content/first.txt', 'utf-8', (err, result)=>{
//     if(err){
//         console.log(`You got the error as: \n${err}`)
//         return
//     }
//     console.log(result)
// })
// // BUT AS YOU KNOW THIS LEADS TO CALLBACK HELL
// // Ex:
// // In an application of this say you must access another file after a file has been read then;
// readFile('./content/first.txt', 'utf-8', (err, result)=>{
//     if(err){
//         console.log(`You got the error as: \n${err}`)
//         return
//     }
//     const firstResult = result
//     readFile('./content/first.txt', 'utf-8', (err, result)=>{
//         if(err){
//             console.log(`You got the error as: \n${err}`)
//             return
//         }
//         writeFile('./content/resultOfAsyncFS.txt',
//                   `Here is the result: \n${firstResult}\n${result}` /*{flag: 'a'}*/,
//                   (err, result)=>{
//                     if(err){
//                         console.log(err)
//                         return
//                     }
//                     console.log(result) //undefined ofc coz we re not expecting anything back
//                     console.log('Done with this task')
//                 })
//     })
// })
// console.log('starting the next task')
// Above is the starting of a callback hell

// SOLUTION??!!:
// AS WE KNOW PROMISES!!

// A better solution to the above problem and the blocking code problem in "14" is to convert the above into promises and setting up aysnc and await 

// To simpllify the above code;
// const { resolve } = require('dns')
// const { readFile, writeFile, write } = require('fs')
// const { reject, get } = require('lodash')

// readFile('./content/first.txt', 'utf-8', (err, result)=>{
//     if(err)
//         return
//     else
//         console.log(result)
// }) // Async function but can lead to call back hell so convert it into a promise

// const getText = (path)=>{
//     return new Promise((resolve, reject) => {
//         readFile(path, 'utf-8', (err, result)=>{
//             if(err)
//                 return
//             else
//                 console.log(result)
//         })
//     })
// }

// getText('./content/first.txt').then(result => console.log(result)
//                               .catch((err)=>console.log(err)))

// BUT THIS STILL IS NOT ENOUGH IF WE WERE TO PERFORM WRITE OR TWO ACCESS AS IN THE ABOVE EXAMPLE SO;
// const start = async()=>{
//     try{
//         const first = await getText('./content/first.txt')
//         const second = await getText('./content/second.txt')
//         console.log(first)
//         console.log(second)
//         // SO MUCH CLEANER w/o nesting 
//     }
//     catch(error){
//         console.log(error)
//     }
// }
// // SO NOW ONLY ONCE the promise is RESOLVED Then only we will get our responce
// start()

// NOW notice prevly when we had to set up the call backs we had to nest everything but now no need

// You can also do this using the .promisify method from the built in module util to directly make the 
// readFile return a promise and use it along with async and await

// const util = require('util')

// const readFilePromise = util.promisify(readFile)
// const writeFilePromise = util.promisify(writeFile)

// const start = async()=>{
//     try{
//         const first = await readFilePromise('./content/first.txt', 'utf-8') // we need to pass utf-8 now coz the readFile fn itself has been promisified and not wrapped in a fn like getText
//         const second = await readFilePromise('./content/second.txt', 'utf-8')
//         await writeFilePromise('./content/resultOfAsyncFS.txt', `THIS IS AWESOME: \n${first} \n${second} `)
//         console.log(first)
//         console.log(second)
//         // SO MUCH CLEANER w/o nesting 
//     }
//     catch(error){
//         console.log(error)
//     }
// }
// start()

// OOOORRRRRRRR directly require().promises
const {readFile, writeFile} = require('fs').promises

const start = async()=>{
    try{
        const first = await readFile('./content/first.txt', 'utf-8') // we need to pass utf-8 now coz the readFile fn itself has been promisified and not wrapped in a fn like getText
        const second = await readFile('./content/second.txt', 'utf-8')
        await writeFile('./content/resultOfAsyncFS.txt', `THIS IS AWESOME: \n${first} \n${second} `)
        console.log(first)
        console.log(second)
        // SO MUCH CLEANER w/o nesting 
    }
    catch(error){
        console.log(error)
    }
}
start()


// THUS THIS APPROACH IS MORE READABLE THAN THE CALL BACK HELL THAT WOULD OTHERWISE
// WOULD HAVE BEEN CREATED
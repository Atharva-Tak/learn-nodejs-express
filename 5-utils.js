const Hello = (name)=>{
    console.log(`Hello ${name}`)
}

module.exports = Hello
// OR
// export {Hello}
// OR
// export default Hello
// Default allows you to import anything with whatever name you want 
// but there can be only one default export per file
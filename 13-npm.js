// NPM

// Imaging ur building an app and it requires to have a slider component;
// you have two options;
// 1. To build it from scratch 
// 2. Go to google and then use other's codes or from libraries like bootstrap which is essentially 
// the same, this is because someone out there required to have that as well and decided to share 
// it with people online

// NPM - node package manager
// Installed automatically with node, it allows us to do three things:
// 1. reuse our own code in another project
// 2. use code written by other developers
// 3. share our own solutions with other developers too

// An NPM project is hosted at npmjs.com where you can find everything from useful utility functions 
// to full blown frameworks

// A typical node project will have more than a few npm packages installed

// npm calls the reusable code called a package(modules, dependencies used interchangebally when talking
// about shareable JS code) which is essentially a folder that contains a JS code 

// NO QUALITY CONTROL IN THE NPM REGISTRY
// i.e. anyone can publish anything so its up to you to sniff out useless packages
// To help in this you can check the no. of downloads it has i.e. is it popular then theres a good 
// chance that it is "battle tested" and ready to go

//  -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- 
//  -- -- -- -- -- -- -- -- IMPLEMENTATION -- -- -- -- -- -- -- -- -- -- -- 
//  -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- 

// npm - it is a global command which comes with npm when you install node
// npm --version - to check the npm version

// local dependency - use it only in this particular project
// npm install(or i) <packageName> 
// npm uninstall <packageName> or the nuclear approch in which you directly delete the node_modules folder and package-lock.json manually 
// and only keep package.json and the next time you only run "npm install"  

// global dependency - use it in any project
// npm install -g <packageName>
// OR
// sudo npm install -g <packageName>
// Use ts when you have a package tht you require to be used in multiple projects, like nodemon, so tht we dont 
// have to reintsall useful packages when we work on different projects interchangeably
// so ex: npm i -g nodemon

// package.json - it is the manifest file which contains important info about the project or packages
// There are multiple ways to creating this file;
// 1. You can manually create an empty file and then write info in a json format
// 2. you can use the 'npm init' command which asks you some required info about the package like its name 
// in the terminal itself, if you dont want or know about a specify property you can then press enter to 
// skip that entry and then it will use a default value for it
// 3. you can also use the -y flag along with 'npm init' as 'npm init -y' which sets everything to default 

// If you quikly want to make a new project with the default info then 3 is faster

// You can go to the package.json file and edit info too

// Now if you install any packages then thier names will be added to the dependencies 
// values in the package.json file
// Ex: npm i lodash -> before: nothing, after: "dependencies": { "lodash": "^4.18.1" } is added 

// NOTE: If you can to eventually publish this package then the name needs to be unique and need to 
// make sure that you can see a package with the same name

// ALL THE DEPENDENCIES ARE STORED IN THE "NODE MODULES FOLDER" which is created and maintained by npm

// NOTE: for lodash a single folder is created in the node modules folder coz it doesnt have other 
// dependencies that it itself depends on but for larger packages like bootstrap other packages also 
// need to be installed in order to get bootstrap to work so all the related packages are also 
// automatically installed and stored in the node modules folder

const _ /*Common Convention*/= require('lodash') //its a simple utility library having useful methods
// Example: 
const items = [1, [2, [3, [4]]]]

const newItems = _.flatMapDeep(items)
console.log(newItems) // give a neat array where there is no nesting 
console.log('Hello World')

// NOTE: !!!!!!!!
// Here in the package.json we have the dependencies that were used in this project so when we puch all these 
// files up to the remote repo, the one cloning it will only have to run 'npm install' so that the dependencies 
// in the package.json file are automatically installed on the users device 
// !!!!!!!!!!!!!!

// DEV DEPENDENCIES:
// Can be installed as 'npm install <packageName> -D' OR 'npm install <packageName> --save-dev'
// Ex: 'npm install nodemon -D' to install the package nodemon as a dev dependency
// But why do we need dev dependencies, to js make stuff more convenient in the DEVELOPMENT stage, BECAUSE in the PRODUCTION stage we 
// will be using more secure stuff to do things 
// Ex: We cant use nodemon to start servers which are already on the digital ocean, we will use something much more robust and secure 

// SO THIS ALSO GOES IN .gitignore AND WE DO NOT PUSH IT, IT'S JUST FOR CONVENIENCE AT THE DEVELOPMENT STAGE i.e. while creating the app 
// but once it is in production stage we only share the packages that the app is using 

// Now in the package.json we can edit or add custom commands for certain things Ex: You can add "start": "node app.js" value for the "scripts" key 
// and then you can run a node project using "npm start" ofc ts is not a suitable ex since node app.js itself is rly short and easy to remember but 
// still it demonstrates tht we can do ts stuff   
// Another example is using "dev": "nodemon app.js", but for this you cant js do "npm dev", but instead you need "npm run dev" i.e. run is needed explicitly 
// i.e. sm commands work directly but some need run

// package-lock.json:
// As we know our dependencies have versions and some of the dependencies have dependencies on thier own with each of those having versions as well
// Now consider the person who gets ur project, you prolly want them to have the same exact setup since as the versions change so do the functinalities as well
// And running the app on those differing versions can cause bugs in the app
// THAT IS WHY YOU HAVE THE PACKAGE-LOCK.JSO; in which you have specific versions for all the packages and their own packages as well 


// VERSION CONVENTIONS TO KEEP IN MIND:
// Usually say in 4.17.20 it can be thought of as a contract between us, people using the package and the person who created the package
// The first no. i.e 4 is a major change meaning that if this changes then there are changes that can break our app called breaking changes
// The second no. i.e 17 is a minor change meaning that this should not cause any breaking changes tho there still is a probability
// The last no. 20 is usually just a batch for the bug fix
// THIS IS HOW YOU SHOULD PUSH CHANGES TO GIT I.E IN THE MSG YOU SHOULD MENTION OR LABEL PUSHES OR COMMITS WITH THIS FORMATING OF VERSIONS  
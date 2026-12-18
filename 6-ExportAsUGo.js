// here you can directly set up a property for the exports object as;
module.exports.items = ["Item1", "Item2"]

// OR if some applications require;
const person = {
    name: "Atharva",
    age: 25
}

module.exports.singlePerson = person

// Hence we are exporting on the go as we declare each datum
// i.e. instead of declaring stuff and then selectively exporting 
// them we are directly creating/setting up new properties that 
// correspond to exports in the exports value in the module object
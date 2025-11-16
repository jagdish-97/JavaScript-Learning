//Function is a block of reuseable code that perform a specific task
//Function declaration
function greet(name){
    return (`Hello ${name}`);
}

console.log(greet("Jagdish"))


// function experssion : This is the way of creating function and storing it inside the variable
const fun = function write(name){
    return (`Written by ${name}`);
}
console.log(fun("Jagdish"));

//arrow function : This is a function which is mostly used in now a day this is a concept in Es6
// syntax: const variableName = ()=>{}

const arrName = (naam)=>{
    return `Hello, ${naam}`;
}
console.log (arrName("ArrowJagdish"))

const arrName1 = nam=>`Hello another arrow function method ${nam}`
console.log(arrName1("Jack"))
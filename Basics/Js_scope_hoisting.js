/*
Scope: It determine the accessibility of variables.
In JS variable have 3 types of scope:
*/ 
//1. Global scope: Variable declared globally(outside any block or function) have global scope. Global variable can access from anywhere in a js program.
let name = "Jagdish";
function greet(){
    console.log(`Hello ${name}`)
}
greet();

//2. local scope/ function scope : Each javascript function have their own scope, it should be declared inside a function and it should be access within that function. Once variable declared inside the function it not access from outside of the function.

function name1 (){
    let nam = "Jagdish!";
    console.log(`Hello ${nam}`)
}
name1()

//3. Block Scope: It means that any variable declared inside the {} can be accessed only inside that block, not outside

{
    let a = "You";
    console.log(a)
}
// NOTE:   var is not a block scope, it is a function or global scope


/*
Hoisting: Hoisting in Javascript default behaviour of moving variable and function declarations to the top of their scope before the code runs.
*/

console.log(b);
var b;   // the output is undefined

// let and const
console.log(c);
let c =10 ;   // it give referenceError variables are hoisted but they are stored in the Temporal dead zone(TDZ) until the line of declare. 

/* NOTE: Only declaration are hoisted 
    .   Iniialiation (assigning value)is not hoisted.
    .   Only var, let and const declarations and function declarations are hoisted.
*/

// Function Hoisting 
greet0();   // throught this way hoisting will happening
function greet0(){
    console.log("Hello !")
}
greet0();

// but this way hoisting is not happening
greet1(); // Because greet is treated like a variable.
const greet1 = ()=>{
    console.log("Hello- arrowFunction")
}

// Function expression 
greet2();  // This way also the same hoisting is not happening
const greet2 = function(){
    console.log("Hello!")
}

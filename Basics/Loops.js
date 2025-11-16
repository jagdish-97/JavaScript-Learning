// loop is a excution a block of code repeatedly as long as a certain condition is true

//1 for loop
/*
Used when you know how many time you want to run the code.
for loop only used in iteration numbers and array using index
syntax:
for (initalization; condition; increment/decrement){
code to run
}
for example:
*/
for (i=0; i<10; i++){
    console.log("numbers:", i)
}

let arr = [30, 0, 'Jagdish']
for (i =0; i<arr.length; i++){
    console.log(arr[i])
}

//for in loop
/**
 syntax :
 for (variable in object){
    code to be excuted
 }
    it is only work on object
    example:
 */
let person = {
    name : "Rohit",
    age:29,
    address:'PB'
}
for (let i in person){
    console.log(i +": " + person[i]);
}

/**
 for of loop
 It is work on simple string and array also
 syntax:
 for (variable of iterable){
    code to be executed
 }
    example:
 */

let str = ["Jagdish", "Satya", "Rohit"]
for (let i of str){
    console.log(i);
}
//real world example

let students = [
    {
        name:"Jagdish",
        age: 28,
        address:"PB"
    },
       {
        name:"Satya",
        age: 30,
        address:"PB"
    },
       {
        name:"Rohit",
        age: 29,
        address:"PB"
    }
]
for (let student of students){
    console.log(student.name + " is " + student.age + " Years old" +"," +"He is Form "+student.address);
}

/*
while loops:
when ever the condition is true this loop will run when the condition is false then this loop will be exits
syntax:
while(condition){
    code to be executed
}
    example:
*/
let y = 0;
while (y<=5){
    console.log (y);
    y++;
}

/**
 do while loops:
 In this loop file it will executed the code after that it will check the condition.

 syntax:
 do {
    code to be executed
 } while ();
  Examples:
 */

  let d = 0
  do {
    console.log(d)
    d++
  } while(d<5)

    // real life example  this will not working in vscode it should be work on browser

let password = "";
let correctPassword = "admin"
do {
    password = prompt("Enter Your Password")
} while(password !==correctPassword);
console.log("Access Granted ")
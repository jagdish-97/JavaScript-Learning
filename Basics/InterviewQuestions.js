// 1. How to comments in js
//single line comment
//let name='Jagdish'
let name ='Jagdish'
/**
 this is multi line comment
 */


 //2.what are the string and how they work in javascript
/** string are for storing text within the quotes,Strings in JavaScript are immutable — meaning once created, they cannot be changed directly.You can only create a new string when modifying.
 */ 
const name1 = "Jagdish"
const name2 = 'Jaggu'
const name3 = `Jack`

// 3. combining string
let name4 = 'Jagdish'
console.log(`Hello  ${name4}`)
console.log(`Hello  ${name4} ${name2}`)
console.log(`Hello  ${name4} ${name3}`)

// 4. converting number to string 
let num = 10
change = String (num)
console.log(num.toString())
console.log(change)
console.log(typeof change)

//5. Array inside object
let person ={
    namm :'jagdish',
    age:28,
    hobbies:['reading', 'playing']
}
console.log(person.hobbies[1])

//6. object inside array
let person1 = [
    {
        name:'You',
        age: 10
    },
     {
        name:'me',
        age: 1
    }
]
console.log(person1[1].name)

// 7. How ECMAScript is used today?
/**
 Ecmascript is the standard that defines how js language work
 in simple language js is a language and ecmascript is a rulebook that js follows
 */


 //Is JavaScript Synchronous or Asynchronous?
 /**
  Js is a synchronous and single-threaded by default but it can perform asynchronous operations using callbacks, promises and async/await.

  Single-threaded means JavaScript can execute only one task (one piece of code) at a time —
it has only one main thread of execution.
  */


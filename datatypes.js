/**
 A data type that tells the type of value a variable can hold.
 Primitive and non primative

 1. Primitive Data Types

These store single values — not objects, and they’re immutable.

| Data Type     | Example                            | Description                                       |
| ------------- | ---------------------------------- | ------------------------------------------------- |
| **Number**    | `let age = 25;`                    | Represents integers and decimals (e.g., 10, 3.14) |
| **String**    | `let name = "Jagdish";`            | Text values wrapped in quotes                     |
| **Boolean**   | `let isStudent = true;`            | Only `true` or `false`                            |
| **Undefined** | `let a;`                           | A variable declared but not assigned a value      |
| **Null**      | `let b = null;`                    | Represents an intentional empty value             |
| **BigInt**    | `let big = 12345678901234567890n;` | For very large integers                           |
| **Symbol**    | `let id = Symbol("id");`           | Unique and immutable identifier                   |

 2. Non-Primitive (Reference) Data Types

These can hold collections or complex structures.

| Data Type    | Example                                      | Description            |
| ------------ | -------------------------------------------- | ---------------------- |
| **Object**   | `let person = { name: "Jagdish", age: 25 };` | Key-value pairs        |
| **Array**    | `let fruits = ["apple", "banana", "mango"];` | List-like object       |
| **Function** | `function greet() { console.log("Hi!"); }`   | Reusable block of code |
 */

// string
let name = 'Jagdish'
console.log(name)
console.log(typeof name)   // typeof is used to know the type of the data.
//number
let num = 333;
console.log(num)
console.log(typeof num)
//boolean
let std = true
console.log(std)
console.log (typeof std)
//null
let empt = null
console.log(empt)
console.log(typeof empt)  // when we check the type of the null it show object
//undefine
let abc ;
console.log(abc)
console.log(typeof abc)
// bigint
let biginteger = 23443234n
console.log(biginteger)
console.log(typeof biginteger)
//symbol
let symboluni   = 
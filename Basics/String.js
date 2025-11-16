/*
String : A String is a zero or more characters written inside quotes and it is used to store and represent the text
     we can write letter, number, space, special character also

String declaration :
*/
let a = "jagdish";// static string
let b = 'Jagu';// static string
let c = `Jack ${b}`;// after es6 backtick will has introduced and it is a dynamic string, dynamic string means within this backtick we can write js.
console.log(a)
console.log(b)
console.log(c)

//Concatination of String

console.log(a + " "+ b)  // This is how we can concatination the string

//template literals
console.log(`${a} and ${b}`);

// Escape Character
//   \n
let w = "Hello\nworld";
console.log(w);

//   \'
console.log("It\'s a good day");

// \"
console.log("He said \"Hello\"");
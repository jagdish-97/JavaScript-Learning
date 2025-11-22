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

/// String methods
let str = "Hello"
console.log(str.length)

// String Lowercase and UpperCase
let str1 = "Jagdish"
console.log(str1.toLowerCase());
console.log(str1.toUpperCase());

// charAt() method this is to find and get the character based on given number to the string
console.log(str1.charAt(3));

// indexOf() this method is used to get the number which place the character is assign for example:
console.log(str1.indexOf("a"))

//include() method  this menthod confirm the character/ word either is appear in that word or not for example and the output should comes in boolean.
console.log(str1.includes("h"));

//slice(): This method are used to extract a part of the string without modifying the original string and it support the negative indexes and return a new string
// syntax : string.slice(start, end);
console.log(str1.slice(2, 5))
console.log(str1.slice(4))
console.log(str1.slice(-4, -2))

// substring(): this method also extract the part of a string but does not support negative indexes 
// syntax: string.substring(start, end)
console.log(str1.substring(-3, -1)) // this is not supported
console.log(str1.substring(4, 6))

// replace: This method is used to replace the word
console.log(str1.replace("Jagdish", "Hello"))

// split(): This method is used to split between two different words this should be converted into array and the typeof is object
let word = "html,css,js"
w = word.split(",")
console.log(word.split(","))
console.log(typeof(w))

//trim(): this method is used to remove the space form the given word or sentance
let tri = "Hello world!    "
console.log(tri.trim())

// Concatenation : this is used to add 2 different strings
let v ="Hello"
let n = " World"
let t = str.concat(n)
console.log(t)




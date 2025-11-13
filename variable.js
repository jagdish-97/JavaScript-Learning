/* variable is a container in  which we can store the data like string, list, number etc
variable are 3 types in JS 
. var
. let
.const

Based on the latest ecma script 6 onlyy use let and const


*/

//var
// var j = 10
// var j =20
// console.log(j)
{
    var x =4;
}
console.log(x)
/*
Variables declared with var inside a { } block can be accessed from outside the block:
{
  var x = 2;
}
x CAN be used here 

Difference Between var, let and const
Scope	Redeclare	Reassign	Hoisted	Binds this
var	      No	    Yes	        Yes	    Yes	    Yes
let	      Yes	    No	        Yes	    No	    No
const	  Yes	    No	        No	    No	    No
*/

/*

The let keyword was introduced in ES6 (2015)

Variables declared with let have Block Scope

Variables declared with let must be Declared before use

Variables declared with let cannot be Redeclared in the same scope

*/

let a = 10;
{
    let a =0;
    console.log(a)
}
console.log(a)


/*
The const keyword was introduced in ES6 (2015)

Variables defined with const cannot be Redeclared

Variables defined with const cannot be Reassigned

Variables defined with const have Block Scope
*/

const c = 10;
c =12
{
    const c= 3;
    console.log(c)
}
console.log(c)
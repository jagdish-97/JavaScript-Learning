// Arithmetic operator

a = 10
b = 5

console.log("add :", a + b);
console.log("sub :", a - b);
console.log("divide :", a / b);
console.log("modulus :", a % b);
console.log("exponential :", a ** b);
console.log("multiplication :", a * b);
console.log("increment :", ++a);
console.log("decrement :", --a);

// logical operator
let x = true
let  y = false

console.log("logical AND", x&&y)
console.log("logical OR",x||y)
console.log("logical NOT",!y)
//logical operator with example
age = 30
user = true

if (age >=18  && user){
    console.log("allowed");
}
else {
        console.log("not allowed");
    }

// comparison operator
r = 10
t = "10"
console.log(r==t)   //in here it simple check the data not the check the type of it
console.log(r===t)  // In here it check both data with type
console.log(r!=t) // this means r is not equal to t which is wrong data is same 
console.log(r!==t)  // in here  r is not equal to t in which data is same but type is different
console.log(r>=t)
console.log(r<=t)
console.log(r<t)
console.log(r>t)

// assignment operator
num = 10;
console.log(num += 5)
console.log(num -= 5)
console.log(num /= 5)
console.log(num %= 5)
console.log(num *= 5)
console.log(num **= 5)




/*
    If-else or else if statement
    1. If-else
        example:
*/

age =18;
if (age>=18){
    console.log ("You are Adult")
} else{
    console.log("You are Minor")
}

// else-if
let marks = 10;

if (marks>=80){
    console.log("You passed with distinction");
}else if(marks >=60){
    console.log("You are passed");
}else if (marks>=40){
    console.log("You are Promoted");
}else {
    console.log("You have failed");
}

// switch statement: A switch statement is used to compare a value against multiple possible cases and execute different code based on the match It is basically an alternative to multiple if–else conditions. it is helpfull is there is a fixed choice  
/*
syntax:
switch (){
    case value1:
        code block
        break;
     case value2:
        code block
        break;
     case value3:
        code block
        break;
     case value4:
        code block
        break;
}
*/

let day = 4;
switch (day){
    case 1:
        (console.log("monday"));
        break;
    case 2:
        (console.log("tuesday"));
        break;
    case 3:
        (console.log("wednesday"));
        break;
    case 4:
        (console.log("thrusday"));
        break;
    case 5:
        (console.log("friday"));
        break;
case 6:
        (console.log("saturday"));
        break;
    case 7:
        (console.log("sunday"));
        break;
        default:
            console.log("Invalid Day")
}

//Ternary Operator it is a short form of if-else condition check
// syntax :condition? expression1:expression2;
let a = 19;
let result =a>=18? "You are eligible for vote": "You are not eligible to vote";
console.log(result)

// multiple ternary operator

let output = a<18? "You are minor": a <60 ? "you are an adult": "You are a senior citizen";
 console.log(output);
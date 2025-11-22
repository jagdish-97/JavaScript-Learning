// Array: An array is a special variable in JavaScript that can store multiple values in a single place.
let arr = ["name", 65, "arr"]
console.log(arr.length)
console.log(arr[1])
arr[1]=50
console.log(arr)
console.log(arr[4]) 

// array method
//push: it add into the end of the array
console.log(arr.push("mango"))
console.log(arr.length)
console.log(arr)

//pop: it remove the word in the end of the array
console.log(arr.pop())
console.log(arr)

// shift :it should the letter from the starting of the array
console.log(arr.shift())
console.log(arr)

//unshift: It should add the element in the starting
console.log(arr.unshift("Jagdish"))
console.log(arr)

// foreach(): this is an array method that runs a function once for every element in array. looping through an array
let fruits = ["apple", "Banana","orange"]
fruits.forEach((fruit, index)=>{
    console.log(`Item: ${fruit} and position is ${index}`)
})      // it simply return the same array foreach is not modified the original array


// map : It is a function in which it return the new array based on we applied the logic.
let numbers =[1,2,3,4,5]
let numb=numbers.map((num)=>
    num*num
)
console.log(numb)

// filter: This is same as map but this fuction is used to filter out from the main array
let evenNumber = numbers.filter((i)=>{
    return (
        i%2===0
    )
})
console.log(evenNumber)

// find(): it is a function method of the array in which it return first item based on the logic 
let foundNumber = numbers.find((item)=> item>2 && item >3)
console.log(foundNumber)

// indexof(): This is a function method which is used for to find the index of any element of the array.
let indx = fruits.indexOf("Banana")
console.log(indx)

// sorting in array
//Heap vs stack memory

// stack memory : Stack memory is used to store primitive values and it is a immutable
let stack = 39
b = stack
b =0
console.log(b)
console.log(stack)


// Heap memory is used to store objects, arrays, and functions (non-primitive values). It is a mutable it will change the actual one also

let heap = {
    name :"jagdish",
    age : 28,
}
change = heap
change.age=25
console.log(change.age)
console.log (heap.age)
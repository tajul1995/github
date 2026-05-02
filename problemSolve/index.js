// console.log("hello world")
// ##closure##
// A closure is a function that remembers variables from its outer scope even after that outer function has finished executing.
function createUser(name){
    return function greet(){
        console.log("hello"+" "+name)
    }
}

const user1=createUser("ram")
// user1()
const user2=createUser("shyam")
// user2()



// What is the difference between == and ===?
// == (loose equality)
// Compares values after type conversion
// JavaScript tries to convert both sides to the same type first
// === (strict equality)
// Compares value and type
// No type conversion happens

// Example:

// 5 === "5"   // false (number vs string)
// 0 === false // false (number vs boolean)
// 5 === 5     // true



// What is the event loop in JavaScript?
// The event loop in JavaScript is the mechanism that allows JavaScript to handle asynchronous operations even though it is single-threaded.
// Simple idea:

// JavaScript can do one thing at a time, but the event loop helps it manage tasks like:

// setTimeout
// API calls (fetch)
// user events (click, scroll)

// without blocking the main thread.

// How it works (step by step):
// Call Stack
// Runs normal synchronous code line by line.
// Web APIs (Browser/Node environment)
// Handles async tasks like setTimeout, fetch, events.
// Callback Queue (Task Queue)
// Stores completed async callbacks waiting to run.
// Event Loop

// Constantly checks:

// “Is the call stack empty?”

// If yes → it moves tasks from the queue into the call stack.

// If no → it waits until the call stack is empty

// console.log("Start");

setTimeout(() => {
  console.log("Inside timeout");
}, 5000);

// console.log("End");




// Start
// End
// Inside timeout


// What is the difference between setTimeout and setInterval?
// ⏱️ setTimeout
// Runs a function once after a delay
// Executes only one time
// ⏱️ setInterval
// Runs a function repeatedly after a delay
// Executes multiple times at specified intervals

// Example:

// setTimeout(() => {
//   console.log("Inside timeout");
// }, 1000);
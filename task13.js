// Predicted output order:
// 1. Synchronous message
// 2. Promise message
// 3. Timer message
//
// The synchronous code runs first.
// The Promise callback runs next because it is placed in the job queue.
// The setTimeout callback runs after the Promise callback.

console.log("Synchronous message");

Promise.resolve().then(() => {
    console.log("Promise message");
});

setTimeout(() => {
    console.log("Timer message");
}, 0);

// Confirmed: The predicted output order was correct.
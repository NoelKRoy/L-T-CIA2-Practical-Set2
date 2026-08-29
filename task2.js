// V8 executes JavaScript code, while libuv handles
// asynchronous operations such as timers and input/output.
// This allows Node.js to continue executing other code
// while a timer runs in the background.

console.log("Countdown App Ready");

setTimeout(() => {
    console.log("Timer finished!");
}, 3000);

console.log("Node.js is still running while the timer is active...");
// Node.js timers methods used: setInterval(), clearInterval()

let seconds = 5;

console.log("Countdown Started");

const countdown = setInterval(() => {
    console.log(seconds);

    seconds--;

    if (seconds === 0) {
        clearInterval(countdown);
        console.log("Countdown Finished!");
    }
}, 1000);
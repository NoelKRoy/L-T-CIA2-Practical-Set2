const seconds = parseInt(process.argv[2]);

if (isNaN(seconds) || seconds <= 0) {
    console.log("Please enter a valid positive number of seconds.");
    process.exit(1);
}

let remaining = seconds;

console.log(`Countdown started for ${seconds} seconds.`);
console.log('Type "cancel" to stop the countdown.');

const countdown = setInterval(() => {
    console.log(`Time remaining: ${remaining} seconds`);

    remaining--;

    if (remaining === 0) {
        clearInterval(countdown);
        console.log("Countdown finished!");
        process.exit(0);
    }
}, 1000);

process.stdin.setEncoding("utf8");

process.stdin.on("data", (input) => {
    if (input.trim().toLowerCase() === "cancel") {
        clearInterval(countdown);
        console.log("Countdown cancelled.");
        process.exit(0);
    }
});
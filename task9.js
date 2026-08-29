let remaining = 5;

const countdown = setInterval(() => {
    console.log(`Remaining: ${remaining} seconds`);

    remaining--;

    if (remaining === 0) {
        clearInterval(countdown);
    }
}, 1000);

setTimeout(() => {
    console.log("Time's up!");
}, 5100);
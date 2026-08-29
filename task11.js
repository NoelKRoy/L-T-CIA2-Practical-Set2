function checkTimeLeftPromise(seconds) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (seconds < 0) {
                reject(new Error("Invalid time duration"));
            } else {
                resolve(seconds);
            }
        }, 2000);
    });
}

async function runCountdownAsync(seconds) {
    try {
        const remainingTime = await checkTimeLeftPromise(seconds);
        console.log("Time remaining:", remainingTime, "seconds");
    } catch (error) {
        console.log("Error:", error.message);
    }
}

runCountdownAsync(-5);
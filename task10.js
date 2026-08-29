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

checkTimeLeftPromise(5)
    .then((remainingTime) => {
        console.log("Time remaining:", remainingTime, "seconds");
    })
    .catch((error) => {
        console.log("Error:", error.message);
    });
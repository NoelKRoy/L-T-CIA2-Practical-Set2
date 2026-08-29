function checkTimeLeftCallback(seconds, callback) {
    setTimeout(() => {
        const remainingTime = seconds;
        callback(null, remainingTime);
    }, 2000);
}

checkTimeLeftCallback(5, (error, remainingTime) => {
    if (error) {
        console.log("Error:", error);
    } else {
        console.log("Time remaining:", remainingTime, "seconds");
    }
});
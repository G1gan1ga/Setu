console.log("Hello");

new Promise(resolve => {
    setTimeout(resolve, 2000);
}).then(() => {
    console.log("World");

    return new Promise(resolve => {
        setTimeout(resolve, 2000);
    });
}).then(() => {
    console.log("Goodbye");
});
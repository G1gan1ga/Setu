document.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", async () => {
        const coffee = button.innerText;
        await saveCoffee(coffee);
        await haveCoffee(coffee);
    });
})
function saveCoffee(coffee) {
    return new Promise((resolve, reject) => {

        setTimeout(() => {
            document.body.insertAdjacentHTML(
                "beforeend",
                `<p>Making ${coffee} </p>`
            );
            resolve();
        }, Math.random() * 5000);

    });
}
function haveCoffee(coffee) {
    return new Promise((resolve, reject) => {

        setTimeout(() => {
            document.body.insertAdjacentHTML(
                "beforeend",
                `<p>${coffee} Ready </p>`
            );
            resolve();
        }, Math.random() * 5000);

    });
}
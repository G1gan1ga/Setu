const messages = [
    'Initialize Hacking',
    'Reading your files',
    'Password Cracking',
    'Sending all passwords and files to server',
    'Deleting all files'
];
let c = 0;
function randomDelay() {
    const delay = Math.random() * 5000;
    return new Promise(resolve => setTimeout(resolve, delay));
}

async function displayMessages() {
    for (const message of messages) {
        await randomDelay();
        document.body.insertAdjacentHTML(
            'beforeend',
            `<p>${message}<span></span></p>`
        );
    }
    flag = 1;
}

function dot() {
    a = setInterval(() => {
        const dots = document.querySelectorAll('p span');
        const lastDot = dots[dots.length - 1];

        if (!lastDot) return;

        if (lastDot.textContent.endsWith('...')) {
            lastDot.textContent = '';
            if (flag == 1) {
                c++;
                if (c > 10)
                    clearInterval(a);
            }
        } else {
            lastDot.textContent += '.';
        }

    }, 100);
}
dot();
displayMessages();

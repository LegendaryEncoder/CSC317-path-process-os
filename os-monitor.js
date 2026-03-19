

const os = require('os');
var numRun = 0;

interval = setInterval(() => {
    console.log('Hostname: ', os.hostname());
    console.log('Free memory: ', os.freemem(), "; Total Memory: ", os.totalmem());
    console.log('System uptiime', os.uptime());
    numRun += 2;
    if (numRun === 10){
        clearInterval(interval);
    }
}, 2000)


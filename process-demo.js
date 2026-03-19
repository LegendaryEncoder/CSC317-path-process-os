
console.log('Platform: ', process.platform);

console.log('Current working directory: ', process.cwd());

console.log('Memory usage: ', process.memoryUsage());

console.log('New env var: ', process.env.MY_APP_MODE);

setTimeout (() => {
    process.exit();

}, 3000)
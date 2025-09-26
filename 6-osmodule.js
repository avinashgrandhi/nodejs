const { log } = require('console');
const os = require('os')

const userInfo = os.userInfo();
console.log(userInfo);

console.log(`The System uptime is ${os.uptime()} in seconds`);

const currentOS = {
    name:os.type(),
    type:os.release(),
    totalMe:os.totalmem(),
    freeMem:os.freemem()
}

console.log(currentOS);



const os = require('node:os');

console.log('informacion del sistema operativo');
console.log('----------------------------------');
console.log('Plataforma:', os.platform());
console.log('Arquitectura:', os.arch());
console.log('Hostname:', os.hostname());
console.log('Uptime:', os.uptime());
console.log('Total memory:', os.totalmem()/(1024*1024*1024), 'GB');
console.log('Free memory:', os.freemem()/(1024*1024*1024), 'GB');
console.log('Número de CPU:', os.cpus().length);
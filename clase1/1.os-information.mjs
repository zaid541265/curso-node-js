import { platform, arch, hostname, uptime, totalmem, freemem, cpus } from 'node:os';

console.log('informacion del sistema operativo');
console.log('----------------------------------');
console.log('Plataforma:', platform());
console.log('Arquitectura:', arch());
console.log('Hostname:', hostname());
console.log('Uptime:', uptime());
console.log('Total memory:', totalmem()/(1024*1024*1024), 'GB');
console.log('Free memory:', freemem()/(1024*1024*1024), 'GB');
console.log('Número de CPU:', cpus().length);
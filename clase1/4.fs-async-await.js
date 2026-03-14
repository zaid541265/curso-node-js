const {readFile} = require('node:fs,promises');

(async () => {
//const {promisfy} = require('node:until');

//const readFile = promisify(fs.readFile);

console.log('Leyendo el primer archivo...');

const text = await readFile('./archivo.txt', 'utf-8');


console.log('--> Hacer cosas mientras lee el archivo...');

console.log('Leyendo el segundo archivo...');

const text2 = await readFile('./archivo2.txt', 'utf-8');
console.log('segundo texto:', text2); })();
import fs from 'node:fs,promises';
//const {promisfy} = require('node:until');

//const readFile = promisify(fs.readFile);

Promise.all([
  fs.readFile('./archivo.txt', 'utf-8'),
  fs.readFile('./archivo2.txt', 'utf-8')   
]).then(([text1, text2]) => {
  console.log('primer texto:', text1);
  console.log('segundo texto:', text2);
})
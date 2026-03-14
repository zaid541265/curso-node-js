const path = require('node:path');

//barra separadora dependiendo del sistema operativo
console.log(path.sep);

//unir rutas
const filePath = path.join('content', 'subfolder', 'archivo.txt');
console.log(filePath);

const base = path.basename('/tmp/midu-secret-files/password.txt')
console.log(base)

const filename = path.basename('/tmp/midu-secret-files/password.txt', '.txt')
console.log(filename)

const extension = path.extname('my.super.image.jpg')
console.log(extension)
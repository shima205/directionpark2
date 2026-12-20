import {copyFileSync} from 'fs';
copyFileSync('node_modules/xlsx/dist/xlsx.full.min.js','www/xlsx.min.js');
console.log('xlsx copied');

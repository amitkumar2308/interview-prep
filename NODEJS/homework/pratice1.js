//create a file

const fs = require('fs');

fs.writeFileSync('test.txt','hello how are u?');

//read file

const data = fs.readFileSync('test.txt','utf-8');
console.log(data);


//append in file

fs.appendFileSync('test.txt','\n this is new line!');

//delete a file
fs.unlinkSync('test.txt');
const fs = require('fs');

//create file
fs.writeFileSync('hello.txt',"This is Nodejs");


//read file
const data = fs.readFileSync("hello.txt",'utf-8');
console.log(data);


//__dirname & __filename

console.log(__dirname); //current directory name
console.log(__filename); //current file name
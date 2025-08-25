const fs = require('fs');


console.log("Start reading file.......");

fs.readFile('hello.txt','utf-8',(err,data)=>{
    if(err) console.log(err);
    else console.log('file content:',data);
});


console.log('End of script');
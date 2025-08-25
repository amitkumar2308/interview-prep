const fs =  require('fs');


console.log('starting reading dile');

fs.readFile('tasks.json','utf-8',(err,data)=>{
    if(err) throw err;
    console.log('File data:',data);

});

setTimeout(()=>{
    console.log('Timeout finished');
},100);


console.log('end of the scropt');
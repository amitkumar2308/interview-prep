const fs = require('fs');

const tasks = ["drink water","do coding","do sleep"];

fs.writeFileSync('tasks.json',JSON.stringify(tasks));

console.log("Tasks saved succesfully");



//read tasks from file

function readTask(){
   const data = fs.readFileSync('tasks.json','utf-8');
   const tasks = JSON.parse(data);
   console.log(tasks);
   return tasks;
}

readTask();

//add task

function addTask(newTask){
    const tasks = readTask();
    tasks.push(newTask);
    fs.writeFileSync('tasks.json',JSON.stringify(tasks,null,2));
    console.log(`Added task:"${newTask}"`);
}

addTask('Lern Nide.js basics');

//function to delete tasks

function deleteTask(index){
    const tasks = readTask();
    if(index<0 || index>= tasks.length){
        console.log('invalid index');
        return;
    }

    const removed =  tasks.splice(index,1);
    fs.writeFileSync('tasks.json',JSON.stringify(tasks,null,2));
    console.log(`Deleted task:"${removed[0]}"`);
}

deleteTask(3);
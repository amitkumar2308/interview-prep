const EventEmitter = require('events');
const myEvent = new EventEmitter();

myEvent.on('greet',()=>{
    console.log('Hello Node.js');
});

myEvent.on('hello',()=>{
   console.log('kida baabe!');
})


//myEvent.emit('greet');
myEvent.emit('hello');


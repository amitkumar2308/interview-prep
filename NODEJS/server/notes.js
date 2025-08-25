const express = require('express');

const app = express();

const PORT = 5000;

app.use(express.json()); //to read json body

//middleware
app.use((req,res,next)=>{
    if(req.query.token !== "123"){
       return res.status(403).send('Access denied:missing invalid token');
    }
    next();
});


let notes = [];

//create notes
app.post('/notes',(req,res)=>{
    const{text } = req.body;
    const note = {id:notes.length+1,text, createdAt: new Date().toISOString()};
    notes.push(note);
    res.send('Notes added');

});

//get all notes
app.get('/notes',(req,res)=>{

    res.json(notes);

});

//get sing note

app.get('/notes/:id',(req,res)=>{
       const note = notes.find(n=>n.id == req.params.id);
       res.json(note||{});
});

//update note

app.put('/note/:id',(req,res)=>{

    const note = notes.find(n=>n.id == req.params.id);
    if(note) note.text = req.body.text;
    res.send('Note updted');

});

app.delete('/notes/:id',(req,res)=>{
    const note = notes.filter(n=>n.id != req.params.id);
    res.send('Note deleted');
});


app.listen(PORT,()=>{
    console.log(`Server running at : http://localhost/${PORT}`);
});

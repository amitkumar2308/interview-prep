const express = require('express');
const connectDB = require('./db');
const Note = require('./models/note');

const app = express();
const PORT = 3000;


app.use(express.json());
connectDB();


//requests API


//post note
app.post('/notes',async(req,res)=>{

    try {
        const note = new Note({text:req.body.text});
        await note.save();
        res.json(note);
    } catch (error) {
        res.status(500).send(error.message);
    }

});

//fet all notes
app.get('/notes',async(req,res)=>{
    const notes = await Note.find();
    res.json(notes);
});

//find particu;ar note by id
app.get('/notes/:id',async(req,res)=>{
    const note = await Note.findById(req.params.id);
    res.json(note || {});
});

//update particular noteusing there id
app.put('/notes/:id',async(req,res)=>{
    const note = await Note.findByIdAndUpdate(req.params.id,{text:req.body.text},{new:true});
    res.json(note);
});

//delete note

app.delete('/notes/:id',async(req,res)=>{
    try {
    const note = await Note.findByIdAndDelete(req.params.id);
    if (!note) {
      return res.status(404).send("Note not found!");
    }
    res.send("Note deleted successfully!");
  } catch (err) {
    console.error(err);
    res.status(500).send("Invalid ID format or server error!");
  }
});


//search api 
app.get('/notes/search', async(req,res)=>{
        const q  = req.query.q;
        const notes = await Note.find({text: new RegExp(q,i)});    //q is the keyword user typed in query string (like ?q=mongo)

                                                                   //'i' means case-insensitive (so mongo, Mongo, MONGO → all match).
        res.json(notes);
});

app.get('/notes',async(req,res)=>{
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;
    const skip = (page-1)*limit;
    const notes  = await Note.find().skip(skip).limit(limit);
    res.json(notes);
});


app.patch('/notes/:id/done',async(req,res)=>{
    const note = await Note.findByIdAndUpdate(req.params.id,{done:true},{new:true});
    res.json(note);
})


app.listen(PORT,()=>{
    console.log(`server listen at http://localhost:${PORT}`);
});
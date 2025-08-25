const express = require('express')

const app = express();
const PORT = 3000;


app.get('/',(req,res)=>{
        res.send('Hi welcome to first API');
});


//HTTP method get post put delete
app.get('/hello',(req,res)=>{
    res.send('welcome to get request');
});

app.post('/hello',(req,res)=>{
    res.send("welcome to post request");
});

app.put('/hello',(req,res)=>{
    res.send('welcome to put request');
});

app.delete('/hello',(req,res)=>{
    res.send("wecome to delete rquest");
});



//Request Params & Query

//Route Params
app.get('/user/:id',(req,res)=>{
    const userId = req.params.id;
    res.send(`use id is ${userId}`);
});

//query params
app.get('/search',(req,res)=>{
    const{q,page} = req.query;
    res.send(`Searching for ${q}, page ${page}`);
})

app.listen(PORT,()=>{
    console.log(`Server listen at http://localhost:${PORT}`);

});
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('./models/User');
const note = require('../NODEJS/server/models/note');


const app = express();
const PORT = 3000;


app.post('/auth/register',async(req,res)=>{
    try {
        const {username,email,password} = req.body;
        //checking if user already exist
        const existing = await User.findOne({email});
        if(existing) return res.status(400).json({error:'email already registered'});
        
        //hashpassword
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password,salt);

        //save user
        const user = new User({username,email,password:hashedPassword});
        await user.save();

        res.json({message:"User already registered"});

    } catch (error) {
        res.status(500).json({error:error.message});
    }
});


//login route

app.post('/auth/login',async(req,res)=>{
    try {
        const {email, password} = req.body;

        const user = await User.findOne({email});
        if(!user) return res.status(400).json({error:"User not exists"});
        
        //validate paasword
        const isMatched = await bcrypt.compare(password, user.password);
        if(!isMatched) return res.status(400).json({error:"Invalid email or password"});
        
        //generate jwt 
        const token = jwt.sign({id:user._id},"secretKey123",{expiresIn:"1h"});

        res.json({message:"Login successful",token});



    } catch (error) {
        res.status(500).json({error:error.message});
    }
});


//Filtering, Sorting & Pagination

app.get('/notes',auth,async(req,res)=>{
    const{done,sort,page=1, limit=10} = req.query;

    let query = {userId:req.user.id};
    if(done!==undefined) query.done = done === "true";

    const notes = await note.find(query)
    .sort({createdAt: sort === "desc"?-1:1})
    .skip((page-1))*limit
    .limit(Number(limit));

     res.json(notes);
});



app.listen(PORT,()=>{
     console.log(`Server running at https://localhost:${PORT}`);
})



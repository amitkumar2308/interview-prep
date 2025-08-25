const express = require('express');
const multer = require("multer");
const app = express();
const PORT = 3000;


app.get('/',async(req,res)=>{
    res.send("Hello");
});

//storage config
const storage = multer.diskStorage({
    destination:(req,file,cb)=> cb(null, 'uploads/'),
    filename:(req,file,cb) => cb(null,Date.now() + '_' + file.originalname)
});

const upload = multer({storage});

//route
app.post('/upload',upload.single('file'),(req,res)=>{
    res.json({message:"File uploaded!",file:req.file});
})






app.listen(PORT,()=>{
    console.log(`Server running at http://localhost:${PORT}`)
});
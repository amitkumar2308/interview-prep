const mongoose = require('mongoose');


const noteSchema = new mongoose.Schema({
    title:{
        type:String,
    },
    text:{
        type:String,
        required:true
    },
    createdAt:{
        type:Date,
        default:Date.now
    },
    done:{
       type:Boolean,
       default:false

    }
});



module.exports = mongoose.model('Note',noteSchema);
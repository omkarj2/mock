const mongoose = require('mongoose');

const quizSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    startTime:{
        type:Date,
    },
    endTime:{
        type:Date,
    },
    questionIds:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:'Questions',
        }
    ],
},{timestamps:true});

module.exports = mongoose.model('Quiz' , quizSchema);
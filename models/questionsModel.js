const mongoose = require('mongoose');

const questionsSchema = new mongoose.Schema({
    question:{
        type:String,
    },
    options:[
        {
            type:String,
        }
    ],
    correctOption: {
        type:String,
    }
},{timestamps:true});

module.exports = mongoose.model('Questions' , questionsSchema);
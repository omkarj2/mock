const express = require('express');
const quizModel = require('../models/quizModel');
const questionsModel = require('../models/questionsModel');

const router = express.Router();

router.post('/quiz', async(req, res) => {
    try {
        

        const { name, startTime, endTime, questions } = req.body;

        if(!name || !startTime || !endTime || !questions){
            res.status(400).json({message:'A field is missing'});
        }

        const questionPromises = questions.map(q => {
            const newQuestion = new questionsModel({
                question: q.question,
                options: q.options,
                correctOption: q.correctOption,
            });
            return newQuestion.save();
        });

        const savedQuestions = await Promise.all(questionPromises);
        const questionIds = savedQuestions.map(q => q._id);


        const quiz = new quizModel({
            name,
            startTime,
            endTime,
            questionIds,
        });

        const savedQuiz = await quiz.save();

        res.status(200).json({message:'Quiz added Successfully.'});

    } catch (error) {
        res.status(500).json({error,message:"server error"});
    }
})

router.get('/quiz/:id' , async(req,res) => {
    try {
        
        const quizId = req.params.id;

        const quiz = await quizModel.findById(quizId).populate('questionIds');

        if (!quiz) {
            return res.send( "Quiz not found" );
        }

        res.status(200).json(quiz);

    } catch (error) {
        res.status(500).json({error,message:'server error'});
    }
});

router.get('/quiz/' , async(req,res) => {
    try {

        const quiz = await quizModel.find().populate('questionIds');

        if (!quiz) {
            return res.send( "Quiz not found" );
        }

        res.status(200).json(quiz);

    } catch (error) {
        res.status(500).json({error,message:'server error'});
    }
});

router.delete('/quiz/:id', async (req, res) => {
    try {
        const quizId = req.params.id;

        const quiz = await quizModel.findById(quizId);
        
        if (!quiz) {
            return res.status(404).json({ message: "Quiz not found" });
        }

        await questionsModel.deleteMany({ _id: { $in: quiz.questionIds } });

        await quizModel.findByIdAndDelete(quizId);

        res.status(200).json({ message: "Quiz and its questions deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message, message: "Server error" });
    }
});

router.put('/quiz/:id', async (req, res) => {
    try {
        const quizId = req.params.id;
        const { name, startTime, endTime } = req.body;

        const updatedQuiz = await quizModel.findByIdAndUpdate(
            quizId, 
            { name, startTime, endTime }, 
            { new: true, runValidators: true }
        );

        if (!updatedQuiz) {
            return res.status(404).json({ message: "Quiz not found" });
        }

        res.status(200).json({ message: "Quiz updated", updatedQuiz });
    } catch (error) {
        res.status(500).json({ error: error.message, message: "Server error" });
    }
});

module.exports = router;


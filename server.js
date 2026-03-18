const express = require('express');
const mongoose = require('mongoose');

const quizRoutes = require('./routes/quizRoutes')

const app = express();

mongoose.connect('mongodb://127.0.0.1:27017/myquizdb')
        .then(() => console.log('mongodb running on port 27017'))
        .catch((err) => console.log(err))

app.use(express.json());

app.get('/api' , (req,res) => {
    res.send("Server Running ... ");
});

app.use('/api',quizRoutes);

app.listen(8000 , () => console.log('Server running on port 8000'));
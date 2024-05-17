const { Schema, model } = require('mongoose')

const QuizSchema = new Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
})

const Quiz = model('quiz', QuizSchema)

module.exports = Quiz
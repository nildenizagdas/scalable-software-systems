const mongoose = require("mongoose");
const { Schema, model } = mongoose;

const QuizSchema = new Schema({
    title: {
        type: String,
        required: true,
    },
    creator: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    Questionlist: [
        {
            read_time: {
                type: Number,
                required: true
            },
            answer_time: {
                type: Number,
                required: true
            },
            question: {
                type: String,
                required: true
            },
            answers: {
                type: [{
                    text: { type: String, required: true },
                    isCorrect: { type: Boolean, required: true }
                }],
                validate: {
                    validator: function(v) {
                        return v.length >= 2 && v.length <= 4;
                    },
                    message: 'Answers must have between 2 and 4 options'
                }
            }
        }
    ]
});

const Quiz = model('quiz', QuizSchema);

<<<<<<< HEAD


// })

// const Quiz = model('quiz', QuizSchema)

// module.exports = Quiz
=======
module.exports = Quiz;
>>>>>>> 81460cf (fixed bugs)

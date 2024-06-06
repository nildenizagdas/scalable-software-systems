const mongoose = require('mongoose');
const { Schema } = mongoose;

const quizSchema = new Schema({
    title: { type: String, required: true },
    creator_name: {type: String, required: true},
    creator:
        {
            type: mongoose.Schema.Types.ObjectId,
            ref:"User"
        },
    description: { type: String, required: true },
    Questionlist: [
        {
            read_time: { type: Number, default: 30 },
            answer_time: { type: Number, default: 30 },
            question: { type: String, required: true },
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

const Quiz = mongoose.model('Quiz', quizSchema);
module.exports = Quiz;

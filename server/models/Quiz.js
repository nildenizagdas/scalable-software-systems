// const { Schema, model } = require('mongoose')
// const User = require('./User')

// const QuizSchema = new Schema({
//     title: {
//         type: String,
//         required: true,
//     },
//     creator: {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: 'User',
//         required: true,
//     },
//     description: {
//         type: String,
//         required: true,
//     },
//     Questionlist: [
//         {
//             read_time:{
//                 type: Number,
//                 required: true
//             },
//             answer_time:{
//                 type: Number,
//                 required: true
//             },
//             // text of the question
//             question:{
//                 type: String,
//                 required: true
//             },
//             answers: [{
//                 text: { type: String, required: true },
//                 isCorrect: { type: Boolean, required: true }
//             }],
            
//         }],
//         validate: {
//             validator: function(v) {
//                 return v.length >= 2 && v.length <= 4; // v is the array of answers
//             },
//             message: 'Answers must have between 2 and 4 options'
//         }
    




// })

// const Quiz = model('quiz', QuizSchema)

// module.exports = Quiz

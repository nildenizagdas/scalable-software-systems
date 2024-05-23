const mongoose = require("mongoose");
const player = new mongoose.Schema(
    {
    
       nickname:{
        type: nickname,
        required: true
       }

    }
)
const Player = mongoose.model('Player', userSchema);

module.exports = Player;

const userSchema = new mongoose.Schema({
    user: {
        type: String,  
        required: true  
    },
    email: {
        type: String,
        required: true,
        unique: true,  
        match: [/.+\@.+\..+/, "Please fill a valid email address"]  // Regex validation for email
    },
    password: {  
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now, 
        immutable: true
    },
    addedAt: {
        type: Date,
        default: Date.now  
    },
    quizzes: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Quiz'
    }]
});



const User = mongoose.model('User', userSchema);

module.exports = User;
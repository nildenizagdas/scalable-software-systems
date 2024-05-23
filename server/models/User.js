const mongoose = require("mongoose");
const player = mongoose.Schema(
    {
        player_id:{
            type: mongoose.Schema.Types.ObjectId,
            require: true,
        },
       nickname:{
        type: nickname,
        require: true
       }

    }
)
const Player = mongoose.model('Player', userSchema);

module.exports = Player;

const userSchema = new mongoose.Schema({
    nickname: {
        type: String,  
        required: true  
    },
    email: {
        type: String,
        required: true,
        unique: true,  
        match: [/.+\@.+\..+/, "Please fill a valid email address"]  // Regex validation for email
    },
    hashedPassword: {  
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
    }
});



const User = mongoose.model('User', userSchema);

module.exports = User;
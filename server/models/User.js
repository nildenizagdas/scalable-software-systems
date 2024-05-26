const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
var SALT_WORK_FACTOR = 10;

// https://stackoverflow.com/questions/46155/how-can-i-validate-an-email-address-in-javascript
const EmailRegx = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/

// https://stackoverflow.com/questions/19605150/regex-for-password-must-contain-at-least-eight-characters-at-least-one-number-a
const PasswordRegx = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/

const player = new mongoose.Schema(
    {
    
       User:{
        type: String,
        required: true
       }

    }
)
const Player = mongoose.model('Player', player);

module.exports = Player;

const userSchema = new mongoose.Schema({
    username: {
        type: String,  
        required: true  
    },
    email: {
        type: String,
        required: true,
        unique: true,  
        match: [EmailRegx, "Please fill a valid email address"]  // Regex validation for email
    },
    password: {  
        type: String,
        required: true,
        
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

// https://stackoverflow.com/questions/75974907/bcryptjs-doesnt-encrypt-password-before-storing-in-mongodb-and-save-a-plain-tex
userSchema.pre("save", async function (next) {
    if (!this.isModified("password")) {
        next();
    }

    if (!(PasswordRegx.test(this.password))) {
      console.log("Password must contain 1 special character, 1 uppercase letter, 1 number and at least 8 characters!")
      return;
    }

    bcrypt.hash(this.password, SALT_WORK_FACTOR, (err, hash) => {
        if (err) {
            throw new Error('Hashing failed');
        }
        if (hash) {
            this.password = hash;
        }
    });
});

// Password verification method
userSchema.methods.comparePassword = function (candidatePassword) {
    return bcrypt.compare(candidatePassword, this.password);
};

const User = mongoose.model('User', userSchema);

module.exports = User;

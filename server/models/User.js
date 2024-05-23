const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
var SALT_WORK_FACTOR = 10;

// USER MODEL
// var mongoose = require('mongoose'),
//     Schema = mongoose.Schema,
//     bcrypt = require('bcrypt'),
//     SALT_WORK_FACTOR = 10;

// var UserSchema = new Schema({
//     id: { type: Number, required: true, index: { unique: true } },
//     username: { type: String, required: true, index: { unique: true } },
//     password: { type: String, required: true }
// });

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

// Hash before save middleware
UserSchema.pre('save', function(next) {
    var user = this;
    if (!user.isModified('password')) return next();

    bcrypt.genSalt(SALT_WORK_FACTOR, function(err, salt) {
        if (err) return next(err);

        bcrypt.hash(user.password, salt, function(err, hash) {
            if (err) return next(err);
            user.password = hash;
            next();
        });
    });
});

// Password verification method
UserSchema.methods.comparePassword = function(candidatePassword, cb) {
    bcrypt.compare(candidatePassword, this.password, function(err, isMatch) {
        if (err) return cb(err);
        cb(null, isMatch);
    });
};

const User = mongoose.model('User', userSchema);

module.exports = User;

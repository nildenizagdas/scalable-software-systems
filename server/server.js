const express = require('express')
const app = express()
const mongoose = require('mongoose')
const cors = require('cors')
const bodyParser = require('body-parser')
const Routes = require('./routes/Routes')

app.use(cors()) // to allow cross origin requests
app.use(bodyParser.json()) // to convert the request into JSON

let mongoUrl = "mongodb+srv://3sprojectpp:Kah00t1stTeuer%21@test-cluster.vujnbgr.mongodb.net/?retryWrites=true&w=majority&appName=test-cluster"
let PORT = 3000

mongoose.connect(mongoUrl)
    .then(() => console.log('MongoDB connected...'))
    .catch((err) => console.log(err))

app.use('/api/', Routes)

app.listen(PORT, () => console.log(`App listening at http://localhost:${PORT}`))

// MODELS
var User = require('./models/User');
const bcrypt = require("bcryptjs");

async function createUser(userName, eMail, plainTextPassword) {
    try {
        if (plainTextPassword.length < 35 || plainTextPassword.length > 100) {
            console.error('Password validation failed: Password must be between 35 and 100 characters.');
            return;  // Stop execution if validation fails
        }
        


        // SALT of 10
        var hashedPassword = await bcrypt.hash(plainTextPassword, 10);

        // Create New user instance
        const newUser = new User({
            username: userName,
            email: eMail,
            password: hashedPassword
        });

        // Save the user to the database
        await newUser.save();
        console.log('User was created successfully');

    } catch (err) {
        console.error('Error creating user:', err);
    } finally {
        // Disconnect from MongoDB
        await mongoose.disconnect();
    }
}

async function login(userName, plainTextPassword) {
    // Retrieve the user from the database
    const foundUser = await User.findOne({ username: userName });

    if (!foundUser) {
        console.log("User not found");
        return;
    }

    // Test a correct password
    const isMatch = await foundUser.comparePassword(plainTextPassword);
    
    if (isMatch) {
        console.log("Login succeeded");
    } else {
        console.log("Login failed");
    }
}

login('dave', 'fjkdsaljflkdsafjlkfsj')
createUser("henry", "henryfkdsjfsad@gmail.com", "fjkdsaljflkdsafjlkfsj");

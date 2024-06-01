const express = require('express')
const app = express()
const mongoose = require('mongoose')
const cors = require('cors')
const bodyParser = require('body-parser')
const userRouter = require('./routes/userRouter.js')
const quizRouter = require('./routes/quizRouter.js')
const cookieParser = require('cookie-parser');
const { getRefreshTokens } = require('./middleware/authenticate.js') // FIXME: Remove

app.use(cors()) // to allow cross origin requests
app.use(bodyParser.json()) // to convert the request into JSON
app.use(cookieParser())

let mongoUrl = "mongodb+srv://3sprojectpp:Kah00t1stTeuer%21@test-cluster.vujnbgr.mongodb.net/?retryWrites=true&w=majority&appName=test-cluster"
let PORT = 3000

mongoose.connect(mongoUrl)
    .then(() => console.log('MongoDB connected...'))
    .catch((err) => console.log(err))

app.use('/api/', userRouter)
app.use('/api/', quizRouter)

// app.listen(PORT, () => console.log(`App listening at http://localhost:${PORT}`))
app.listen(PORT, () => {
    console.log(`App listening at http://localhost:${PORT}`);
    
    // Log the contents of refreshTokens periodically (every 5 seconds in this example)
    setInterval(() => {
        console.log("Refresh Tokens:", getRefreshTokens());
    }, 5000); // Adjust the interval as needed
});

module.exports = app;

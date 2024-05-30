const express = require('express')
const app = express()
const mongoose = require('mongoose')
const cors = require('cors')
const bodyParser = require('body-parser')
const Routes = require('./routes/Routes')
const cookieParser = require('cookie-parser');

app.use(cors()) // to allow cross origin requests
app.use(bodyParser.json()) // to convert the request into JSON
app.use(cookieParser())

let mongoUrl = "mongodb+srv://3sprojectpp:Kah00t1stTeuer%21@test-cluster.vujnbgr.mongodb.net/?retryWrites=true&w=majority&appName=test-cluster"
let PORT = 3000

mongoose.connect(mongoUrl)
    .then(() => console.log('MongoDB connected...'))
    .then(() => console.log('MongoDB connected...'))
    .catch((err) => console.log(err))

app.use('/api/', Routes)
app.use('/api/', Routes)

app.listen(PORT, () => console.log(`App listening at http://localhost:${PORT}`))

module.exports = app;


module.exports = app;

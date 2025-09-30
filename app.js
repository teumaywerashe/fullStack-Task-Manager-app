const express = require('express')
const app = express();

require('dotenv').config()

//exported modules
const connectDB = require('./dbs/connect')
const notFound = require('./middleware/not-found')
const tasks = require('./routes/task');
const errorHandlerMiddleWare = require('./middleware/errorHandler');


//connecct to the frontend
app.use(express.static('./public'))

//read the json
app.use(express.json())

//read the port
const port = process.env.PORT || 5000

//middlewares

app.use('/api/v1/tasks', tasks)
app.use(notFound)
app.use(errorHandlerMiddleWare)
    //connect to the db
const Start = async() => {
    try {
        await connectDB(process.env.MONGO_URI)
        app.listen(port, () => console.log('server listening on port ', port))

    } catch (err) {
        console.log(err.message);
    }
}
Start();
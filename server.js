const express = require('express');
const { errorHandler } = require('./middleware/error.handler');
const mongoose = require("mongoose")

const dotenv = require('dotenv').config()
const app = express();
const port = process.env.PORT || 5000
app.use(express.json())
app.use("/api/contacts", require("./routes/contacts.route"))
app.use("/api/users", require("./routes/user.route"))

// app.use("/api/users", require("./routes/user.route"))
// app.use(errorHandler)

async function dbConnection() {
    mongoose.connect('mongodb://localhost:27017/mycontacts')
        .then(() => {
            console.log("database is connected succefully")
        })
        .catch((err) => {
            console.log("data not found", err.message)
        })
}

app.listen(port, () => {
    dbConnection()
    console.log(`server is running on ${port}`)
})
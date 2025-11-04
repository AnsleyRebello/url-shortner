const express = require("express")
const  connectMongoDb = require('./connection')
const urlRouter = require('./routes/url')
const shortId = require("./routes/shortId")
const app = express()
const PORT = 8001

// Connection 
// You can say calling the Function
connectMongoDb("mongodb://127.0.0.1:27017/short-url")
    .then(() => {
        console.log("connection to MongoDB successful");
    })

// Middleware to parse JSON bodies || Plugin || Content-Type application/json ko dekhke parse karta hai to the next middleware.
app.use(express.json());

// under the hood
// req.body = JSON.parse(rawJSONstring);

app.use("/url", urlRouter)

app.use("/", shortId)

app.listen(PORT,() => console.log(`Server started at PORT:${PORT}`))
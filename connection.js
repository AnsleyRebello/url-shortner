 // import 
const mongoose = require('mongoose')

// function
const connectMongoDb = async (url) => {
    return await mongoose.connect(url)
}

// export
module.exports = connectMongoDb
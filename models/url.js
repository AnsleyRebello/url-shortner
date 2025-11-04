const mongoose = require("mongoose")

const urlSchema = new mongoose.Schema(
    {
        shortId: {
            type: String,
            required: true,
            unique: true,
        },
        redirectURL: {
            type: String,
            required: true,
        },
        // This is an array [], which holds an object 
        visitHistory: [ { timestamp:{
            type: Number
        }}],
    },
    { timestamps: true }
)

const URL = mongoose.model('url',urlSchema)

module.exports = URL

// objects being passed
// { } first one = fields

// { } second one = settings
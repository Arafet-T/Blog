const mongoose = require('mongoose')


const Author = mongoose.model('Author', {
    name : String,
    lastname : String,
    email : {
        type: String,
        unique: true
    },
    password : String,
    about : String,
    image: String,
    role: {
        type: String,
        enum: ['user', 'author', 'admin'],
        default: 'user'
    }
})


module.exports = Author
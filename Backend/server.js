const express = require('express')   // Import of express
const cors = require('cors')
require('./config/connect')   // Connecting to Data Base

// Routes import
const articleRoute = require('./routes/article')
const authorRoute = require('./routes/author')
const adminRoute = require('./routes/admin');
const commentRoutes = require('./routes/comments.js');

const app = express()

app.use(express.json())  // Now we can accept json data
app.use(cors())

// Using routes
app.use('/article', articleRoute)  // http://127.0.0.1:3000/article
app.use('/author', authorRoute)   // http://127.0.0.1:3000/author
app.use('/admin', adminRoute);    // http://127.0.0.1:3000/admin
app.use('/api/comments', commentRoutes);


app.use('/getimage', express.static('./uploads'))  // Link to get images from uploads




app.listen(3000, () => console.log('Server Works'))  // Affiche Server Works
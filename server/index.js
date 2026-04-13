const express = require('express')
const mongoose = require('mongoose')
const app = express()

app.use(express.json())

// Connect MongoDB
mongoose.connect('mongodb://localhost:27017/jwtdemo')
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.log(err))

// Routes
const authRoutes = require('./routes/auth')
app.use('/api/auth', authRoutes)

app.listen(5000, () => {
  console.log('Server running on port 5000')
})
const express = require('express')
const cors = require('cors')
const { init, db } = require('./db')
const authRoutes = require('./routes/auth')
const userRoutes = require('./routes/users')
const postRoutes = require('./routes/posts')

const app = express()
app.use(cors())
app.use(express.json())

app.use('/auth', authRoutes)
app.use('/users', userRoutes)
app.use('/posts', postRoutes)

const PORT = process.env.PORT || 4000

init().then(() => {
  app.listen(PORT, () => console.log(`Server listening on ${PORT}`))
})

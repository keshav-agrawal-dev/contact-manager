const express = require('express')
const cors = require('cors')
const connectDb = require('./config/db.js')
const userRoutes = require('./routes/userRoutes')
const contactRoutes = require('./routes/contactRoutes')

require('dotenv').config()
connectDb()

const app = express()
const PORT = process.env.PORT

app.use(cors())
app.use(express.json())
app.use(userRoutes)
app.use(contactRoutes)

app.listen(PORT, () => {
  console.log(`PORT RUNNING ON ${PORT}`)
})

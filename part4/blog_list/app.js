import express from "express"
import config from "./utils/config.js"
import mongoose from "mongoose"
import blogController from "./controllers/blogs.js"

const app = express()
app.use(express.json())

const mongoUrl = config.MONGODB_URI
mongoose.connect(mongoUrl, { family: 4 })

app.use('/api/blogs', blogController)

export default app
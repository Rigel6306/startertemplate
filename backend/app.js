
const express = require('express')
const cors = require('cors')
const blogRouter = require('./routes/blogRouter')
const app = express()

app.use(cors());
app.use(express.json())

app.use('/blogs',blogRouter)

app.listen(5000,()=>{
    console.log("App is Listening on port 5000")
})
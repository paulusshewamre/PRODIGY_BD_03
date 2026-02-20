const express = require("express")
const app = express()

app.use(express.json())
const PORT = process.env.PORT || 3000
require('dotenv').config()


const { authMiddleware } = require("./middleware/auth.middleware")


//routes
const userRouter = require("./routes/users.routes")
const authRouter = require("./routes/auth.routes")

// app.use("/users", authMiddleware ,userRouter)
app.use("/users" ,userRouter)
app.use("/auth", authRouter)


app.get("/", (req, res)=> {
    res.json({success: true, message: "app is working"})
})


//error handling
const { errorHandler } = require("./middleware/error.middleware")
app.use(errorHandler)



//listiner
app.listen(PORT, () => {
    console.log(`server running at http://localhost:${PORT}`)
})
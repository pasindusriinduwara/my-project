import express from "express"
import mongoose from "mongoose"
import studentRouter from "./routes/StudentRouter.js"
import userRouter from "./routes/userRouter.js"

let mongoURL = "mongodb+srv://pasiindu2003_db_user:Anula79%40@cluster0.na5qqwi.mongodb.net/Users?retryWrites=true&w=majority&appName=Cluster0"

mongoose.connect(mongoURL).then(
    ()=>{
        console.log("Connected to the MongoDB cluster")
    }
)

let app = express()
app.listen(5000,()=>{
    console.log("server is running")

})
app.use(express.json())
app.use("/students",studentRouter)
app.use("/users",userRouter)
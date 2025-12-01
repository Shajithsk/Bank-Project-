import express from "express";
import bodyParser from 'body-parser';
import mongoose from "mongoose";
import cors from 'cors';
import bank from './route.js'

const app=express();
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({extended:true}))
app.use(bodyParser.text())

app.use(cors());

app.use('/api/bank',bank);


// mongoose.connect('mongodb+srv://shajith:12345@cluster0.zpjmxcj.mongodb.net/?retryWrites=true&w=majority')
const mongodb = "mongodb://localhost:27017/bank";

mongoose.connect(mongodb, { useNewUrlParser: true, useUnifiedTopology: true  })
.then(()=>console.log('db connected as bank'))
.catch((e)=>console.log('error'))

const port=process.env.PORT||9000

app.listen(port,()=>{console.log("server is running on port 9000")})
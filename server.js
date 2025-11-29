const express = require('express'); 
const {ObjectId }=require("mongodb")
const dbConnect = require('./db');  
const cors = require('cors');   
const app = express();
app.use(cors({origin:'*',methods:['GET','POST','PATCH','PUT','DELETE'],allowedHeaders:['Content-Type','Authorization']}));
app.use(express.json());

app.get('/students',  async(req, res) =>{
    try{
        const db = await dbConnect();
        const students = await db.collection('students').find({}).toArray();
        res.json(students);

    }catch(err){
        res.status(500).send("error message" + err.message);

    }
});

app.listen(5000, () =>console.log('Server is running on port 5000'))

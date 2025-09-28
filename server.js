const express = require('express')
const dotenv=require('dotenv')
const bodyparser=require('body-parser')
const {MongoClient, Collection}=require('mongodb')
const cors=require('cors')
dotenv.config()
const url='mongodb://localhost:27017';
const client=new MongoClient(url);
const dbName='passOP'
const app = express()
const port = 3000
app.use(bodyparser.json())
app.use(cors())
client.connect();
app.get('/', async(req, res) => {
    const db=client.db(dbName);
    const collection=db.collection('documents')
    const final=await collection.find({}).toArray();
    res.json(final)
})

app.post('/', async(req, res) => {
    const password=req.body
    const db=client.db(dbName);
    const collection=db.collection('passwords');
    const final=await collection.insertOne(password);
    res.send({success:true, result:final})
})

app.delete('/', async(req, res) => {
    const password=req.body
    const db=client.db(dbName);
    const collection=db.collection('passwords');
    const final=await collection.deleteOne(password);
    res.send({success:true, result:final})
})

app.listen(port, () => {
  console.log(`Example app listening on http://localhost:${port}`)
})

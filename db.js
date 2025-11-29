const {MongoClient} =require("mongodb");

const url="mongodb://localhost:27017";
const client=new MongoClient(url);
const dbName="LAX_DB";
async function dbConnect(){
    if(!client.topology||!client.topology.isConnected()){
        await client.connect();
        console.log("Connected to MongoDB");
    }    return client.db(dbName);
 
}   
module.exports=dbConnect;    
import { MongoClient } from 'mongodb';

const mongodb_uri = process.env.MONGODB_URI || "mongodb+srv://3sprojectpp:Kah00t1stTeuer%21@test-cluster.vujnbgr.mongodb.net/?retryWrites=true&w=majority&appName=test-cluster";

let db;
let client;

export async function connectToMongoDB() {
    try {
      client = new MongoClient(mongodb_uri, { useNewUrlParser: true, useUnifiedTopology: true });
      await client.connect();
      console.log('Connected to MongoDB');
      db = client.db();
      return db;
    } catch (err) {
      console.error('Error connecting to MongoDB:', err);
      throw err;
    }
}

export async function closeMongoDBConnection() {
    try {
      if (client) {
        await client.close();
        console.log('MongoDB client connection closed');
      }
    } catch (err) {
      console.error('Error closing MongoDB client connection:', err);
      throw err;
    }
}
  
export function getDBInstance() {
    if (!db) {
      throw new Error('MongoDB not connected');
    }
    return db;
}
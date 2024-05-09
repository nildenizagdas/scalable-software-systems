import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
var mongo = require('mongodb');

var MongoClient = mongo.MongoClient;
var url = "mongodb://MONGODB-URL"; // FIXME

MongoClient.connect(url, function(err, db) {
  if (err) throw err;
  var dbo = db.db("mydb"); // FIXME
  dbo.createCollection("test", function(err, res) {
    if (err) throw err;
    console.log("Collection created!");
    db.close();
  });
}); 

createApp(App).mount('#app')

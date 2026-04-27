const mongoose = require("mongoose");

const dbConnection = async () => {
  try {
    await mongoose.connect("mongodb://mankiratgurna2595_db_user:mankirat123@ac-qgrl5oa-shard-00-00.cpwa8rk.mongodb.net:27017,ac-qgrl5oa-shard-00-01.cpwa8rk.mongodb.net:27017,ac-qgrl5oa-shard-00-02.cpwa8rk.mongodb.net:27017/?authSource=admin&replicaSet=atlas-12p4b0-shard-0&ssl=true", {
      
    });
    console.log("✅ MongoDB Connected");
  } catch (err) {
    console.log("❌ Error:", err);
  }
};

module.exports = dbConnection;
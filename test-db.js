import mongoose from 'mongoose';

const mongoUri = "mongodb://naitikraiyani88_db_user:Naitik.41105@ac-cr4oqon-shard-00-00.dldars6.mongodb.net:27017,ac-cr4oqon-shard-00-01.dldars6.mongodb.net:27017,ac-cr4oqon-shard-00-02.dldars6.mongodb.net:27017/ai_fashion_studio?ssl=true&replicaSet=atlas-hd1lw3-shard-0&authSource=admin&retryWrites=true&w=majority";

console.log("Connecting to:", mongoUri);
mongoose.connect(mongoUri)
  .then(() => {
    console.log('MongoDB Atlas Connected Successfully.');
    process.exit(0);
  })
  .catch(err => {
    console.error('MongoDB Connection Error:', err);
    process.exit(1);
  });

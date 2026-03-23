import { app } from './server.js';
import { mongoose } from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();
const port = process.env.PORT;
const mongo_uri = process.env.MONGODB_URI;

try {
    await mongoose.connect(mongo_uri);
    console.log("Connected to mongo db.");

    app.listen(port, () => {
        console.log(`Server started on port ${port}`);
    })
} catch (e) {
    console.error(e);
}



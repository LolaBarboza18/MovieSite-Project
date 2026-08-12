// codigo base de datos
// MongoDB

// environment variable
import dotenv from "dotenv";
dotenv.config();
import app from "./server.js";
import mongodb from "mongodb";
import ReviewsDAO from "./dao/reviewsDAO.js";
import { error } from "console";
// DAO: data access object (patron)

const MongoClient = mongodb.MongoClient;
const mongo_username = process.env['MONGO_USERNAME'];
const mongo_password = process.env['MONGO_PASSWORD'];
const uri = `mongodb+srv://${mongo_username}:${mongo_password}@cluster0.wubowz1.mongodb.net/reviews?retryWrites=true&w=majority`
const port = process.env['PORT'];

MongoClient.connect(
    uri,
    {
        maxPoolSize: 50,
        wtimeoutMS: 2500,
        useNewUrlParser: true,
    })
    .catch(err => {
        console.error(err.stack)
        process.exit(1)
    })
    .then(async client => {
        await ReviewsDAO.injectDB(client);
        app.listen(port, () => {
            console.log(`servidor corriendo en puerto ${port}`)
            console.log(`API disponible en: http://localhost:${port}/api/v1/reviews`);
        })
    })
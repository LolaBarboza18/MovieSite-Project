// server Express(middleware): web framework para node.js
// cors:
// codigo main server

import express from "express";
import cors from "cors";
import reviews from "./api/reviews.route.js";

// acceso a express
const app = express();

app.use(cors());
app.use(express.json()); // acepta json en el cuerpo de un request gracias a middleware

//      ,-~~-.___.
//      / |  '     \      
//     (  )         0              
//      \_/-, ,----'         
//         ====                        
//         /  \-'~;   
//        /  __/~|  
//      =(  _____|

// routes iniciales
app.use("/api/v1/reviews", reviews); // url para crear API
app.use("*", (req, res) => res.status(404).json({error: "not found"})); // backup route

// importa app en el archivo que accede a la base de datos
export default app;
"use strict";

const dotenv = require("dotenv");
const {MongoClient,ObjectId} = require("mongodb");
const express = require("express");
const app = express();
const puerto = 3000
dotenv.config();

app.use(express.json());

let mongoClient;
let coleccionProductos;
let coleccionCambio;
let coleccionStock;

async function conectar(){
      
      try {
            mongoClient = new MongoClient(process.env.mongo_uri || "mongodb://localhost:27017");
            await mongoClient.connect();
            let db = mongoClient.db("api_vending_machine");
            coleccionProductos = db.collection("productos");
            coleccionCambio = db.collection("cambio");
            coleccionStock = db.collection("stock");
      } catch (error) {
            console.error("Fallo conexion a mongo"+error);
      }
      
      app.listen(puerto,() =>{
            console.log("Escuchando en http://localhost:"+puerto);
      });
}

conectar();

app.get("/",
      (req,res) => { res.status(200).json({ mensaje:"peticion raiz api vending machine" }); }
)
app.get("/productos",
      async function(req,res){
            try {
                  res.status(200).json( { "datos":await coleccionProductos.find().toArray() } ); 
            } catch (error) {
                  res.status(500).json({mensaje:"Error: " + error})
            }
      }
)
app.get("/stock",
      async function(req,res){
            try {
                  res.status(200).json( {"datos":await coleccionStock.find().toArray()} ); 
            } catch (error) {
                  res.status(500).json( {mensaje:"Error: " + error} )
            }
      }
)
app.get("/cambio",
      async function(req,res){
            try {
                  res.status(200).json( {"datos":await coleccionCambio.find().toArray()} ); 
            } catch (error) {
                  res.status(500).json( {mensaje:"Error: " + error} )
            }
      }
)

app.post("/productos",
      async function (req,res) {
            try {
                  //COMPROBACION
                  let datos = req.body;
                  //if no se que
                  //req.body
                  let resultado = await coleccionCambio.insertOne(datos);
                  res.status(200).json({
                        mensaje: "producto agregado",
                        id: resultado.insertedId,
                        ...datos
                  });
            } catch (error) {
                  res.status(500).json({mensaje:"Error"+error})
            }
      }
)
app.post("/cambio",
      async function (req,res) {
            try {
                  //COMPROBACION
                  let datos = req.body;
                  //if no se que
                  //req.body
                  let resultado = await coleccionCambio.insertOne(datos);
                  res.status(200).json({
                        mensaje: "producto agregado",
                        id: resultado.insertedId,
                        ...datos
                  });
            } catch (error) {
                  res.status(500).json({mensaje:"Error"+error})
            }
      }
)
app.post("/stock",
      async function (req,res) {
            try {
                  //COMPROBACION
                  let datos = req.body;
                  //if no se que
                  //req.body
                  let resultado = await coleccionStock.insertOne(datos);
                  res.status(200).json({
                        mensaje: "producto agregado",
                        id: resultado.insertedId,
                        ...datos
                  });
            } catch (error) {
                  res.status(500).json({mensaje:"Error"+error})
            }
      }
)
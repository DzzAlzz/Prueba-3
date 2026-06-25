const express = require("express");
const mysql = require("mysql2");
const path = require("path");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, "public")));

const db = mysql.createConnection({
    host: "127.0.0.1",
    user: "root",
    password: "",
    database: "evaformlll",
    port: 3307
});
db.connect(function(error){

    if(error){
        console.log("No se pudo conectar a MySQL");
        console.log(error.message);
        return;
    }
    console.log("Conectado correctamente a MySQL");
});
app.get("/", function(req,res){

    res.sendFile(path.join(__dirname,"public","index.html"));

});
app.post("/guardar", function(req,res){

    const datos = req.body;

    console.log(datos);

    res.json({
        ok:true,
        mensaje:"Datos recibidos correctamente"
    });
});
app.listen(PORT,function(){

    console.log("Servidor iniciado en http://localhost:3000");

});
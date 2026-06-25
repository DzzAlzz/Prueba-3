const express = require("express");
const mysql = require("mysql2");
const path = require("path");

const app = express();
const PORT = 3000;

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
app.get("/", function(req, res){
    res.sendFile(path.join(__dirname, "public", "index.html"));
});
app.post("/guardar", function(req, res){

    const nombre = req.body.nombre;
    const correo = req.body.correo;
    const telefono = req.body.telefono;
    const mensaje = req.body.mensaje;

    const sql = "INSERT INTO contactos (nombre, correo, telefono, mensaje) VALUES (?, ?, ?, ?)";

    db.query(sql, [nombre, correo, telefono, mensaje], function(error){

        if(error){
            console.log(error);
            res.send("Error al guardar los datos en la base de datos");
            return;
        }
        res.send("Datos guardados correctamente en la base de datos");

    });
});
app.listen(PORT, function(){
    console.log("Servidor iniciado en http://localhost:3000");
});
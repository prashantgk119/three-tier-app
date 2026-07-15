const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

db.query(`
CREATE TABLE IF NOT EXISTS recipes(
id INT AUTO_INCREMENT PRIMARY KEY,
name VARCHAR(100),
description VARCHAR(255)
)`);

app.get("/recipes", (req, res) => {

    db.query("SELECT * FROM recipes", (err, result) => {

        if(err) return res.status(500).json(err);

        res.json(result);

    });

});

app.post("/recipes", (req,res)=>{

    const {name,description}=req.body;

    db.query(
        "INSERT INTO recipes(name,description) VALUES(?,?)",
        [name,description],
        ()=>{

            res.json({
                message:"Recipe Added"
            });

        }
    );

});

app.listen(3000,()=>{

    console.log("Backend Running on Port 3000");

});
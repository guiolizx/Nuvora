import express from "express";
import mysql from "mysql2/promise";
import cors from "cors";
import dotenv from "dotenv";
import fs from "fs";

dotenv.config()

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,

    ssl: {
        ca: fs.readFileSync("./ca.pem")
    }
});

app.get("/usuarios",async(req,res)=>{
    const [usuarios] = await db.query(
        "SELECT * FROM usuario"
    );

    res.json(usuarios);
})

app.get("/produtos", async(req,res)=> {
    const [produtos] = await db.query(
        "SELECT * FROM produto"
    )

    res.json(produtos)
})

app.post("/usuarios", async (req,res)=> {
    const {ds_usuario, id_tipo} = req.body;

    const [result] = await db.query(
        "INSERT INTO usuario (ds_usuario, id_tipo) VALUES (?, ?)",
        [ds_usuario,id_tipo]
    );

    res.status(201).json({
        message: "Usuario criado!",
        id_usuario: result.insertId
    })
})

app.post("/produtos", async (req,res) => {
    const {ds_produto,nm_qtd_produto,id_categoria,nm_preco_produto,gtin_produto} = req.body;
    const [result] = await db.query (
        "INSERT INTO produto (ds_produto,nm_qtd_produto,id_categoria,nm_preco_produto,gtin_produto) VALUES (?,?,?,?,?)",
        [ds_produto,nm_qtd_produto,id_categoria,nm_preco_produto,gtin_produto]
    );

    res.status(201).json({
        message: "Produto Criado",
        id_produto: result.insertId
    })
})

app.delete("/usuarios/:id", async (req,res) => {
    const {id} = req.params;

    const [result] = await db.query(
        "DELETE FROM usuario WHERE id_usuario = ?",
        [id]
    );

    if(result.affectedRows === 0){
        return res.status(404).json({
            message: "Usuario nao encontrado"
        });
    }

    res.json({
        message: "Usuario deletado!"
    })
})

app.delete("/produtos/:id",async(req,res) => {
    const {id} = req.params;
    const [result] = await db.query(
        "DELETE FROM produto WHERE id_produto = ?",
        [id]
    );

    if(result.affectedRows === 0) {
        return res.status(404).json ({
            message:"Produto nao encontrado"
        });
    }

    return res.json({
        message: "Produto Deletado!"
    })
})

app.patch("/usuarios/:id", async (req,res) => {
    const {id} = req.params;
    const { ds_usuario,id_tipo } = req.body;

    const [result] = await db.query(
        `UPDATE usuario
         SET ds_usuario = ?,
             id_tipo = ?
         WHERE id_usuario = ?`,
        [
            ds_usuario,
            id_tipo,
            id
        ]
    )

    if(result.affectedRows === 0){
        return res.status(404).json({
            message: "Usuario nao encontrado!"
        })
    }

    return res.json({
        message: "Usuario atualizado"
    })
})

app.patch("/produtos/:id", async (req,res)=> {
    const {id} = req.params;
    const {
        ds_produto,
        nm_qtd_produto,
        id_categoria,
        nm_preco_produto
    } = req.body;

    const [result] = await db.query(
        `UPDATE produto
         SET ds_produto = ?,
             nm_qtd_produto = ?,
             id_categoria = ?,
             nm_preco_produto = ?
        WHERE id_produto = ?`,
        [
            ds_produto,
            nm_qtd_produto,
            id_categoria,
            nm_preco_produto,
            id
        ]
    );

    if(result.affectedRows === 0){
        return res.status(404).json({
            message: "Produto nao encontrado!"
        });
    }

    res.json({
        message: "Produto atualizado!"
    })
})

const PORT = process.env.PORT || 3001

app.listen(PORT, "0.0.0.0",()=>{
    console.log(`API rodando na porta ${PORT}`);
})
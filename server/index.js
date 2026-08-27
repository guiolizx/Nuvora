import express from "express";
import mysql from "mysql2/promise";
import cors from "cors";
import dotenv from "dotenv";
import fs from "fs";

import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"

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

function autenticar(req,res,next) {
    const auth = req.headers.authorization;

    if(!auth) {
        return res.status(401).json({
            message: "Nao autenticado!"
        });
    }

    const token = auth.split(" ")[1]

    try{
        req.usuario = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        next();
    } catch {
        return res.status(401).json({
            message: "Token invalido ou expirado"
        })
    }
}

function permitirTipos(...tipos){
    return (req,res,next) => {
        if(!tipos.includes(req.usuario.id_tipo)){
            return res.status(403).json({
                message: "Sem permicao"
            });
        }

        next();
    }
}

app.get("/usuarios",autenticar,permitirTipos(3),async(req,res)=>{
    const [usuarios] = await db.query(
        "SELECT id_usuario, ds_usuario, id_tipo FROM usuario"
    );

    res.json(usuarios);
})

app.get("/usuarios/:id",async(req,res)=> {
    const {id} = req.params;
    const [usuarios] = await db.query(
        "SELECT ds_usuario, id_tipo FROM usuario WHERE id_usuario = ?",
        [id]
    )

    if(usuarios.length === 0){
        return res.status(404).json({
            message: "Usuario nao encontrado"
        });
    }

    return res.json(usuarios[0])
});

app.get("/produtos",autenticar,permitirTipos(1,2,3), async(req,res)=> {
    const [produtos] = await db.query(
        "SELECT * FROM produto"
    )

    res.json(produtos)
})

app.get("/produtos/:id", async(req,res) => {
    const {id} = req.params;
    const [produtos] = await db.query(
        "SELECT * FROM produto WHERE id_produto = ?",
        [id]
    )

    if(produtos.length === 0){
        return res.status(404).json({
            message: "Produto nao encontrado"
        });
    }

    return res.json(produtos[0])
});

app.post("/usuarios",autenticar,permitirTipos(3), async (req,res)=> {
    const {ds_usuario, ds_senha, id_tipo} = req.body;

    const senhaHash = await bcrypt.hash(ds_senha,10);

    const [result] = await db.query(
        "INSERT INTO usuario (ds_usuario, ds_senha, id_tipo) VALUES (?, ?, ?)",
        [ds_usuario, senhaHash, id_tipo]
    );

    res.status(201).json({
        message: "Usuario criado!",
        id_usuario: result.insertId
    })
})

app.post("/login", async (req,res) => {
    const {ds_usuario,ds_senha} = req.body;

    const [usuarios] = await db.query(
        "SELECT * FROM usuario WHERE ds_usuario = ?",
        [ds_usuario]
    );

    if(usuarios.length === 0){
        return res.status(404).json({
            message: "Usuario ou senha incorretos"
        });
    }

    const usuario = usuarios[0];

    const senhaCorreta = await bcrypt.compare(
        ds_senha,
        usuario.ds_senha,
    );

    if(!senhaCorreta) {
        return res.status(401).json({
            message: "Usuario ou senha incorretos"
        });
    }

    const token = jwt.sign(
        {
            id_usuario: usuario.id_usuario,
            id_tipo: usuario.id_tipo
        },
        process.env.JWT_SECRET,
        {expiresIn: "8h"}
    );

    res.json({
        message: "Login realizado!",
        token,
        usuario: {
            id_usuario: usuario.id_usuario,
            ds_usuario: usuario.ds_usuario,
            id_tipo: usuario.id_tipo
        }
    });
}) 

app.post("/produtos", autenticar,permitirTipos(2,3), async (req,res) => {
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

app.delete("/usuarios/:id",autenticar,permitirTipos(3), async (req,res) => {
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

app.delete("/produtos/:id",autenticar,permitirTipos(2,3),async(req,res) => {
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

app.patch("/usuarios/:id",autenticar,permitirTipos(3), async (req,res) => {
    const {id} = req.params;
    const { ds_usuario,ds_senha, id_tipo } = req.body;

    let sql;
    let params;

    if(ds_senha) {
        const senhaHash = await bcrypt.hash(ds_senha,10);

        sql = `UPDATE usuario
                SET ds_usuario = ?,
                    ds_senha = ?,
                    id_tipo = ?
                WHERE id_usuario = ?`;

        params = [
            ds_usuario,
            senhaHash,
            id_tipo,
            id
        ];
    }else {
        sql = `
            UPDATE usuario
            SET ds_usuario = ?,
                id_tipo = ?
            WHERE id_usuario = ?
        `;

        params = [
            ds_usuario,
            id_tipo,
            id
        ];
    }

   const [result] = await db.query(sql,params);

    if(result.affectedRows === 0){
        return res.status(404).json({
            message: "Usuario nao encontrado!"
        })
    }

    return res.json({
        message: "Usuario atualizado"
    })
})

app.patch("/produtos/:id",autenticar,permitirTipos(2,3), async (req,res)=> {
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
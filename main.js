import express from 'express';
import sqlite3 from 'sqlite3';
import { open } from 'sqlite';

const app = express();

app.use(express.json());

const db = await open({
    filename: './todos.db',
    driver: sqlite3.Database
});

app.post("/agrega_todo", async (req,res) => {

    const { todo } = req.body;

    const result = await db.run(
        "INSERT INTO todos (todo) VALUES (?)",
        [todo]
    );

    res.status(201).json({
        message: "Los datos se guardaron correctamente",
        id: result.lastID,
        todo: todo
    });

});

app.listen(3000, () => {
    console.log ('Servidor en el puerto 3000')
});
import express from "express";
import cors from "cors";
import pool from "./db.js";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/plantas", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM plantas");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }

});

app.post("/plantas", async (req, res) => {
  try {
    const {
      nome_popular,
      nome_cientifico,
      familia_botanica,
      origem_distribuicao,
      usos_medicinais,
      principios_ativos,
      parte_utilizada,
      modo_preparo,
      contraindicacoes,
      imagem
    } = req.body;

    const sql = `
      INSERT INTO plantas 
      (nome_popular, nome_cientifico, familia_botanica, origem_distribuicao, 
       usos_medicinais, principios_ativos, parte_utilizada, modo_preparo, 
       contraindicacoes, imagem)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const [result] = await pool.query(sql, [
      nome_popular,
      nome_cientifico,
      familia_botanica,
      origem_distribuicao,
      usos_medicinais,
      principios_ativos,
      parte_utilizada,
      modo_preparo,
      contraindicacoes,
      imagem
    ]);

    res.status(201).json({ id: result.insertId, message: "Planta cadastrada com sucesso!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000");
});

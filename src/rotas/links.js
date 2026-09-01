const express = require("express");

const router = express.Router();

// ─── Tarefa B — Links úteis ───────────────────────────────────────────────────
// Armazenamento EM MEMÓRIA (não use banco de dados neste trabalho).
const links = [];
let proximoId = 1;

// GET /links — lista todos os links.
router.get("/", (req, res) => {
  res.status(201).json(links)
});


router.post("/", (req, res) => {

  const { titulo, link } = req.body;

  if (!titulo || !link) {
    return res.status(400).json({ erro: "Título e link são necessários." })
  }

  const novoLink = {
    id: proximoId++,
    titulo,
    link
  };

  links.push(novoLink);

  res.status(201).json(novoLink);
});

module.exports = router;

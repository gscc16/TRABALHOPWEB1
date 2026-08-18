const express = require("express");

const router = express.Router();

let proximoId = 1;
const avisos = [{ id: proximoId++, titulo: "ASSALTO", mensagem: "Uma véa está assaltando os estudantes do IFAL" },
  { id: proximoId++, titulo: "PARALISAÇÃO", mensagem: "Não terá aula no mês de setembro" }
];

router.get("/", (req, res) => {
  res.status(200).json(avisos);
});

router.post("/", (req, res) => {
  const { titulo, mensagem } = req.body;

  if (!titulo || !mensagem) {
    return res.status(400).json({ erro: "Título e mensagem são obrigatórios." });
  }

  const novoAviso = {
    id: proximoId++,
    titulo,
    mensagem
  };

  avisos.push(novoAviso);

  res.status(201).json(novoAviso);
});

module.exports = router;

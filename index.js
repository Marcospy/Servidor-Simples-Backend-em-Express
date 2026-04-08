const express = require('express');
const app = express();
const porta = 3000;

// Middleware para o Express entender JSON (necessário para POST/PUT)
app.use(express.json());

// 1. Rota GET (Leitura)
app.get('/', (req, res) => {
  res.json({ mensagem: "Rota GET: Dados visualizados com sucesso!" });
});

// 2. Rota POST (Criação)
app.post('/usuarios', (req, res) => {
  res.json({ mensagem: "Rota POST: Novo usuário criado!" });
});

// 3. Rota PUT (Atualização Geral)
app.put('/usuarios/1', (req, res) => {
  res.json({ mensagem: "Rota PUT: Usuário 1 atualizado completamente!" });
});

// 4. Rota PATCH (Atualização Parcial)
app.patch('/usuarios/1', (req, res) => {
  res.json({ mensagem: "Rota PATCH: Nome do usuário 1 alterado!" });
});

// 5. Rota DELETE (Remoção)
app.delete('/usuarios/1', (req, res) => {
  res.json({ mensagem: "Rota DELETE: Usuário 1 removido do sistema!" });
});

app.listen(porta, () => {
  console.log(`Servidor rodando em http://localhost:${porta}`);
});
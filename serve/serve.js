const express = require('express');
const app = express();
const port = 3000;

// Habilita o servidor a ler requisições com formato JSON
app.use(express.json());

// Rota principal (página inicial)
app.get('/', (req, res) => {
  res.send('Servidor Node.js configurado com sucesso!');
});

// Inicia o servidor
app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});

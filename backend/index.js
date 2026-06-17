const express = require('express');
const app = express();
const PORT = 3000;

app.get('/message', (req, res) => {
  res.json({ message: 'Backend funcionando' });
});

app.listen(PORT, () => {
  console.log(`Server rodando na porta ${PORT}`);
});

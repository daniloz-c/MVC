const express = require('express');
const UserView = require('./view/userView');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.send("Olá Mundo!");
})

app.use('/', UserView);

app.listen(1080, () => {
    console.info(`Servidor rodando na porta ${1080}`);
})

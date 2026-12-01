const express = require("express");
const routes = express.Router();

const {
    cadastrar,
    listar,
    buscar,
    atualizar,
    excluir,
    resumo,
} = require("../controllers/consumo.controller");

routes.post("/cadastrar", cadastrar);
routes.get("/listar", listar);
routes.get("/buscar/:id", buscar);
routes.patch("/atualizar/:id", atualizar);
routes.delete("/excluir/:id", excluir);
routes.get("/resumo", resumo);

module.exports = routes;

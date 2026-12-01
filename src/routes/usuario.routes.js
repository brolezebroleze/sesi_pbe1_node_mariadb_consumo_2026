const express = require("express");
const routes = express.Router();

const {
    cadastrar,
    listar,
    buscar,
    atualizar,
    excluir,
    login,
} = require("../controllers/usuario.controller");

routes.post("/cadastrar", cadastrar);
routes.get("/listar", listar);
routes.get("/buscar/:id", buscar);
routes.patch("/atualizar/:id", atualizar);
routes.delete("/excluir/:id", excluir);
routes.post("/login", login);

module.exports = routes;

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const usuarioroutes = require("./src/routes/usuario.routes");
app.use("/usuarios", usuarioroutes);

const consumoroutes = require("./src/routes/consumo.routes");
app.use("/consumos", consumoroutes);

app.use((erro, req, res, next) => {
    if (erro.code === "ER_DUP_ENTRY") {
        return res.status(409).json({ erro: "Email já cadastrado" });
    }

    if (erro.code === "ER_NO_REFERENCED_ROW_2") {
        return res.status(400).json({ erro: "usuarioId não existe" });
    }

    if (erro.code === "ER_ROW_IS_REFERENCED_2") {
        return res
            .status(409)
            .json({ erro: "Usuário possui registros e não pode ser excluído" });
    }

    if (erro.type === "entity.parse.failed") {
        return res.status(400).json({ erro: "JSON inválido" });
    }

    console.error(erro);

    res.status(500).json({ erro: "Erro interno no servidor" });
});

app.listen(3000, () => {
    console.log("Servidor Online em http://localhost:3000");
});

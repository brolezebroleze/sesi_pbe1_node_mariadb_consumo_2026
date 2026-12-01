const usuarioModel = require("../models/usuario.model");

const textoValido = (valor) => typeof valor === "string" && valor.trim() !== "";

const cadastrar = async (req, res) => {
    const { nome, email, senha } = req.body || {};
    if (![nome, email, senha].every(textoValido)) {
        return res.status(400).json({ erro: "Informe nome, email e senha" });
    }

    const resposta = await usuarioModel.cadastrar({
        nome,
        email,
        senha,
    });

    res.status(201).json(resposta);
};

const listar = async (req, res) => {
    const resposta = await usuarioModel.listar();

    res.status(200).json(resposta);
};

const buscar = async (req, res) => {
    const resposta = await usuarioModel.buscar(req.params.id);
    if (resposta.length === 0) {
        return res.status(404).json({ erro: "Usuário não encontrado" });
    }

    res.status(200).json(resposta);
};

const atualizar = async (req, res) => {
    const { nome, email, senha } = req.body || {};
    const enviados = [nome, email, senha].filter(
        (valor) => valor !== undefined,
    );
    if (enviados.length === 0 || !enviados.every(textoValido)) {
        return res
            .status(400)
            .json({ erro: "Envie nome, email ou senha com um valor válido" });
    }

    const resposta = await usuarioModel.atualizar(
        {
            nome,
            email,
            senha,
        },
        req.params.id,
    );
    if (resposta.affectedRows === 0) {
        return res.status(404).json({ erro: "Usuário não encontrado" });
    }

    res.status(200).json({ mensagem: "Usuário atualizado" });
};

const excluir = async (req, res) => {
    const resposta = await usuarioModel.excluir(req.params.id);
    if (resposta.affectedRows === 0) {
        return res.status(404).json({ erro: "Usuário não encontrado" });
    }

    res.status(204).end();
};

const login = async (req, res) => {
    const { email, senha } = req.body || {};
    if (![email, senha].every(textoValido)) {
        return res.status(400).json({ erro: "Informe email e senha" });
    }

    const usuario = await usuarioModel.login({
        email,
        senha,
    });
    if (!usuario) {
        return res.status(401).json({ erro: "Email ou senha inválidos" });
    }

    res.status(200).json({
        mensagem: "Login realizado com sucesso",
        usuario,
    });
};

module.exports = {
    cadastrar,
    listar,
    buscar,
    atualizar,
    excluir,
    login,
};

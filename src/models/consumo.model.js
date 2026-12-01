const con = require("../config/db");

const cadastrar = async (dados) => {
    const [resultado] = await con.query("INSERT INTO consumo SET ?;", [dados]);

    return {
        id: resultado.insertId,
        ...dados,
    };
};

const listar = async () => {
    const [resultado] = await con.query("SELECT * FROM consumo;");

    return resultado;
};

const buscar = async (id) => {
    const [resultado] = await con.query("SELECT * FROM consumo WHERE id = ?;", [
        id,
    ]);

    return resultado;
};

const atualizar = async (dados, id) => {
    const [resultado] = await con.query("UPDATE consumo SET ? WHERE id = ?;", [
        dados,
        id,
    ]);

    return resultado;
};

const excluir = async (id) => {
    const [resultado] = await con.query("DELETE FROM consumo WHERE id = ?;", [
        id,
    ]);

    return resultado;
};

const resumo = async () => {
    const [resultado] = await con.query(
        `
            SELECT AVG(consumoKwh) AS media
            FROM consumo;
        `,
    );

    const media = Number(resultado[0].media || 0);

    return { mediaConsumoKwh: Number(media.toFixed(2)) };
};

module.exports = {
    cadastrar,
    listar,
    buscar,
    atualizar,
    excluir,
    resumo,
};

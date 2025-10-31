const db = require("../../../database/databaseconfig");

const getAllContas = async () => {
  return (
    await db.query(
      "SELECT * FROM contaspagar WHERE deleted = false ORDER BY DataVencimento ASC"
    )
  ).rows;
};

const getContaByID = async (contaIDPar) => {
  return (
    await db.query(
      "SELECT * FROM contaspagar WHERE contasID = $1 AND deleted = false",
      [contaIDPar]
    )
  ).rows;
};

const insertContas = async (contaREGPar) => {
  let linhasAfetadas, msg = "ok";
  try {
    linhasAfetadas = (
      await db.query(
        "INSERT INTO contaspagar (Descricao, Valor, DataVencimento, ID_Cliente) VALUES ($1, $2, $3, $4)",
        [
          contaREGPar.Descricao,
          contaREGPar.Valor,
          contaREGPar.DataVencimento,
          contaREGPar.ID_Cliente
        ]
      )
    ).rowCount;
  } catch (error) {
    msg = "[mdlContasPagar|insertContas] " + error.detail;
    linhasAfetadas = -1;
  }
  return { msg, linhasAfetadas };
};

const updateContas = async (contaIDPar, contaREGPar) => {
  let linhasAfetadas, msg = "ok";
  try {
    linhasAfetadas = (
      await db.query(
        "UPDATE contaspagar SET Descricao = $1, Valor = $2, DataVencimento = $3, ID_Cliente = $4 WHERE contasID = $5",
        [
          contaREGPar.Descricao,
          contaREGPar.Valor,
          contaREGPar.DataVencimento,
          contaREGPar.ID_Cliente,
          contaIDPar
        ]
      )
    ).rowCount;
  } catch (error) {
    msg = "[mdlContasPagar|updateContas] " + error.detail;
    linhasAfetadas = -1;
  }
  return { msg, linhasAfetadas };
};

const deleteContas = async (contaIDPar) => {
  let linhasAfetadas, msg = "ok";
  try {
    linhasAfetadas = (
      await db.query(
        "UPDATE contaspagar SET deleted = true WHERE contasID = $1",
        [contaIDPar]
      )
    ).rowCount;
  } catch (error) {
    msg = "[mdlContasPagar|deleteContas] " + error.detail;
    linhasAfetadas = -1;
  }
  return { msg, linhasAfetadas };
};

module.exports = {
  getAllContas,
  getContaByID,
  insertContas,
  updateContas,
  deleteContas,
};

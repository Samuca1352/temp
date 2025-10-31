const db = require("../../../database/databaseconfig");

/**
 * Busca todos os clientes que não foram removidos (soft delete).
 */
const getAllClientes = async () => {
  return (
    await db.query(
      "SELECT * FROM clientes WHERE deleted = false ORDER BY nome ASC"
    )
  ).rows;
};

/**
 * Busca um cliente específico pelo ID, desde que não esteja removido.
 */
const getClienteByID = async (clienteIDPar) => {
  return (
    await db.query(
      "SELECT * FROM clientes WHERE clienteid = $1 AND deleted = false",
      [clienteIDPar]
    )
  ).rows;
};

/**
 * Insere um novo cliente.
 */
const insertClientes = async (clienteREGPar) => {
  let linhasAfetadas;
  let msg = "ok";
  try {
    linhasAfetadas = (
      await db.query(
        "INSERT INTO clientes (nome, cpf_cnpj) VALUES ($1, $2)",
        [clienteREGPar.Nome, clienteREGPar.CPF_CNPJ]
      )
    ).rowCount;
  } catch (error) {
    msg = "[mdlClientes|insertClientes] " + error.detail;
    linhasAfetadas = -1;
  }
  return { msg, linhasAfetadas };
};

/**
 * Atualiza um cliente existente pelo ID.
 */
const updateClientes = async (clienteIDPar, clienteREGPar) => {
  let linhasAfetadas;
  let msg = "ok";
  try {
    linhasAfetadas = (
      await db.query(
        "UPDATE clientes SET nome = $1, cpf_cnpj = $2 WHERE clienteid = $3",
        [clienteREGPar.Nome, clienteREGPar.CPF_CNPJ, clienteIDPar]
      )
    ).rowCount;
  } catch (error) {
    msg = "[mdlClientes|updateClientes] " + error.detail;
    linhasAfetadas = -1;
  }
  return { msg, linhasAfetadas };
};

/**
 * "Exclui" um cliente (soft delete) atualizando 'deleted' para true.
 */
const deleteClientes = async (clienteIDPar) => {
  let linhasAfetadas;
  let msg = "ok";
  try {
    linhasAfetadas = (
      await db.query(
        "UPDATE clientes SET deleted = true WHERE clienteid = $1",
        [clienteIDPar]
      )
    ).rowCount;
  } catch (error) {
    msg = "[mdlClientes|deleteClientes] " + error.detail;
    linhasAfetadas = -1;
  }
  return { msg, linhasAfetadas };
};

module.exports = {
  getAllClientes,
  getClienteByID,
  insertClientes,
  updateClientes,
  deleteClientes,
};

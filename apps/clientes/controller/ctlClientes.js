const mdlClientes = require("../model/mdlClientes");

// 🔹 GET - Retorna todos os clientes não removidos
const getAllClientes = async (req, res) => {
  try {
    const registros = await mdlClientes.getAllClientes();
    res.json({ status: "ok", registros });
  } catch (error) {
    res.status(500).json({ status: "erro", msg: error.message });
  }
};

// 🔹 GET - Retorna cliente por ID
const getClienteByID = async (req, res) => {
  try {
    const clienteID = parseInt(req.params.id);
    const registro = await mdlClientes.getClienteByID(clienteID);
    res.json({ status: "ok", registro });
  } catch (error) {
    res.status(500).json({ status: "erro", msg: error.message });
  }
};

// 🔹 POST - Insere um novo cliente
const insertClientes = async (req, res) => {
  try {
    const clienteREG = req.body; // { Nome, CPF_CNPJ }
    const { msg, linhasAfetadas } = await mdlClientes.insertClientes(clienteREG);
    res.json({ status: msg, linhasAfetadas });
  } catch (error) {
    res.status(500).json({ status: "erro", msg: error.message });
  }
};

// 🔹 PUT - Atualiza cliente existente
const updateClientes = async (req, res) => {
  try {
    const clienteID = parseInt(req.params.id);
    const clienteREG = req.body;
    const { msg, linhasAfetadas } = await mdlClientes.updateClientes(clienteID, clienteREG);
    res.json({ status: msg, linhasAfetadas });
  } catch (error) {
    res.status(500).json({ status: "erro", msg: error.message });
  }
};

// 🔹 DELETE (Soft Delete) - Marca cliente como deletado
const deleteClientes = async (req, res) => {
  try {
    const clienteID = parseInt(req.params.id);
    const { msg, linhasAfetadas } = await mdlClientes.deleteClientes(clienteID);
    res.json({ status: msg, linhasAfetadas });
  } catch (error) {
    res.status(500).json({ status: "erro", msg: error.message });
  }
};

module.exports = {
  getAllClientes,
  getClienteByID,
  insertClientes,
  updateClientes,
  deleteClientes,
};

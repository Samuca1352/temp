const mdlContasPagar = require("../model/mdlContasPagar");

const getAllContas = async (req, res) => {
  try {
    const registros = await mdlContasPagar.getAllContas();
    res.json({ status: "ok", registros });
  } catch (error) {
    res.status(500).json({ status: "erro", msg: error.message });
  }
};

const getContaByID = async (req, res) => {
  try {
    const contaID = parseInt(req.params.id);
    const registro = await mdlContasPagar.getContaByID(contaID);
    res.json({ status: "ok", registro });
  } catch (error) {
    res.status(500).json({ status: "erro", msg: error.message });
  }
};

const insertContas = async (req, res) => {
  try {
    const contaREG = req.body;
    const { msg, linhasAfetadas } = await mdlContasPagar.insertContas(contaREG);
    res.json({ status: msg, linhasAfetadas });
  } catch (error) {
    res.status(500).json({ status: "erro", msg: error.message });
  }
};

const updateContas = async (req, res) => {
  try {
    const contaID = parseInt(req.params.id);
    const contaREG = req.body;
    const { msg, linhasAfetadas } = await mdlContasPagar.updateContas(contaID, contaREG);
    res.json({ status: msg, linhasAfetadas });
  } catch (error) {
    res.status(500).json({ status: "erro", msg: error.message });
  }
};

const deleteContas = async (req, res) => {
  try {
    const contaID = parseInt(req.params.id);
    const { msg, linhasAfetadas } = await mdlContasPagar.deleteContas(contaID);
    res.json({ status: msg, linhasAfetadas });
  } catch (error) {
    res.status(500).json({ status: "erro", msg: error.message });
  }
};

module.exports = {
  getAllContas,
  getContaByID,
  insertContas,
  updateContas,
  deleteContas,
};

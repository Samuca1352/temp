const express = require("express");
const routerApp = express.Router();

// --- 1. Importar os Controllers do projeto ---
const appClientes = require("../apps/clientes/controller/ctlClientes");
const appContasPagar = require("../apps/contasPagar/controller/ctlContasPagar");
const appLogin = require("../apps/login/controller/ctlLogin");

// --- Middleware global (logging simples) ---
routerApp.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// --- Rota principal de teste ---
routerApp.get("/", (req, res) => {
  res.send("API do Projeto DW3 - Controle de Contas a Pagar");
});

// --- 2. Rotas de Login (Sem proteção JWT) ---
routerApp.post("/Login", appLogin.Login);
routerApp.post("/Logout", appLogin.Logout);

// --- Middleware de validação de ID para rotas com parâmetro ---
const validaID = (req, res, next) => {
  const id = parseInt(req.params.id);
  if (isNaN(id) || id <= 0) {
    return res.status(400).json({ status: "erro", msg: "ID inválido" });
  }
  next();
};

// --- 3. Rotas de Clientes (RESTful) ---
routerApp.route("/clientes")
  .get(appLogin.AutenticaJWT, appClientes.getAllClientes)
  .post(appLogin.AutenticaJWT, appClientes.insertClientes);

routerApp.route("/clientes/:id")
  .all(validaID) // Aplica validação de ID
  .get(appLogin.AutenticaJWT, appClientes.getClienteByID)
  .put(appLogin.AutenticaJWT, appClientes.updateClientes)
  .delete(appLogin.AutenticaJWT, appClientes.deleteClientes);

// --- 4. Rotas de Contas a Pagar (RESTful) ---
routerApp.route("/contas-pagar")
  .get(appLogin.AutenticaJWT, appContasPagar.getAllContas)
  .post(appLogin.AutenticaJWT, appContasPagar.insertContas);

routerApp.route("/contas-pagar/:id")
  .all(validaID) // Aplica validação de ID
  .get(appLogin.AutenticaJWT, appContasPagar.getContaByID)
  .put(appLogin.AutenticaJWT, appContasPagar.updateContas)
  .delete(appLogin.AutenticaJWT, appContasPagar.deleteContas);

module.exports = routerApp;

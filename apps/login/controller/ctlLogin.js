const jwt = require("jsonwebtoken");
const bCrypt = require("bcryptjs");
const mdlLogin = require("../model/mdlLogin");

const Login = async (req, res, next) => {
 const credencial = await mdlLogin.GetCredencial(req.body.username);
 
 if (credencial.length == 0) {
    // MELHORIA: Trocado 200 por 401
  return res.status(401).json({ message: "Usuário não identificado!" });
 }

 if (bCrypt.compareSync(req.body.password, credencial[0].password)) {
  //auth ok
  const username = credencial[0].username;
    // CORREÇÃO: Adicionando o ID ao token
    const id = credencial[0].usuarioid; 

  const token = jwt.sign({ id, username }, process.env.SECRET_API, {
   expiresIn: 600, // expires in 10min
  });
    // MUDANÇA: Retornando o usuário também, pode ser útil no front-end
  return res.json({ auth: true, token: token, username: username });
 }

  // MELHORIA: Trocado 200 por 401
 res.status(401).json({ message: "Login inválido!" });
};

function AutenticaJWT(req, res, next) {
 const tokenHeader = req.headers["authorization"];

 if (!tokenHeader)
  return res
      // MELHORIA: Trocado 200 por 401
   .status(401) 
   .json({ auth: false, message: "Não foi informado o token JWT" });

 const bearer = tokenHeader.split(" ");
 const token = bearer[1];

 jwt.verify(token, process.env.SECRET_API, function (err, decoded) {
  if (err)
   return res
        // MELHORIA: Trocado 200 por 401 (ou 403 Forbidden)
    .status(401)
    .json({ auth: false, message: "JWT inválido ou expirado" });

    // CORREÇÃO: Agora "decoded.id" existe e vai funcionar!
  req.userId = decoded.id; 
    req.username = decoded.username; // Adicionei o username também, se precisar
  next();
 });
}

const Logout = (req, res, next) => {
 res.json({ auth: false, token: null });
};

module.exports = {
 Login,
 Logout,
 AutenticaJWT,
};
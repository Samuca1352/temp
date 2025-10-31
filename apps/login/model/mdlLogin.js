const db = require("../../../database/databaseconfig");

const GetCredencial = async (loginPar) => {
 return (
  await db.query(
      // MUDANÇA: Adicionei "usuarioid" (ou o nome da sua chave primária)
   "SELECT usuarioid, username, password " + 
   "FROM usuarios WHERE username = $1 AND deleted = false", [loginPar]
  )
 ).rows;
};

module.exports = {
 GetCredencial,
};
const fs = require('fs');
const path = './nomes.json';
const senha = "Lu290320";

exports.handler = async function(event, context) {
  const auth = event.headers["authorization"];
  if(!auth || auth !== `Bearer ${senha}`) return { statusCode:401, body:"Não autorizado" };
  let nomes = [];
  try { nomes = JSON.parse(fs.readFileSync(path)); } catch(e){}
  return { statusCode:200, body: JSON.stringify(nomes) };
};

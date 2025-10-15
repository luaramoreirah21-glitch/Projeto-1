const fs = require('fs');
const path = './nomes.json';

exports.handler = async function(event, context) {
  if(event.httpMethod !== "POST") return { statusCode:405, body:"Método não permitido" };
  const { name } = JSON.parse(event.body);
  if(!name) return { statusCode:400, body:"Nome é obrigatório" };

  let nomes = [];
  try { nomes = JSON.parse(fs.readFileSync(path)); } catch(e){}
  nomes.push({ name, timestamp: Date.now() });
  fs.writeFileSync(path, JSON.stringify(nomes));
  return { statusCode:200, body: JSON.stringify({ message: "Obrigada por confirmar! Te aguardo no grande dia…🩷💙" }) };
};

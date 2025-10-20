let conteudo;

async function GetSuperUsers() {
  if (!conteudo) {
    throw new Error('Não foi possível localizar o arquivo.');
  }
  return conteudo.filter((user) => user.score >= 900 && user.active === true)
}

const apiModel = {
  upload: (file) => {
    try {
      if (!file) {
        throw new Error("Nenhum arquivo enviado!");
      }
      conteudo = JSON.parse(file.buffer.toString('utf-8'));
      return { "message": "Arquivo recebido com sucesso!", "users": conteudo.length };
    } catch (error) {
      return { "error": error.message };
    }
  },

  superUsers: async () => {
    try {
      const superUsers = await GetSuperUsers();

      return {
        "timestamp": new Date(),
        "execution_time_ms": null,
        "data": superUsers
      }
    } catch (error) {
      return { "error": error.message };
    }
  }
}

module.exports = apiModel
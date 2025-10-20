let conteudo;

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
  }
}

module.exports = apiModel
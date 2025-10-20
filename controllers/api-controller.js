const apiModel = require("../model/api-model");

const apiController = {
  upload: async (req, res) => {
    const result = await apiModel.upload(req.file);

    if (result.error) {
      res.status(400).json(result);
    }
    res.status(200).json(result);
  }
}

module.exports = apiController
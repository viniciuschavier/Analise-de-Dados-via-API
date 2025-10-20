const apiModel = require("../model/api-model");

const apiController = {
  upload: async (req, res) => {
    const result = await apiModel.upload(req.file);

    if (result.error) {
      res.status(400).json(result);
    }
    res.status(200).json(result);
  },

  superUsers: async (req, res) => {
    const inicio = new Date().getMilliseconds();

    const superUsers = await apiModel.superUsers();

    if (superUsers.error) {
      res.status(404).json(superUsers);
    }

    const final = new Date().getMilliseconds();

    superUsers.execution_time_ms = final - inicio > 0 ? final - inicio : 1;
    res.status(200).json(superUsers);
  },

  topCountries: async (req, res) => {
    const inicio = new Date().getMilliseconds();

    const topCountries = await apiModel.topCountries();

    if (topCountries.error) {
      res.status(400).json(topCountries);
    }
    const final = new Date().getMilliseconds();

    topCountries.execution_time_ms = final - inicio > 0 ? final - inicio : 1;

    res.status(200).json(topCountries)
  },

  teamInsights: async (req, res) => {
    const inicio = new Date().getMilliseconds();

    const teamInsights = await apiModel.teamInsights();

    const final = new Date().getMilliseconds();

    teamInsights.execution_time_ms = final - inicio > 0 ? final - inicio : 1;

    res.status(200).json(teamInsights)
  },

  activeUsersPerDay: async (req, res) => {
    const inicio = new Date().getMilliseconds();

    const activeUsersPerDay = await apiModel.activeUsersPerDay(+req.params.min);

    const final = new Date().getMilliseconds();

    activeUsersPerDay.execution_time_ms = final - inicio > 0 ? final - inicio : 1;

    res.status(200).json(activeUsersPerDay);
  }
}

module.exports = apiController
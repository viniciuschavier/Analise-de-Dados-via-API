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
  },

  topCountries: async () => {
    try {
      const superUsers = await GetSuperUsers();

      const countryCounts = {};

      superUsers.forEach(user => {
        const country = user.country
        if (country in countryCounts) {
          countryCounts[country]++;
        } else {
          countryCounts[country] = 1;
        }
      });
      const sortedCountries = Object.entries(countryCounts).sort((a, b) => b[1] - a[1]).map(([country, total]) => ({
        country,
        total
      }));

      const result = [];
      let i = 0;

      while (i < sortedCountries.length) {
        const total = sortedCountries[i].total;

        if (result.length < 4) {
          result.push(sortedCountries[i]);

        } else if (total === sortedCountries[i++].total) {
          const countries = sortedCountries.filter((countries) => countries.total === total).map(item => item.country).join(', ')

          result.push({
            country: countries,
            total: total
          });
          break;
        } else {
          result.push(sortedCountries[i]);
          break;
        }
        i++
      }

      return {
        "timestamp": new Date(),
        "execution_time_ms": null,
        "countries": result
      }
    } catch (error) {
      return { "error": error.message };
    }
  },

  teamInsights: async () => {
    const times = {};

    for (const user of conteudo) {
      const teamName = user.team.name;

      if (!(teamName in times)) {
        times[teamName] = {
          team: teamName,
          total_members: 0,
          leaders: 0,
          completed_projects: 0,
          active_percentage: 0
        };
      }

      times[teamName].total_members++;
      if (user.team.leader) {
        times[teamName].leaders++;
      }

      const completedCount = user.team.projects.filter(p => p.completed).length;
      times[teamName].completed_projects += completedCount;

      if (user.active) {
        times[teamName].active_count = (times[teamName].active_count || 0) + 1;
      }
    }

    for (const team of Object.values(times)) {
      const ativos = team.active_count || 0;
      team.active_percentage = parseFloat(((ativos / team.total_members) * 100).toFixed(1));
      delete team.active_count;
    }

    const result = Object.values(times)

    return {
      "timestamp": new Date(),
      "execution_time_ms": null,
      "teams": result
    }
  },

  activeUsersPerDay: async (param) => {
    try {
      const dates = {};

      for (const user of conteudo) {
        for (const logs of user.logs) {
          if (!(logs.date in dates)) {
            dates[logs.date] = {
              "date": logs.date,
              "total": 0
            }
          }
          if (logs.action === "login") dates[logs.date].total++
        }
      }
      let result = Object.values(dates)

      if (param && typeof param === "number") {
        result = result.filter((date) => date.total >= param);
      }

      return {
        "timestamp": new Date(),
        "execution_time_ms": null,
        "logins": result
      }

    } catch (error) {
      return { "error": error.message };
    }
  }
}

module.exports = apiModel
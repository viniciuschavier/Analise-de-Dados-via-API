const express = require('express');
const multer = require('multer');
const apiController = require('./controllers/api-controller');

const app = express();

app.use(express.json());

const PORT = 3000;

const storage = multer.memoryStorage();
const upload = multer({ storage: storage })

app.post("/upload", upload.single('arquivo'), apiController.upload);
app.get("/superusers", apiController.superUsers);
app.get("/top-countries", apiController.topCountries);
app.get("/team-insights", apiController.teamInsights);
app.get("/active-users-per-day", apiController.activeUsersPerDay);
app.get("/active-users-per-day/:min", apiController.activeUsersPerDay);

app.listen(PORT, () => {
  console.log("Servidor rodando!");
});
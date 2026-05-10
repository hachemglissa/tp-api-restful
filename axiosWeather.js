const axios = require("axios");

const apiKey = "VOTRE_API_KEY";

const url = `https://api.openweathermap.org/data/2.5/weather?q=Sousse&appid=${apiKey}&units=metric&lang=fr`;

axios.get(url)
  .then(response => {

    const data = response.data;

    console.log("Ville :", data.name);
    console.log("Description :", data.weather[0].description);
    console.log("Température :", data.main.temp + " °C");
    console.log("Humidité :", data.main.humidity + "%");

  })
  .catch(error => {
    console.log("Erreur :", error);
  });
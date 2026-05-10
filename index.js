fetch("https://api.openweathermap.org/data/2.5/weather?q=Sousse&appid=VOTRE_API_KEY&units=metric&lang=fr")
  .then(response => response.json())
  .then(data => {

    console.log("Ville :", data.name);
    console.log("Description :", data.weather[0].description);
    console.log("Température :", data.main.temp + " °C");
    console.log("Humidité :", data.main.humidity + "%");

  })
  .catch(error => {
    console.log("Erreur :", error);
  });
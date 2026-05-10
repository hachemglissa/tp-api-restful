const axios = require("axios");

const url = "https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY";

axios.get(url)
  .then(response => {

    console.log("Titre :", response.data.title);
    console.log("Description :", response.data.explanation);

  })
  .catch(error => {
    console.log(error);
  });
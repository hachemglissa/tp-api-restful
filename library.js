const axios = require("axios");

axios.get("https://openlibrary.org/search.json?q=harry+potter")
  .then(response => {

    const books = response.data.docs;

    console.log("Titre :", books[0].title);
    console.log("Auteur :", books[0].author_name[0]);

  })
  .catch(error => {
    console.log(error);
  });
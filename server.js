//server setup
const express = require("express"); // imports express
const app = express(); //creates express application
app.use(express.json()); //enables json requests

const pokemonHandler = require('./pokemonHandler');//connects to pokemonHandler file
app.use("/api/", pokemonHandler);
console.log("API mounted");

app.use(express.static("public"));//directs to public folder to require files
app.get("/", (req, res) => { //sends webpage from html file to browser
    res.sendFile(__dirname + "/views/index.html");
});

app.listen(3000, () => { // starts the server
    console.log("Server running on port 3000");
});




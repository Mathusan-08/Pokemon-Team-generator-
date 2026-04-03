const express = require('express');
const router = express.Router();

const data = require('./data/pokemon.json');
const pokemonList = data.pokemon;

//Handles the pokemon team
let team = [];//stores the pokemon team

router.get("/team", (req,res) =>{ //get request to return the pokemon team
    res.json({ 
        "team":team, 
        "count": team.length 
    }); 
});

router.get("/pokemon/search", (req, res) => { //get request to return pokemon results based off the search input
    const query = req.query.q?.toLowerCase();

    if (!query) return res.json([]);

    const matches = pokemonList.filter(p =>
        p.name.toLowerCase().startsWith(query)
    );

    res.json(matches.slice(0, 5));
});

router.get("/pokemon/random", (req,res) =>{ //get request to return a random pokemon 
    const randomPokemon = pokemonList[Math.floor(Math.random() * pokemonList.length)];
    res.json(randomPokemon);
});

router.get("/pokemon/:name", (req, res) => { //get request to return pokemon entered from the search bar
    const name = req.params.name.toLowerCase();
    const pokemon = pokemonList.find(p =>
        p.name.toLowerCase() === name
    );
    if (!pokemon) {
        return res.status(404).json({ error: "Pokemon not found" });
    }

    res.json(pokemon);
});

router.post("/team/:name", (req, res) => { //post request adds pokemon to the team
    const name = req.params.name.toLowerCase();

    const pokemon = pokemonList.find(p =>
        p.name.toLowerCase() === name
    );

    if (!pokemon) {
        return res.status(404).json({ error: "Pokemon not found" });
    }

    if (team.length >= 6) {
        return res.status(400).json({ 
            error: "Team full",
            teamSize: team.length,
            maxSize: 6
         });
    }

    team.push(pokemon);
    res.json({ 
        "team":team, 
        "count": team.length 
    }); 
});

router.delete("/team/:index", (req,res) =>{//delete request to remove a pokemon from the team
    const index = Number(req.params.index);
    if(!Number.isFinite(index) || index < 0 || index >= team.length){ 
        return res.status(400).json({ error: "Index invalid" }); }
    
    const removed = team.splice(index, 1);
    res.json({ 
        "team":team, 
        "count": team.length 
    }); 
});


router.get("/team/:index", (req, res) => {//returns pokemon at the index
    const index = Number(req.params.index);

    if (!Number.isFinite(index) || index < 0 || index >= team.length) {
        return res.status(400).json({ error: "Index invalid" });
    }

    res.json(team[index]);
});
module.exports = router;
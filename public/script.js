// indentation is a little all over the place here,
// would be good to use a tool like prettier to help with auto-formatting your files

function addPokemon(){// sends post request to add pokemon to the team
    const name = document.getElementById("searchBar").value.trim().toLowerCase();
    if(!name){
      console.log("No name entered");
      return;
    }

    fetch(`/api/team/${name}`,{
      method:'POST',
    })
    .then(res =>res.json())
    .then(data => {
      renderTeam(data);
       
  });
  }

  function renderTeam(data) { //updates UI when pokemon team changes
  //clears pokemon team data
  // removing and recreating these DOM elements is fine at this level of scale
  // but for larger UI changes it's often better to update the existing elements
  // rather than removing and recreating them
  for (let i = 1; i <= 6; i++) {
   var divContainer = document.getElementById("pokemon"+(i));
    divContainer.innerHTML = '';
  }
  const teamList = document.getElementById("team");
  teamList.innerHTML = "";

  //Adds each pokemon to the list
  data.team.forEach((p, index) => {
    const li = document.createElement("li");
    li.textContent = p.name + " - Type: " + p.type.join(", ");;

    const btn = document.createElement("button");
    btn.textContent = "Delete";

    btn.onclick = () => { // creates delete button which sends delete request 
      fetch(`/api/team/${index}`, {
        method: "DELETE"
      })
      .then(res => res.json())
      .then(data => {
        // similar idea here - rather than recreating this whole
        // part of the DOM tree, you could just delete the single
        // pokemon that you removed from the backend
        renderTeam(data); 
      });
    };

    li.appendChild(btn);
    teamList.appendChild(li);

    var divContainer = document.getElementById("pokemon"+(index+1));
    divContainer.innerHTML = '<img src="' + p.img + '" alt="' + p.name +'"">';
    
  });
}

//creates logic for search bar
const searchBar = document.getElementById("searchBar");
const suggestions = document.getElementById("suggestions");

searchBar.addEventListener("input", () => {
  const query = searchBar.value.toLowerCase();

  if (!query) {
    suggestions.innerHTML = "";
    return;
  }

  fetch(`/api/pokemon/search?q=${query}`) //sends get request to get pokemon typed in search bar
    .then(res => res.json())
    .then(matches => {
      suggestions.innerHTML = "";

      matches.forEach(p => {
        const div = document.createElement("div");
        div.textContent = p.name;

        div.onclick = () => {
          searchBar.value = p.name;
          suggestions.innerHTML = "";
        };

        suggestions.appendChild(div);
      });
    });
});

document.getElementById("randomPokemon").onclick = function() { //sends get request for a random pokemon
  fetch("/api/pokemon/random")
    .then(res => res.json())
    .then(pokemon => {

      document.getElementById("pokemonResult").innerHTML =
        `<h3>${pokemon.name}</h3>
         <img src="${pokemon.img}" width="150">`;

      document.getElementById("searchBar").value = pokemon.name;
    })
    .catch(err => console.log(err));
};

window.onload = function() { //get request to get pokemon team to load entire UI
  fetch("/api/team")
    .then(res => res.json())
    .then(data => renderTeam(data));
};
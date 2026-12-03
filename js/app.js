
const pokemonList = document.getElementById("pokemonList");
const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");

let allPokemon = [];

// Mengambil data Pokémon dari PokéAPI
async function loadPokemon() {
    pokemonList.innerHTML = "<p>Memuat data Pokémon...</p>";

    try {
        const response = await fetch(
            "https://pokeapi.co/api/v2/pokemon?limit=20"
        );

        if (!response.ok) {
            throw new Error("Gagal mengambil data Pokémon");
        }

        const data = await response.json();

        const details = await Promise.all(
            data.results.map(async (pokemon) => {
                const result = await fetch(pokemon.url);
                return await result.json();
            })
        );

        allPokemon = details;
        displayPokemon(allPokemon);

    } catch (error) {
        pokemonList.innerHTML =
            "<p>Gagal memuat data. Periksa koneksi internet.</p>";

        console.error(error);
    }
}

// Menampilkan daftar Pokémon
function displayPokemon(pokemon) {
    pokemonList.innerHTML = "";

    if (pokemon.length === 0) {
        pokemonList.innerHTML = "<p>Pokémon tidak ditemukan.</p>";
        return;
    }

    pokemon.forEach((item) => {
        const card = document.createElement("div");
        card.className = "pokemon-card";

        const image = document.createElement("img");
        image.src = item.sprites.front_default;
        image.alt = item.name;

        const name = document.createElement("h3");
        name.textContent = item.name;

        const number = document.createElement("p");
        number.textContent = "#" + String(item.id).padStart(3, "0");

        card.appendChild(image);
        card.appendChild(name);
        card.appendChild(number);

        pokemonList.appendChild(card);
    });
}

// Fitur pencarian Pokémon
function searchPokemon() {
    const keyword = searchInput.value.toLowerCase().trim();

    const filteredPokemon = allPokemon.filter((pokemon) =>
        pokemon.name.includes(keyword)
    );

    displayPokemon(filteredPokemon);
}

searchButton.addEventListener("click", searchPokemon);

searchInput.addEventListener("keyup", (event) => {
    if (event.key === "Enter") {
        searchPokemon();
    }
});

// Menjalankan aplikasi
loadPokemon();
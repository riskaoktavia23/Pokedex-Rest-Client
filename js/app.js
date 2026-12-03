
const pokemonList = document.getElementById("pokemonList");
const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");

const listSection = document.getElementById("listSection");
const pokemonDetail = document.getElementById("pokemonDetail");
const detailContent = document.getElementById("detailContent");
const backButton = document.getElementById("backButton");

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

                if (!result.ok) {
                    throw new Error("Gagal mengambil detail Pokémon");
                }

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
        pokemonList.innerHTML = `
            <div class="empty-result">
                <p>Pokémon tidak ditemukan.</p>
                <button id="resetSearchButton">
                    Kembali ke Daftar Pokémon
                </button>
            </div>
        `;

        document.getElementById("resetSearchButton")
            .addEventListener("click", () => {
                searchInput.value = "";
                displayPokemon(allPokemon);
            });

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

        // Membuka detail ketika kartu diklik
        card.addEventListener("click", () => {
            showPokemonDetail(item);
        });

        pokemonList.appendChild(card);
    });
}

// Menampilkan detail Pokémon
function showPokemonDetail(pokemon) {
    listSection.hidden = true;
    pokemonDetail.hidden = false;

    const types = pokemon.types
        .map((item) => item.type.name)
        .join(", ");

    const abilities = pokemon.abilities
        .map((item) => item.ability.name)
        .join(", ");

    detailContent.innerHTML = `
        <div class="pokemon-detail-card">
            <img
                src="${pokemon.sprites.other['official-artwork'].front_default || pokemon.sprites.front_default}"
                alt="${pokemon.name}"
            >

            <h2>${pokemon.name}</h2>

            <p><strong>Nomor:</strong> #${String(pokemon.id).padStart(3, "0")}</p>

            <p><strong>Tipe Pokémon:</strong></p>
            <div class="pokemon-types">
                ${types.split(", ").map(type =>
                    `<span class="pokemon-type">${type}</span>`
                ).join("")}
            </div>

            <p><strong>Tinggi:</strong> ${pokemon.height / 10} meter</p>

            <p><strong>Berat:</strong> ${pokemon.weight / 10} kg</p>

            <p><strong>Abilities:</strong></p>
            <div class="pokemon-abilities">
                ${abilities.split(", ").map(ability =>
                    `<span class="pokemon-ability">${ability}</span>`
                ).join("")}
            </div>
        </div>
    `;
}

// Kembali ke daftar Pokémon
backButton.addEventListener("click", () => {
    pokemonDetail.hidden = true;
    listSection.hidden = false;
});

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
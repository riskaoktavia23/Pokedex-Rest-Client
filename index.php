
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Pokedex - Informasi Pokémon</title>
    <link rel="stylesheet" href="css/style.css">
</head>
<body>

    <header class="header">
        <h1>Pokédex</h1>
        <p>Temukan dan kenali Pokémon favoritmu!</p>
    </header>

    <main class="container">

        <!-- Bagian daftar Pokémon -->
        <section id="listSection">
            <section class="search-section">
                <input
                    type="text"
                    id="searchInput"
                    placeholder="Cari nama Pokémon..."
                >
                <button id="searchButton">Cari</button>
            </section>

            <section>
                <h2>Daftar Pokémon</h2>
                <div id="pokemonList" class="pokemon-list">
                    <p>Memuat data Pokémon...</p>
                </div>
            </section>
        </section>

        <!-- Bagian detail Pokémon -->
        <section id="pokemonDetail" hidden>
            <button id="backButton">← Kembali ke Daftar</button>

            <div id="detailContent">
                <!-- Informasi detail akan ditampilkan melalui JavaScript -->
            </div>
        </section>

    </main>

    <script src="js/app.js"></script>
</body>
</html>
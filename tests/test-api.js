
const assert = require("assert");

const API_URL = "https://pokeapi.co/api/v2/pokemon?limit=20";

async function runTests() {
    let passed = 0;
    let failed = 0;

    async function testCase(name, callback) {
        try {
            await callback();
            console.log(`PASS: ${name}`);
            passed++;
        } catch (error) {
            console.log(`FAIL: ${name}`);
            console.log(`Alasan: ${error.message}`);
            failed++;
        }
    }

    let response;
    let data;

    // TC-006: Memeriksa koneksi API
    await testCase("API PokéAPI dapat diakses", async () => {
        response = await fetch(API_URL);
        assert.ok(response, "Tidak mendapatkan respons dari API");
    });

    // TC-007: Memeriksa kode respons HTTP
    await testCase("API memberikan status HTTP 200", async () => {
        assert.strictEqual(response.status, 200);
    });

    // TC-008: Memeriksa format JSON
    await testCase("Respons API memiliki format JSON valid", async () => {
        data = await response.json();
        assert.ok(data && typeof data === "object");
    });

    // TC-009: Memeriksa struktur data Pokémon
    await testCase("Data Pokémon memiliki daftar results", async () => {
        assert.ok(Array.isArray(data.results));
        assert.ok(data.results.length > 0);
    });

    // TC-010: Memeriksa atribut nama dan URL Pokémon
    await testCase("Data Pokémon memiliki nama dan URL", async () => {
        assert.ok(data.results.every(pokemon =>
            typeof pokemon.name === "string" &&
            typeof pokemon.url === "string"
        ));
    });

    console.log("\n===== RINGKASAN PENGUJIAN API =====");
    console.log(`Total test case : ${passed + failed}`);
    console.log(`PASS            : ${passed}`);
    console.log(`FAIL            : ${failed}`);

    if (failed > 0) {
        process.exitCode = 1;
    }
}

runTests().catch(error => {
    console.error("Pengujian tidak dapat dijalankan:", error.message);
    process.exitCode = 1;
});

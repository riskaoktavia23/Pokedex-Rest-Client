
const assert = require("assert");
const fs = require("fs");
const vm = require("vm");
const path = require("path");

// Membuat elemen DOM sederhana untuk pengujian

function createElement() {
    let htmlContent = "";

    return {
        value: "",
        hidden: false,
        textContent: "",
        children: [],
        events: {},

        get innerHTML() {
            return htmlContent;
        },

        set innerHTML(value) {
            htmlContent = value;

            if (value === "") {
                this.children = [];
            }
        },

        addEventListener(event, callback) {
            this.events[event] = callback;
        },

        appendChild(element) {
            this.children.push(element);
        }
    };
}

const elements = {};

const documentMock = {
    getElementById(id) {
        if (!elements[id]) {
            elements[id] = createElement();
        }
        return elements[id];
    },
    createElement() {
        return createElement();
    }
};

// Membaca kode aplikasi asli
const appPath = path.join(__dirname, "..", "js", "app.js");
let appCode = fs.readFileSync(appPath, "utf8");

// Menghindari pemanggilan API otomatis saat pengujian
const loadCall = appCode.match(/^\s*loadPokemon\(\);\s*$/m);

if (!loadCall) {
    throw new Error("Pemanggilan loadPokemon() tidak ditemukan");
}

appCode = appCode.replace(loadCall[0], "");

// Menyiapkan lingkungan untuk menjalankan kode aplikasi
const context = {
    document: documentMock,
    console,
    fetch: async () => {
        throw new Error("API tidak digunakan dalam pengujian ini");
    }
};

// Mengakses fungsi pencarian asli dari app.js
appCode += `
globalThis.testSearchPokemon = searchPokemon;
globalThis.testSetPokemon = (data) => {
    allPokemon = data;
};
`;

vm.runInNewContext(appCode, context);

// Data Pokémon sesuai daftar aplikasi
context.testSetPokemon([
    { id: 1, name: "bulbasaur", sprites: { front_default: "test-image.png" } },
    { id: 2, name: "ivysaur", sprites: { front_default: "test-image.png" } },
    { id: 3, name: "venusaur", sprites: { front_default: "test-image.png" } },
    { id: 4, name: "charmander", sprites: { front_default: "test-image.png" } },
    { id: 5, name: "charmeleon", sprites: { front_default: "test-image.png" } },
    { id: 6, name: "charizard", sprites: { front_default: "test-image.png" } },
    { id: 7, name: "squirtle", sprites: { front_default: "test-image.png" } },
    { id: 8, name: "wartortle", sprites: { front_default: "test-image.png" } },
    { id: 9, name: "blastoise", sprites: { front_default: "test-image.png" } },
    { id: 10, name: "caterpie", sprites: { front_default: "test-image.png" } },
    { id: 11, name: "metapod", sprites: { front_default: "test-image.png" } },
    { id: 12, name: "butterfree", sprites: { front_default: "test-image.png" } },
    { id: 13, name: "weedle", sprites: { front_default: "test-image.png" } },
    { id: 14, name: "kakuna", sprites: { front_default: "test-image.png" } },
    { id: 15, name: "beedrill", sprites: { front_default: "test-image.png" } },
    { id: 16, name: "pidgey", sprites: { front_default: "test-image.png" } },
    { id: 17, name: "pidgeotto", sprites: { front_default: "test-image.png" } },
    { id: 18, name: "pidgeot", sprites: { front_default: "test-image.png" } },
    { id: 19, name: "rattata", sprites: { front_default: "test-image.png" } },
    { id: 20, name: "raticate", sprites: { front_default: "test-image.png" } }
]);

const searchInput = elements.searchInput;

let passed = 0;
let failed = 0;

function testCase(name, callback) {
    try {
        callback();
        console.log(`PASS: ${name}`);
        passed++;
    } catch (error) {
        console.log(`FAIL: ${name}`);
        console.log(`Alasan: ${error.message}`);
        failed++;
    }
}

// TC-011: Pencarian Pokémon berdasarkan nama
testCase("Pencarian Pokémon berdasarkan nama", () => {
    searchInput.value = "bulbasaur";
    context.testSearchPokemon();

    assert.strictEqual(elements.pokemonList.children.length, 1);
    assert.strictEqual(
        elements.pokemonList.children[0].children[1].textContent,
        "bulbasaur"
    );
});

// TC-012: Pencarian menggunakan huruf kapital
testCase("Pencarian Pokémon dengan huruf kapital", () => {
    searchInput.value = "BULBASAUR";
    context.testSearchPokemon();

    assert.strictEqual(elements.pokemonList.children.length, 1);
    assert.strictEqual(
        elements.pokemonList.children[0].children[1].textContent,
        "bulbasaur"
    );
});

// TC-013: Pencarian dengan spasi di awal dan akhir
testCase("Pencarian Pokémon dengan spasi", () => {
    searchInput.value = "  bulbasaur  ";
    context.testSearchPokemon();

    assert.strictEqual(elements.pokemonList.children.length, 1);
    assert.strictEqual(
        elements.pokemonList.children[0].children[1].textContent,
        "bulbasaur"
    );
});

// TC-014: Pencarian Pokémon yang tidak tersedia
testCase("Pencarian Pokémon yang tidak ditemukan", () => {
    searchInput.value = "dragonxyz";
    context.testSearchPokemon();

    assert.ok(
        elements.pokemonList.innerHTML.includes("Pokémon tidak ditemukan")
    );
});

// TC-015: Pencarian dengan kata kunci kosong
testCase("Pencarian dengan kata kunci kosong", () => {
    searchInput.value = "";
    context.testSearchPokemon();

    assert.strictEqual(elements.pokemonList.children.length, 20);
});

// TC-016: Pencarian berdasarkan sebagian nama
testCase("Pencarian berdasarkan sebagian nama Pokémon", () => {
    searchInput.value = "char";
    context.testSearchPokemon();

    assert.strictEqual(elements.pokemonList.children.length, 3);
});

console.log("\n===== RINGKASAN PENGUJIAN FITUR PENCARIAN =====");
console.log(`Total test case : ${passed + failed}`);
console.log(`PASS            : ${passed}`);
console.log(`FAIL            : ${failed}`);

if (failed > 0) {
    process.exitCode = 1;
}

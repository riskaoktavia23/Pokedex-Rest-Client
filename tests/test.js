
const fs = require("fs");
const path = require("path");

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

// TC-001: Memeriksa keberadaan file aplikasi
testCase("File utama aplikasi tersedia", () => {
    const file = path.join(__dirname, "..", "index.php");
    if (!fs.existsSync(file)) {
        throw new Error("index.php tidak ditemukan");
    }
});

// TC-002: Memeriksa keberadaan file JavaScript
testCase("File JavaScript aplikasi tersedia", () => {
    const file = path.join(__dirname, "..", "js", "app.js");
    if (!fs.existsSync(file)) {
        throw new Error("app.js tidak ditemukan");
    }
});

// TC-003: Memeriksa keberadaan file CSS
testCase("File CSS aplikasi tersedia", () => {
    const file = path.join(__dirname, "..", "css", "style.css");
    if (!fs.existsSync(file)) {
        throw new Error("style.css tidak ditemukan");
    }
});

// TC-004: Memeriksa sintaks PHP
testCase("Sintaks PHP valid", () => {
    const { execFileSync } = require("child_process");
    execFileSync("php", ["-l", path.join(__dirname, "..", "index.php")]);
});

// TC-005: Memeriksa sintaks JavaScript
testCase("Sintaks JavaScript valid", () => {
    const { execFileSync } = require("child_process");
    execFileSync("node", [
        "--check",
        path.join(__dirname, "..", "js", "app.js")
    ]);
});

console.log("\n===== RINGKASAN PENGUJIAN =====");
console.log(`Total test case : ${passed + failed}`);
console.log(`PASS            : ${passed}`);
console.log(`FAIL            : ${failed}`);

if (failed > 0) {
    process.exitCode = 1;
}
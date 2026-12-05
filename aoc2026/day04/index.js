import fs from "node:fs";

const file = "input.txt";
const input = fs.readFileSync(file, 'utf-8').trim();
const lines = input.split("\n");

//analyzeInput(lines);


const start = performance.now();
console.log("Part 1:", part1(lines));
console.log("Part 2:", part2(lines));
const end = performance.now();
console.log(`Total execution time: ${(end - start).toFixed(2)} ms`);


function part1(lines) {
    let total = 0;
    for (const line of lines) {
        const fixedBarcode = fixBarcode(line);
        total += fixedBarcode.length;
    }
    return total;
}

function part2() {
    const line = lines.join("");
    const fixedBarCode = fixBarcodeV2(line);

    return fixedBarCode;
}

function fixBarcode(barcode) {
    const colors = uniqueColors(barcode);
    const minLen = colors.length;
    const maxLen = barcode.length;

    if (colors.length === 0) return "r";

    for (let len = minLen; len <= maxLen; len++) {
        const codes = allWords(colors, len);
        for (const code of codes) {
            if (isBarcodeMatch(barcode, code)) {
                return code;
            }
        }
    }

    return "";
}

function trySection(barcode, l) {
    const section = [...barcode.slice(0, l)];

    for (let i = 0; i < barcode.length; i++) {
        const c = barcode[i];
        if (c === "?") continue;

        const j = i % l;
        if (section[j] === "?") section[j] = c;
        if (c !== section[j]) return null;
    }

    return section.join("");
}

function fixBarcodeV2(barcode) {
    for (let l = 1; l <= barcode.length; l++) {
        const section = trySection(barcode, l);
        if (section) return section.length;
    }
    return null;
}

function isBarcodeMatch(barcode, reprintedBarcode) {
    for (let i = 0; i < barcode.length; i++) {
        if (barcode[i] !== "?" &&
            barcode[i] !== reprintedBarcode[i % reprintedBarcode.length]) {
            return false;
        }
    }
    return true;
}

function uniqueColors(pat) {
    const colors = new Set();
    for (const c of pat) {
        if (c !== '?') colors.add(c);
    }

    return [...colors].join("");
}


function* allWordsIter(alphabet, length) {
    function *helper(remaining, prefix) {
        if (remaining === 0) { yield prefix; return; }
        for (const c of alphabet) {
            yield* helper(remaining - 1, `${prefix}${c}`);
        }
    }
    yield* helper(length, "");
}

// AKA cartesian power
function allWords(alphabet, length) {
    return [...allWordsIter(alphabet, length)];
}

function analyzeInput(lines) {
    console.log(`Total number of lines: ${lines.length}`);
    const max = lines.reduce((prev, line, index) => 
        (line.length > prev[0]) ? [line.length, index] : prev
        , [0, -1]);
    console.log(`Max line length is ${max[0]} at index ${max[1]}`);
}
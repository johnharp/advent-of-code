import fs from "fs";
import test from "node:test";
import assert from "node:assert";

const input = fs.readFileSync("input.txt")
    .toString()
    .split(",")
    .map(i => i.trim())
    .map(i => i.split("-"))
    .map(i => i.map(Number));

let invalids = [];
let invalidsPart2 = [];

for (const [start, end] of input) {
    checkRange(start, end);
}

const part1 = invalids.reduce((a, b) => a + b, 0);
const part2 = invalidsPart2.reduce((a, b) => a + b, 0);
console.log(`Part 1: ${part1}`);
console.log(`Part 2: ${part2}`);

function checkRange(start, end) {
    for (let n = start; n <= end; n++) {
        const s = n.toString();
        const l = s.length;

        if (checkRepeats(s, l/2)) {
            invalids.push(n);
        }

        // for part 2, check all chunk sizes from 1 up to half the string length
        for (let chunkSize = 1; chunkSize <= Math.floor(l/2); chunkSize++) {
            if (checkRepeats(s, chunkSize)) {
                invalidsPart2.push(n);
                break;
            }
        }
    }
}


function checkRepeats(s, l) {

    // For there to be any invalid repeats, the chunk lengh has to 
    // evenly divide the string length
    //
    // Also must have at least 2 chunks to compare
    if (s.length % l === 0 && s.length / l >= 2) {
        // create an array of strings where s is split into 
        // chunks of size "l"
        const chunks = [];
        for (let i = 0; i < s.length; i += l) {
            chunks.push(s.slice(i, i + l));
        }
        
        // check if all the chunks are equal
        if (chunks.every(chunk => chunk === chunks[0])) {
            return true;
        }
    }

    return false;
}

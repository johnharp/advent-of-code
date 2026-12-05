import fs from "node:fs";

const file = "input.txt";
const input = fs.readFileSync(file, 'utf-8').trim();
const lines = input.split("\n");

analyzeInput(lines);


const start = performance.now();
console.log("Part 1:", part1(lines));
console.log("Part 2:", part2(lines));
const end = performance.now();
console.log(`Total execution time: ${(end - start).toFixed(2)} ms`);


function part1(lines) {

    return "...";
}

function part2() {


    return "...";
}



function analyzeInput(lines) {
    console.log(`Total number of lines: ${lines.length}`);
    const max = lines.reduce((prev, line, index) => 
        (line.length > prev[0]) ? [line.length, index] : prev
        , [0, 0]);
    console.log(`Max line length is ${max[0]} at index ${max[1]}`);
}
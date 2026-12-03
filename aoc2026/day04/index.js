import fs from "node:fs";

const file = "input.txt";
const input = fs.readFileSync(file, 'utf-8').trim();
const lines = input.split("\n");

const start = performance.now();
console.log("Part 1:", part1(lines));
console.log("Part 2:", part2(lines));
const end = performance.now();
console.log(`Total execution time: ${(end - start).toFixed(3)} ms`);

function part1(lines) {
    return 0;
}

function part2() {
    return 0;
}

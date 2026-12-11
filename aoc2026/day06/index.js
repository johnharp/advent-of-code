import fs from "node:fs";

const bulbNeighbors = new Map();

const file = "input.txt";
const input = fs.readFileSync(file, 'utf-8').trim();
const lines = input.split("\n");

for (const line of lines) {
    parseLine(line);
}

thereCanBeOnlyOne();

const start = performance.now();
console.log("Part 1:", part1());
console.log("Part 2:", part2());
const end = performance.now();
console.log(`Total execution time: ${(end - start).toFixed(2)} ms`);


function part1() {
    if (bulbNeighbors.size !== 1) {
        throw new Error("Failed finding center bulb");
    }

    const lastBulbId =  bulbNeighbors.keys().next().value;;
    return lastBulbId;
}

function part2(input) {
    return -1;
}

function parseLine(line) {
    const [light, neighborsStr] = line.split("-");
    const neighbors = neighborsStr.split(",");
    
    const lightId = parseInt(light);
    const neighborIds = neighbors.map(n => parseInt(n));

    for (const neighborId of neighborIds) {
        addNeighbor(lightId, neighborId);
        addNeighbor(neighborId, lightId);
    }
}

function addNeighbor(id1, id2) {
    if (!bulbNeighbors.has(id1)) bulbNeighbors.set(id1, new Set());
    const set = bulbNeighbors.get(id1);
    set.add(id2);
}

function removeBulb(id1) {
    // for each neighboring bulb, remove id1
    for (const neighborId of bulbNeighbors.get(id1)) {
        const neighbor = bulbNeighbors.get(neighborId);
        neighbor.delete(id1);
    }

    // After all the neighbors have id1 remove, now can remove
    // id1 from the map
    bulbNeighbors.delete(id1);
}

function findBorderBulbs() {
    const borderIds = [];
    for (const id of bulbNeighbors.keys()) {
        const neighbors = bulbNeighbors.get(id);
        if (neighbors.size < 4) borderIds.push(id);
    }

    return borderIds;
}

function thereCanBeOnlyOne() {
    while(bulbNeighbors.size > 1) {
        const borderIds = findBorderBulbs();
        for (const id of borderIds) {
            removeBulb(id);
        }
    }
}
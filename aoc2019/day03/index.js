import fs from "node:fs";

const file = "input.txt";
const input = fs.readFileSync(file, 'utf-8').trim();
const lines = input.split("\n");

// Key "<x>|<y>"
// Value [<wire1-count>, <wire2-count>]
// 
// ex. 
// 0|0 => [1, 0]
// 0|1 => [1, 1] - wire crossing
const world = new Map();
const delay = new Map();

path(lines[0], 0);
path(lines[1], 1);

const crossings = allCrossings();
const distances = allDistances(crossings);
const delays = allDelays();

// console.log(crossings);
// console.log(distances);
console.log(delays);

//console.log(JSON.stringify([...world]));
analyzeInput(lines);


const start = performance.now();
console.log("Part 1:", part1(lines));
console.log("Part 2:", part2(lines));
const end = performance.now();
console.log(`Total execution time: ${(end - start).toFixed(2)} ms`);


function part1(lines) {

    return minDistance(distances);
}

function part2() {
    return minDelay(delays);
}



function analyzeInput(lines) {
    console.log(`Total number of lines: ${lines.length}`);
    const max = lines.reduce((prev, line, index) => 
        (line.length > prev[0]) ? [line.length, index] : prev
        , [0, 0]);
    console.log(`Max line length is ${max[0]} at index ${max[1]}`);
}

function path(line, linenum) {
    let x = 0;
    let y = 0;
    let steps = 0;

    // At 0, 0 don't count crossings
    // incWorld(x, y, linenum);
    for (const step of line.split(",")) {
        const dir = step[0];
        const num = step.slice(1);

        const delta = calcDir(dir);
        for (let i = 0; i < num; i++) {
            if (dir === "U") y++;
            else if (dir === "D") y--;
            else if (dir === "R") x++;
            else if (dir === "L") x--;
            else throw new Error(`Unknown direction ${dir}`);

            steps++;
            incWorld(x, y, linenum, steps);
        }
    }
}

function incWorld(x, y, linenum, steps) {
    const k = key(x, y);
    let t = [0, 0];
    let d = [-1, -1];

    if (world.has(k)) {
        t = world.get(k);
    }

    if (delay.has(k)) {
        d = delay.get(k);
    }

    t[linenum]++;
    if (d[linenum] == -1) d[linenum] = steps;

    world.set(k, t);
    delay.set(k, d);
}

function allCrossings() {
    const crossings = [];
    for (const [key, value] of world.entries()) {
        const [x, y] = key.split("|");
        const line1count = value[0];
        const line2count = value[1];

        if (line1count > 0 && line2count > 0) crossings.push([x, y]);
    }

    return crossings;
}

function allDelays() {
    const delays = [];
    for (const [key, value] of delay.entries()) {
        const [x, y] = key.split("|");
        const line1delay = value[0];
        const line2delay = value[1];

        if (line1delay !== -1 && line2delay !== -1) delays.push([line1delay, line2delay]);
    }

    return delays;
}

function allDistances(crossings) {
    const d = [];

    for (const crossing of crossings) {
        const dist = Math.abs(crossing[0]) + Math.abs(crossing[1]);
        d.push(dist);
    }
    return d;
}

function minDistance(distances) {
    let min = distances[0];
    for (const d of distances) {
        if (d < min) min = d;
    }

    return min;
}

function minDelay(delays) {
    let min = delays[0][0] + delays[0][1];
    for (const d of delays) {
        const delay = d[0] + d[1];
        if (delay < min) min = delay;
    }
    return min;
}

function key(x, y) {
    return `${x}|${y}`;
}

function calcDir(d) {
    switch (d) {
        case 'U':
            return [0, 1];
        case 'D':
            return [0, -1];
        case 'R':
            return [1, 0];
        case 'L':
            return [-1, 0];
        default:
            throw new Error(`Unknown direction: ${d}`);
    }
}
import fs from "node:fs";

// const input = fs.readFileSync('input-sample.txt', 'utf-8').trim();
const input = fs.readFileSync("input.txt", "utf-8").trim();

const lines = input.split("\n");
const data = lines[0];

// color to index
const royg = {
    r: 0,
    o: 1,
    y: 2,
    g: 3,
    b: 4,
    v: 5,
};

// index to color
const roygRev = {
    0: 'r',
    1: 'o',
    2: 'y',
    3: 'g',
    4: 'b',
    5: 'v',
};

function takeInventory(data) {
    const inv = {
        r: 0,
        o: 0,
        y: 0,
        g: 0,
        b: 0,
        v: 0,
        count: 0,
    };

    for (const c of data) {
        inv[c]++;
        inv.count++;
    }
    return inv;
}

function steps(start, end) {

    const startIndex = royg[start];
    const endIndex = royg[end];

    const steps = (endIndex - startIndex);
    return steps <= 0 ? steps + 6 : steps;
}

function worst(color, inventory) {
    const startIndex = royg[color];
    for (let i = 0; i < 6; i++) {
        let index = (startIndex - i);
        if (index < 0) index += 6;
        const color = roygRev[index];
        if (inventory[color] > 0) {
            return color;
        }
    }
    return '';
}


function part1(data) {
    let pos = 'r';
    let totalSteps = 0;

    for (const c of data) {
        totalSteps += steps(pos, c);
        pos = c;
    }

    return totalSteps;
}

function part2(data) {
    const inventory = takeInventory(data);
    let pos = 'r';
    let totalSteps = 0;

    while (inventory.count > 0) {
        const nextColor = worst(pos, inventory);
        totalSteps += steps(pos, nextColor);
        pos = nextColor;
        inventory[nextColor]--;
        inventory.count--;
    }

    return totalSteps;
}

const inventory = takeInventory(data);
console.log(worst('r', inventory));
console.log("Part 1:", part1(data));
console.log("Part 2:", part2(data));

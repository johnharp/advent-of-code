import fs from "node:fs";

// const input = fs.readFileSync('input-sample.txt', 'utf-8').trim();
const input = fs.readFileSync("input.txt", "utf-8").trim();

const lines = input.split("\n");

function part1(data) {
    const sortedKeys = countAndSort(data);

    const answer =
        sortedKeys[0] *
        sortedKeys[1] *
        sortedKeys[2];

    return answer;
}

function part2(data) {
    const sortedKeys = countAndSort(data);

    // we can't use indexing from the end of the array with [] so
    // need to use .at() method for negative indexing
    const answer = 
        sortedKeys.at(-1) * 
        sortedKeys.at(-2) *
        sortedKeys.at(-3);

    return answer;
}

function countAndSort(data) {
    const counters = {};

    for (const line of data) {
        const num = parseInt(line);
        if (!counters[num]) {
            counters[num] = 0;
        }
        counters[num]++;
    }

    // sort the keys of the counters object in descending order
    const keys = Object.keys(counters);
    const sortedKeys = keys.sort((a, b) => counters[b] - counters[a]);
    return sortedKeys;
}

console.log("Part 1:", part1(lines));
console.log("Part 2:", part2(lines));

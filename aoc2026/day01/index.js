import fs from 'node:fs';

const input = fs.readFileSync('input-sample.txt', 'utf-8').trim();
//const input = fs.readFileSync('input.txt', 'utf-8').trim();

const lines = input.split('\n');

function part1(data) {
    const count = data.reduce((acc, line) => {
        const num = parseInt(line, 10);
        return acc + num;
    }, 0);

    return count;
}

function part2(data) {
  return 0;
}

console.log('Part 1:', part1(lines));
console.log('Part 2:', part2(lines));

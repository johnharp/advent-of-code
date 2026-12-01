import fs from 'node:fs';

// Switch between 'sample.txt' and 'input.txt'
const rawInput = fs.readFileSync('sample.txt', 'utf-8').trim();
const lines = rawInput.split('\n');

function part1(data) {
  return 0;
}

function part2(data) {
  return 0;
}

console.log('Part 1:', part1(lines));
console.log('Part 2:', part2(lines));

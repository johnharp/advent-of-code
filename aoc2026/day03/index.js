import fs from "node:fs";




// const forest = readForest("input-sample.txt");
const forest = readForest("input.txt");
const trees = new Set();


function part1() {
    const numSquares = forest.squares.size;
    return numSquares;
}

function part2() {

    return 0;
}

//console.log(JSON.stringify([...forest.textSegments], null, 2));
//console.log(JSON.stringify([...forest.segments], null, 2));
//console.log(JSON.stringify([...forest.squares], null, 2));

// const others = calcCompletingSegments(forest, {
//     "dir": "h",
//     "index": 0,
//     "start": 0,
//     "len": 3
//   });
// console.log("Completing segments:", others);
// console.log("Contains all segments:", forestContainsAllSegments(forest, others));
console.log("Part 1:", part1());
console.log("Part 2:", part2());



function readForest(file) {
    const input = fs.readFileSync(file, 'utf-8').trim();

    const forest = {
        numRows: 0,
        numCols: 0,
        lines:[],
        segments: new Set(),
        squares: new Set(),
    };

    const lines = input.split("\n");
    forest.lines = lines;
    forest.numRows = lines.length;
    forest.numCols = lines[0].length;
    forestCalcSegments(forest);
    forestCalcSquares(forest);

    return forest;
}

function forestCalcSegments(forest) {

    for (let row = 0; row < forest.numRows; row++) {
        for (let col = 0; col < forest.numCols - 1; col++) {
            if (forest.lines[row][col] === '#') {
                const start = col;
                
                for (let end = col + 1; end < forest.numCols; end++) {
                    if (forest.lines[row][end] === '#') {
                        const key = `h|${row}|${start}|${end - start + 1}`;
                        forest.segments.add(key);
                    }
                }
            }
        }
    }

    for (let col = 0; col < forest.numCols; col++) {
        for (let row = 0; row < forest.numRows - 1; row++) {
            if (forest.lines[row][col] === '#') {
                const start = row;
                
                for (let end = row + 1; end < forest.numRows; end++) {
                    if (forest.lines[end][col] === '#') {
                        const key = `v|${col}|${start}|${end - start + 1}`;
                        forest.segments.add(key);
                    }
                }
            }
        }
    }
}

function calcCompletingSegments(forest, seg) {
    const others = [];

    if (seg.dir !== 'h') {
        throw new Error(`Expected horizontal segment, got ${seg.dir}`);
    }

    others.push(`h|${seg.index + seg.len - 1}|${seg.start}|${seg.len}`);
    others.push(`v|${seg.start}|${seg.index}|${seg.len}`);
    others.push(`v|${seg.start + seg.len - 1}|${seg.index}|${seg.len}`);
    return others;
}

function forestContainsAllSegments(forest, segs) {
    for (const seg of segs) {
        if (!forest.segments.has(seg)) return false;
    }
    return true;
}

function forestCalcSquares(forest) {
    for (const seg of forest.segments) {
        const [dir, index, start, len] = seg.split("|");
        if (dir === 'h') {
            const others = calcCompletingSegments(forest, {
                dir,
                index: parseInt(index),
                start: parseInt(start),
                len: parseInt(len)
            });

            if (forestContainsAllSegments(forest, others)) {
                const squareKey = `${index}|${start}|${len}`;
                forest.squares.add(squareKey);
            }
        }
    }
}


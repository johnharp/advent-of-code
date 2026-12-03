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
    const trees = loadTrees(lines);
    const squares = countSquares(trees, false);
    return squares.size;
}

function part2() {
    const trees = loadTrees(lines);
    const squares = countSquares(trees, true);
    return squares.size;
}

function otherTrees(tree1, tree2, allowRotate) {
    const others = [];

    // row1, col1 = upper left corner
    // row2, col2 = upper right corner
    // row3, col3 = lower left corner
    // row4, col4 = lower right corner

    const [row1, col1] = tree1.split("|").map(x => parseInt(x));
    const [row2, col2] = tree2.split("|").map(x => parseInt(x));
    
    if (row2 < row1 || col2 < col1) return null;
    if (!allowRotate && row1 !== row2) return null;

    const rowDiff = row2 - row1;
    const colDiff = col2 - col1;

    const row3 = row1 + colDiff;
    const col3 = col1 - rowDiff;
    const row4 = row2 + colDiff;
    const col4 = col2 - rowDiff;

    others.push(`${row3}|${col3}`);
    others.push(`${row4}|${col4}`);

    return others;
}

function loadTrees(lines) {
    const trees = new Set();

    const numRows = lines.length;
    const numCols = lines[0].length;

    for (let row = 0; row < numRows; row++) {
        for (let col = 0; col < numCols; col++) {
            if (lines[row][col] === '#') {
                trees.add(`${row}|${col}`);
            }
        }
    }

    return trees;
}

function countSquares(trees, allowRotate) {
    const treeArray = [...trees];
    const squares = new Set();

    for (let i = 0; i < treeArray.length; i++) {
        const upperLeft = treeArray[i];
        for (let j = i + 1; j < treeArray.length; j++) {
            const upperRight = treeArray[j];
            const others = otherTrees(upperLeft, upperRight, allowRotate);

            if (others && others.every(t => trees.has(t))) {
                // create a unique key for the square that guarantees
                // we won't count the same square with corners in a different
                // order
                const corners = [
                    upperLeft,
                    upperRight,
                    others[0],
                    others[1],
                ];
                corners.sort();
                const squareKey = 
                    `${corners[0]}^${corners[1]}^${corners[2]}^${corners[3]}`;
                squares.add(squareKey);
            }
        }
    }

    return squares;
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

    const treeArray = [...trees];
    for (let i = 0; i < treeArray.length; i++) {
        const upperLeft = treeArray[i];
        for (let j = i + 1; j < treeArray.length; j++) {
            const upperRight = treeArray[j];
            const others = otherTrees(upperLeft, upperRight, false);

            if (others && others.every(t => trees.has(t))) {
                const squareKey = `${upperLeft}|${upperRight}`;
                squares.add(squareKey);
            }
        }
    }
}


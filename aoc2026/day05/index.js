import fs from "node:fs";



// const file = "input.txt";
// const input = fs.readFileSync(file, 'utf-8').trim();
// const lines = input.split("\n");

const input = [
    "[oct]", "[0->7]", "[1->9]", "[bksp]",
    "[*9]", "[/2]", "[4]", "[9]", "[*8]"
];

const inputsample = ["[9]", "[*9]", "[/2]", "[1->9]", "[oct]", "[bksp]"];


const start = performance.now();
console.log("Part 1:", part1(input));
console.log("Part 2:", part2(input));
const end = performance.now();
console.log(`Total execution time: ${(end - start).toFixed(2)} ms`);


function part1(input) {
    const reachedNumbers = new Set();

    const allInstructions = generateAllInstructionsUpTo3(input);

    for (const inst of allInstructions) {
        const v = calcInstructions("0", inst);
        reachedNumbers.add(v);
    }
    //console.log(reachedNumbers);

    let sum;
    for (const v of reachedNumbers) {
        sum += parseInt(v);
    }

    return sum.toString();

    // calcInstructions("0", ["[9]", "[oct]", "[bksp]"]);
    // calcInstructions("0", ["[9]", "[/2]", "[/2]"]);
    // calcInstructions("0", ["[9]", "[/2]"]);
    // calcInstructions("0", ["[9]", "[oct]", "[/2]"]);
    // calcInstructions("0", ["[9]", "[*9]", "[bksp]"]);
    // calcInstructions("0", ["[9]"]);
    // calcInstructions("0", ["[9]", "[oct]"]);
    // calcInstructions("0", ["[9]", "[oct]", "[oct]"]);
    // calcInstructions("0", ["[9]", "[/2]", "[*9]"]);
    // calcInstructions("0", ["[9]", "[*9]", "[/2]"]);
    // calcInstructions("0", ["[9]", "[9]", "[/2]"]);
    // calcInstructions("0", ["[9]", "[*9]"]);
    // calcInstructions("0", ["[9]", "[*9]", "[1->9]"]);
    // calcInstructions("0", ["[9]", "[9]"]);
    // calcInstructions("0", ["[9]", "[oct]", "[9]"]);
    // calcInstructions("0", ["[9]", "[*9]", "[oct]"]);
    // calcInstructions("0", ["[9]", "[9]", "[oct]"]);
    // calcInstructions("0", ["[9]", "[*9]", "[*9]"]);
    // calcInstructions("0", ["[9]", "[*9]", "[9]"]);
    // calcInstructions("0", ["[9]", "[9]", "[*9]"]);
    // calcInstructions("0", ["[9]", "[9]", "[9]"]);
}

function part2(input) {
    const numbers = generateAllNumbers(input)
    console.log(numbers);
    let sum = BigInt(0);
    for (const num of numbers) {
        sum += BigInt(num);
    }
    return sum.toString();
}



function analyzeInput(lines) {
    console.log(`Total number of lines: ${lines.length}`);
    const max = lines.reduce((prev, line, index) => 
        (line.length > prev[0]) ? [line.length, index] : prev
        , [0, 0]);
    console.log(`Max line length is ${max[0]} at index ${max[1]}`);
}

// alphabet is [] of strings
function* allWordsIter(alphabet, length) {
    function *helper(remaining, prefix) {
        if (remaining === 0) { yield prefix; return; }
        for (const element of alphabet) {
            yield* helper(remaining - 1, [...prefix, element]);
        }
    }
    yield* helper(length, "");
}

// AKA cartesian power
// alphabet is [] of strings
function allWords(alphabet, length) {
    return [...allWordsIter(alphabet, length)];
}

function generateAllInstructionsUpTo3(alpha) {

    const all = 
        [...allWords(alpha, 1),
        ...allWords(alpha,2),
        ...allWords(alpha,3)];

    return all;
}

// [A]
function doAppendA(input, A) {
    if (input === "0") return A;
    else return `${input}${A}`;
}

// [oct]
function doOct(input) {
    const n = BigInt(input);
    const v = n.toString(8);
    return v;
}

// [bksp]
function doBackspace(input) {
    if (input.length === 1) return "0";
    return input.slice(0, input.length-1);
}

// [/A]
function doDivideA(input, A) {
    const n = BigInt(input);
    const divisor = BigInt(A);
    const v = n / divisor;
    return v.toString();
}

// [/A]
function doMultA(input, A) {
    const n = BigInt(input);
    const multiplier = BigInt(A);
    const v = n * multiplier;
    return v.toString();
}

// [A->B]
function doSubstituteAB(input, A, B) {
    const v = input.replaceAll(A, B);
    return v;
}

// [oct] [0->7] [1->9] [bksp] [*9] [/2] [4] [9] [*8]
// A     B      C      D      E    F    G   H   I 

function calc(value, inst) {
    let newValue = value;

    switch(inst) {
        case "[4]":
            newValue = doAppendA(value, "4");
            break;
        case "[9]":
            newValue = doAppendA(value, "9");
            break;
        case "[oct]":
            newValue = doOct(value);
            break;
        case "[bksp]":
            newValue = doBackspace(value);
            break;
        case "[/2]":
            newValue = doDivideA(value, 2);
            break;
        case "[*8]":
            newValue = doMultA(value, 8);
            break;
        case "[*9]":
            newValue = doMultA(value, 9);
            break;
        case "[0->7]":
            newValue = doSubstituteAB(value, "0", "7");
            break;
        case "[1->9]":
            newValue = doSubstituteAB(value, "1", "9");
            break;
        default:
            throw new Error("Unknown instruction: ${inst}");
    }

    // add the 4-digit cap for part 2
    if (newValue.length > 4) return value;
    else return newValue;
}

function calcInstructions(value, instructions) {
    let v = value;
    for (const inst of instructions) {
        v = calc(v, inst);
        //console.log(`${inst} => ${v}`);
    }

    return v;
}

function generateAllNumbers(instructionSet) {
    const numbers = new Set();

    // a number is a dead-end if applying any of the 
    // instructions in the instruction set produces a number
    // already found
    const liveNumbers = new Set();

    numbers.add("0");
    liveNumbers.add("0");

    let bail = false;

    while(liveNumbers.size > 0) {
        for (const number of liveNumbers) {
            let gotNewResult = false;
            for (const inst of instructionSet) {
                const newValue = calc(number, inst);
                if (!numbers.has(newValue)) {
                    gotNewResult = true;
                    numbers.add(newValue);
                    liveNumbers.add(newValue);
                }
            }

            if (!gotNewResult) liveNumbers.delete(number);
        }
    }

    return numbers;
}


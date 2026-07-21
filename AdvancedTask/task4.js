/* Task 4 — Flatten a Nested Array
Flatten a nested array into a single array.

Example

Input:
[1, [2, 3], [4, [5, 6]]]

Output:
[1, 2, 3, 4, 5, 6] */


const inp = [1, [2, 3], [4, [5, 6]]];

// console.log(inp.flat(Infinity));

const strArray = inp.join().split(',')
const flatten = [];

for (const str of strArray) {
    flatten.push(parseInt(str));
}


console.log("Task 4 - Original nested array:", inp);
console.log("Task 4 - Flattened array:", flatten);
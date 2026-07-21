/* Task 5 — Rotate Left
Rotate an array left by one position.

The first item should move to the end.

Example

Input:
[1, 2, 3, 4, 5]

Output:
[2, 3, 4, 5, 1] */


// Method1:

// const inp = [1, 2, 3, 4, 5];
// console.log("Task 5 - Original array:", inp);
// inp.shift();
// inp.push(1)
// console.log("Task 5 - Left rotated array:", inp);


// Method2:
// const inp = [1, 2, 3, 4, 5];

// inp.push(inp.shift());

// console.log(inp);


// Method3:
// const inp = [1, 2, 3, 4, 5];
// console.log("Task 5 - Original array:", inp);
// const firstItem = inp.shift();
// inp.push(firstItem);
// console.log("Task 5 - Left rotated array:", inp);



// Method4:
// const inp = [1, 2, 3, 4, 5];

// const rotated = inp.slice(1).concat(inp[0]);

// console.log(rotated);


// Method5:
// const inp = [1, 2, 3, 4, 5];
// const rotated = [];

// for (let i = 1; i < inp.length; i++) {
//     rotated.push(inp[i]);
// }

// rotated.push(inp[0]);

// console.log(rotated);



// Method6:
// const inp = [1, 2, 3, 4, 5];
// const rotated = [];

// let first = inp[0];

// for (let i = 1; i < inp.length; i++) {
//     rotated.push(inp[i]);
// }

// rotated.push(first);

// console.log(rotated);




// Method7:
const inp = [1, 2, 3, 4, 5];

const first = inp.splice(0, 1)[0];
inp.push(first);

console.log(inp);
// console.log(inp.splice(0,1));


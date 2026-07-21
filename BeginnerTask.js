// Task 1 — Create an Array
// Create an array with 3 items of your choice.

const arr = ['Apple', 'Banana', 'Orange'];

console.log('Task1:', arr);


// Task 2 — Array Length
// Log the length of the array from Task 1.

console.log();
console.log('Task2: ' + arr.length);

// Task 3 — Access Array Elements
// Log the item at index 0 and index 2.

console.log();
const arrIndex0 = arr[0];
const arrIndex2 = arr[2];

console.log('Task3:', arrIndex0, arrIndex2);

// Task 4 — Update an Item
// Change the item at index 1 to a new value.
// Then log the array.

console.log();
arr[1] = 'Mango';

console.log('Task4:', arr);

// Task 5 — Add an Item to the End
// Add one item to the end of the array.
// Then log the array.

console.log();
arr.push('Pineapple');

console.log('Task5:', arr);

// Task 6 — Remove the Last Item
// Remove the last item from the array.
// Then log the array.

console.log();
arr.pop();

console.log('Task6:', arr);

// Task 7 — Add an Item to the Beginning
// Add one item to the start of the array.
// Then log the array.

console.log();
arr.unshift('Jackfruit');

console.log('Task7:', arr);

// Task 8 — Remove the First Item
// Remove the first item from the array.
// Then log the array.

console.log();
arr.shift();

console.log('Task8:', arr);

/* Task 9 — Check if a Value Exists
Check whether the array contains a specific value. */

console.log();
console.log('Task9:(Apple)', arr.includes('Apple'));
console.log('Task9:(Jackfruit)', arr.includes('Jackfruit'));

/* Task 10 — Find the Index of a Value
Find the position of a specific value in the array.
Log the index number. */

console.log();
console.log('Task10(indexOf:Mango):', arr.indexOf('Mango'));

/* Task 11 — Loop with for
Loop through the array using a for loop and log each item. */

// Traditional for Loop:

console.log();
for (let i = 0; i < arr.length; i++) {
    console.log("Taks11(Traditional for Loop):", arr[i]);
}

//for of Loop:
console.log();
for (const item of arr) {
    console.log('Task11(for of Loop):', item);
}

/* Task 12 — Loop with while
Loop through the array using a while loop and log each item.
 */
console.log();
let x = 0;
while (x < arr.length) {
    console.log('Task12(while Loop):', arr[x]);
    x++;
}
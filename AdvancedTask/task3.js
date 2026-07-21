/* Task 3 — Find Largest and Smallest
Given an array of numbers, find:

Largest value
Smallest value
Rules

Don't use Math.max(...array)
Don't use Math.min(...array)
Use a loop. */

const numbers = [45, 8, 120, 3, 67, 91, 14, 250, 39, 76, 1, 98, 56, 180, 22, 135, 9, 300, 44, 72, 16, 5, 89, 210, 31, 150, 64, 12, 275, 99];

// numbers.sort()
// numbers.sort((a, b) => a - b);
// console.log(numbers);

// let minNumber = numbers[0];
// let maxNumber = numbers[numbers.length - 1];
let minNumber = numbers[0];
let maxNumber = numbers[0];

for (const number of numbers) {
    if (number > maxNumber) {
        maxNumber = number;
    }
    if (number < minNumber) {
        minNumber = number;
    }
}

console.log('Task 3 - Min number from this array:', minNumber);
console.log('Task 3 - Max number from this array:', maxNumber);
/* Task 1 — Remove Duplicates
Given an array of numbers,

Remove duplicate values.

Log only the unique values. */

const fruits = ["Apple", "Banana", "Orange", "Apple", "Mango", "Banana", "Grapes", "Orange", "Pineapple", "Apple", "Mango"];


const uniqueFruits = [];

for (const fruit of fruits) {
    if (!uniqueFruits.includes(fruit)) {
        uniqueFruits.push(fruit);
    }
}

console.log("Task 1 - Original fruits:", fruits);
console.log("Task 1 - Fruits without duplicates:", uniqueFruits);
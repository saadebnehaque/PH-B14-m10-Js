/* Task 2 — Separate Numbers and Strings
Given an array containing both numbers and strings,

Separate them into two different arrays.

Log both arrays. */
// const mixedArray = [25, "Apple", 42, "Banana", 17, "Orange", 99, "Mango", 8, "Grapes", 55, "Pineapple"];
const mixedArray = ["Apple", 25, "Banana", 42, 17, "Orange", "Mango", 99, "Grapes", 8, 55, "Pineapple", 73, "Watermelon", 1, "Cherry", 64, "Papaya", 38, "Kiwi", 90, "Lemon", 14, "Guava", 5, "Strawberry", 67, "Peach", 81, "Dragon Fruit", 29, "Coconut", 100, "Avocado", 46, "Pear", 12, "Blueberry", 58, "Jackfruit"];

const strings = [];
const numbers = [];

for (const arr of mixedArray) {
    if (typeof arr === 'number') {
        numbers.push(arr);
    }
    if (typeof arr === 'string') {
        strings.push(arr);
    }
}

console.log('Task 2 - String from "mixedArray" is:', strings);
console.log('Task 2 - Number from "mixedArray" is:', numbers);

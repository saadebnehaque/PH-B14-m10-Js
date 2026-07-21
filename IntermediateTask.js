/* Task 1 — Combine Two Arrays
Combine two arrays into one new array.

Log the result. */

const friendList1 = ['Rahim', 'Karim', 'Jodu', 'Modu'];
const friendList2 = ['Lamin', 'Nico', 'Pedri', 'Gavi'];

const allFriends = friendList1.concat(friendList2);

console.log("Task 1 - Combined array:", allFriends);

/* Task 2 — Get a Portion of an Array
Take a portion of an array without changing the original array.

Log the result. */

console.log();

const bestFriends = allFriends.slice(4, 6);

console.log("Task 2 - Portion of the array:", bestFriends);

/* Task 3 — Join Words into a Sentence
Turn an array of words into a single sentence. */

console.log();

const msg = ['Javascript', 'is', 'awesome'];

console.log("Task 3 - Joined sentence:", msg.join(' '));

/* Task 4 — Check if Variables are Arrays
Create two variables:

One array
One non-array

Check whether each is an array. */

console.log();

const nums = [13, 34, 54, 23, 65];
const faah = 'Faah';

console.log("Task 4 - nums is an array:", Array.isArray(nums));
console.log("Task 4 - faah is an array:", Array.isArray(faah));

/* Task 5 — Reverse an Array
Reverse an array containing at least 5 items.

Log the result. */

console.log();

// Reverse using reverse() method
friendList1.reverse();

console.log("Task 5 - Reverse using reverse() method:", friendList1);

// Reverse using for loop and unshift()
console.log();

const reverseFriendList2 = [];

for (let i = 0; i < friendList2.length; i++) {
    reverseFriendList2.unshift(friendList2[i]);
}

console.log("Task 5 - Reverse using for loop and unshift():", reverseFriendList2);

// Reverse using for loop and push()
console.log();

const reverseFriendList1 = [];

for (let i = friendList1.length - 1; i >= 0; i--) {
    reverseFriendList1.push(friendList1[i]);
}

console.log("Task 5 - Reverse using for loop and push():", reverseFriendList1);

// Reverse using while loop and unshift()
console.log();

let reverseAllFriends = [];

let a = 0;

while (a < allFriends.length) {
    reverseAllFriends.unshift(allFriends[a]);
    a++;
}

console.log("Task 5 - Reverse using while loop and unshift():", reverseAllFriends);

// Reverse using while loop and push()
console.log();

reverseAllFriends = [];
a = allFriends.length - 1;

while (a >= 0) {
    reverseAllFriends.push(allFriends[a]);
    a--;
}

console.log("Task 5 - Reverse using while loop and push():", reverseAllFriends);

/* Task 6 — Sort Names Alphabetically
Sort an array of names alphabetically.

Log the result. */

console.log();

friendList1.sort();

console.log("Task 6 - Names sorted alphabetically:", friendList1);

/* Task 7 — Sort Numbers (Ascending)
Sort an array of numbers in ascending order.

Make sure the sorting is numeric, not string-based. */

console.log();

const num = [45, 8, 6, 10, 90, 66, 91, 1, 12, 35, 24];

num.sort((a, b) => a - b);

console.log("Task 7 - Numbers sorted in numeric ascending order:", num);

/* Task 8 — Print Numbers Greater Than 10
Given an array of numbers,

Use a loop to log only the values greater than 10. */

console.log();

const numbers = [5, 12, 8, 25, 3, 17, 10, 22, 9, 15];
const numbersGreaterThan10 = [];

for (const number of numbers) {
    if (number > 10) {
        console.log("Task 8 - Number greater than 10:", number);
        numbersGreaterThan10.push(number);
    }
}

console.log();

console.log("Task 8 - Array of numbers greater than 10:", numbersGreaterThan10);


/* Task 9 — Calculate the Total Sum
Given an array of numbers,

Use a loop to calculate and log the total sum. */

let sum = 0;

for (const num of numbers) {
    sum += num;
}

console.log();
console.log('Task 9 - Array of numbers:', numbers);
console.log("Task 9 - Sum of this array:", sum);
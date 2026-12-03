/*
 * Exercise 2: BABY STEPS
 *
 * This program takes numbers that I enter in the command prompt
 * and adds them together. It then prints the final sum.
 */

// process.argv stores the arguments that are entered when running the program.
// The first two items are Node.js and the file path, so I skip those.
let sum = 0;

// Start at index 2 because that's where the numbers begin.
// Keep looping until there are no more arguments left.
for (let i = 2; i < process.argv.length; i++) {

    // The arguments are stored as strings, so I convert each one into a number.
    // Then I add that number to the running total.
    sum += Number(process.argv[i]);
}

// Print the final sum after all the numbers have been added together.
console.log(sum);
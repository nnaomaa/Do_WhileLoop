// Write a do-while loop to calculate and print the sum of numbers from 1 to 20.
// Expected Output: The sum should be 210

let i=1;
let sum=0;
do {
    sum= sum+i;
    i++;
} while (i <= 20);
console.log("The sum is " + sum)
//Use a do-while loop to calculate 2 raised to the power of 6 (2^6). Print the final result.
//Hint: Multiply 2 by itself 6 times
//Expected Output: 64

let i=1;
let answer= 2;
do {
    answer = answer*2;
    i++;
}while(i < 6);
console.log("2 raised to the power of 6 is " + answer);

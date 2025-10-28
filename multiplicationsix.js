// Create a do-while loop that prints the multiplication table of 6 from 6 × 1 to 6 × 10.
// Expected Output: 6 x 1 = 6, 6 x 2 = 12, 6 x 3 = 18, ... and so on until 6 x 10= 60

let i= 1;
let num = 6;
do {
    console.log(num + " x " + i + " = " + (num * i));
    i++;
}while (i <= 10) 

const arr1 = [1, 2, 3, 4, 5];
const arr2 = [3, 5, 7, 9];
const commonElements = [];

for (let i = 0; i < arr1.length; i++) {
    for (let j = 0; j < arr2.length; j++) {
        if (arr1[i] === arr2[j]) {
            commonElements.push(arr1[i]);
        }
    }
}

console.log("საერთო ელემენტებია:", commonElements); 

const n = 5;

for (let i = 1; i <= n; i++) {
    let row = "";
    for (let j = 1; j <= i; j++) {
        row += i + " ";
    }
    console.log(row.trim());
}

console.log("მარტივი რიცხვები 1-დან 100-მდე:");

for (let i = 2; i <= 100; i++) {
    let isPrime = true;
    
    
    for (let j = 2; j < i; j++) {
        if (i % j === 0) {
            isPrime = false;
            break; 
        }
    }
    
    if (isPrime) {
        console.log(i);
    }
}

const size = 4; 

for (let i = 0; i < size; i++) {
    let row = "";
    for (let j = 0; j < size; j++) {
        row += "*";
    }
    console.log(row);
}

const matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];

let sum = 0;
let maxNumber = matrix[0][0]; 

for (let i = 0; i < matrix.length; i++) {
    for (let j = 0; j < matrix[i].length; j++) {
        const currentElement = matrix[i][j];
        
        sum += currentElement;
        
        if (currentElement > maxNumber) {
            maxNumber = currentElement; 
        }
    }
}

console.log("ელემენტების ჯამი:", sum);       
console.log("მაქსიმალური რიცხვი:", maxNumber); 

const arr = ["a", "b", "c"];

console.log("ყველა შესაძლო წყვილი:");
for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length; j++) {
        console.log(arr[i] + ", " + arr[j]);
    }
}


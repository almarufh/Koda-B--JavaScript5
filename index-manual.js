const numbers = [2,4,5,6,7,8,9,10];
const checkNumber = 4;
let found = false;
for (let i=0; i < numbers.length; i++) {
    if (numbers[i] === checkNumber) {
        found = true;
    }
}

console.log(`Check Number ${checkNumber} : `, found)
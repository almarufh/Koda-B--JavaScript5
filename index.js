const numbers = [2,4,5,6,7,8,9,10];
const checkNumber = 4

const searchNumber = (search) => {
    return search === checkNumber;
};

const someSearchNumber = numbers.some(searchNumber);
console.log(`Check Number ${checkNumber} : `, someSearchNumber)

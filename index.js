const numbers = [2,4,5,6,7,8,9,10];
const checkNumber = 4

const found = (search) => {
    return search === checkNumber;
};

console.log(`Check Number ${checkNumber} : `, numbers.some(found))

const numbers2 = 6;
numbers.push(numbers2)

console.log("Hasil Penggabungan :", numbers);
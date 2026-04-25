//map 
const numbers = [1, 2, 3, 4, 5];
const result = numbers.map(number => number * 2);
// console.log(result);


//filter -> lọc số chẵn 
const evenNumbers = numbers.filter(num => num % 2 == 0);
// console.log(evenNumbers);

// find -> tìm số > 3 đầu tiên
const findNumber = numbers.find(num => num > 3);
// console.log(findNumber);


//reduce 
const sum = numbers.reduce((total, number) => total + number, 0);
// console.log(sum);


//some -> có số > 10 không 
//every -> tất cả > 0

const hasBig = numbers.some(number => number > 10);
// console.log(hasBig);

const isPositive = numbers.every(number => number > 0);
// console.log(isPositive);






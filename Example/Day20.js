//Bài 1:Tính tổng các phần tử trong mảng trên (các phần tử ở đây là số và là con trực tiếp của các mảng con).

const arr = [[1, 2, 3], [4, 5], [6]];

const sum = arr.map((arr) => arr.reduce((total, number) => total + number, 0));
// console.log(sum);

//Bài 2
const arr2 = [
  [1, 2],
  [3, 4],
  [5, 6],
];

//Bài 3: Đếm số phần tử chẵn trong mảng trên (các phần tử ở đây là số và là con trực tiếp của các mảng con).
const arr3 = [
  [1, 2, 3],
  [4, 5, 6],
  [8, 9, 10],
];

const evenNumbers = arr3
  .flat()
  .reduce((count, number) => (number % 2 === 0 ? count + 1 : count), 0);
// console.log(evenNumbers);

// console.log(count);

/**
 * {
 *  odd: 4
 *  even: 5
 * }
 */

const typeNumbers = arr3.flat().reduce(
  (type, number) => {
    if (number % 2 === 0) {
      type["even"]++;
    } else {
      type["odd"]++;
    }
    return type;
  },
  { odd: 0, even: 0 },
);

// console.log(typeNumbers);

//Bài 4: Tìm phần tử lớn nhất
const arr4 = [[3, 9], [1, 5, 10], [8]];
const max = arr4.map((arr) =>
  arr.reduce((max, number) => (max > number ? max : number), arr[0]),
);
// console.log(max);

//Bài 5:
const arr5 = [
  [1, 2, 3],
  [2, 3, 4],
  [4, 5],
];

const identitiesNumbers = arr5.flat().reduce((identities, number) => {
    if(!identities.includes(number)) {
        identities.push(number);
    }
    return identities;
}, []);
console.log(identitiesNumbers);

const identitiesNumbers2 = arr5.flat().reduce((identities, number) => {
    if(!identities.includes(number)) {
        identities.push(number);
    }
    return identities;
}, []);
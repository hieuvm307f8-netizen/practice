const numbers = [1, 2, 3, 4, 5];

// x2
const doubles = numbers.map((number) => number * 2);
// >3
const bigggers_3 = doubles.filter((number) => number > 3);
// phần tử đầu tiên > 3
const firstBiggers_3 = bigggers_3.find((number) => number > 3);

// reduce: đếm số lần xuất hiện
const chars = ["a", "b", "a", "c", "a"];
const frequency = chars.reduce((obj, char) => {
  if (obj[char]) {
    obj[char]++;
  } else {
    obj[char] = 1;
  }
  return obj;
}, {});
// console.log(frequency);

//Xóa phần tử trùng:
/**
 * [1,2,2,3,4,4]
→ [1,2,3,4]
 */

const array = [1, 2, 2, 3, 4, 4];
let newArr = [];
for (let i = 0; i < array.length; i++) {
  if (!newArr.includes(array[i])) {
    newArr.push(array[i]);
  }
}
// console.log(newArr);

// [1, [2,3], [4, [5]]]
// → [1,2,3,4,5]
const arr = [1, [2, 3], [4, [5]]];
// -> Làm lại sau khi học đệ quy

// console.log(arr.flat(Infinity));



const todos = [
  { id: 1, done: true },
  { id: 2, done: false },
  { id: 3, done: true },
  { id: 4, done: false },
  { id: 5, done: true },
  { id: 6, done: false },
  { id: 7, done: true },
  { id: 9, done: false },
];

//Chưa hoàn thành
const isNotDonetodo = todos.filter((todo) => !todo.done);
// console.log(isNotDonetodo);
const countDoneTodo = todos.reduce((count, todo) => {
  if (todo.done) count++;
  return count;
}, 0);
// console.log(countDoneTodo);

//search
const products = ["iphone", "samsung", "nokia", "sam"];
// 👉 Tìm sản phẩm chứa chữ "sam"
const result = products.filter((item) => item.includes("sam"));

// Bonus:
/**
 * 🔥 Level up thật sự:
groupBy (cực hay gặp)
flatten (đệ quy)
transform object ↔ array
combine filter + map + reduce
 */

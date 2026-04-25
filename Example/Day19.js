// Bài 1
const myArr = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];


// Tạo mảng chứa tổng từng hàng => [6, 15, 24].
const sumRows = myArr.map(row => {
    return row.reduce((sum, number) => sum + number, 0);
})


// Tạo mảng chứa tổng từng cột => [12, 15, 18].


// Lọc ra các hàng có tổng > 10.
const filterRow = myArr.filter((arr) => {
    return arr.reduce((sum, number) => sum + number, 0) > 10;
})
// console.log(filterRow);



//Bài 2
const words = [
  ["hello", "world"],
  ["javascript", "php"],
  ["css", "html"],
];

// Viết Hoa tất cả các từ
const upperCaseWord = words.map((arr) => {
    return arr.map((word) => word.toUpperCase());
});

//Viết hoa chữ cái đầu 
const capitalize = words.map((arr) => {
    return arr.map((word) => {
     return word.charAt(0).toUpperCase() + word.slice(1);      
    })
})


// Lọc ra các từ có độ dài > 4
const filterLength = words.map((arr) => arr.filter(word => word.length > 4));
// console.log(filterLength);


// Ghép tất cả thành mảng 1 chiều 
const flatted = words.flat();
// console.log(flatted);



//Bài 3
const scores = [
  [8, 9, 7], // học sinh 1
  [6, 5, 7], // học sinh 2
  [10, 9, 8], // học sinh 3
];

// Tính điểm trung bình của từng học sinh => [8, 6, 9].
const avgScores = scores.map((arr) => {    
    const total =  arr.reduce((sum, student) => (sum + student), 0);
    return total / arr.length;
});
// console.log(avgScores);

// Lọc ra những học sinh có điểm trung bình >= 8.
const filterAvgScore = avgScores.filter(student => student >= 8);
// console.log(filterAvgScore);

// Tạo mảng mới tăng tất cả điểm thêm 1 (nếu chưa vượt quá 10).
const increaseScores = scores.map((arr) => arr.map((score) => score < 10 ? score + 1 : score ));
console.log(increaseScores);

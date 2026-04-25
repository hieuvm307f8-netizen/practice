
//Bài 1 
const users = [
  { name: "An", age: 25 },
  { name: "Bình", age: 30 },
  { name: "Chi", age: 22 },
];
 
// In ra tên của tất cả người dùng.
const usersName = users.map(user => user.name);
// console.log(usersName);

// Tìm người có tuổi lớn nhất.
const maxUserAge = users.reduce((maxAge, user) =>  {
    if(maxAge < user.age) {
        maxAge = user.age;
    }
    return maxAge;
    // return maxAge < user.age ? maxAge = use.age : maxAge;
},users[0].age);
// console.log(maxUserAge);


// Tính tuổi trung bình của tất cả người dùng.
const avgAge = users.reduce((sum, user) => sum + user.age, 0) / users.length;
// console.log(avgAge);


//Bài 2: 
const products = [
  { name: "Laptop", price: 15000000 },
  { name: "Mouse", price: 250000 },
  { name: "Keyboard", price: 800000 },
];

// Tạo mảng mới chỉ chứa tên sản phẩm.
const productsName = products.map(item => item.name);


// Tính tổng giá trị tất cả sản phẩm.
const total = products.reduce((sum, item) => sum + item.price, 0);
// console.log(total);

// Lọc ra sản phẩm có giá lớn hơn 1 triệu.
const filterPrice = products.filter(item => item.price > 1000000);
// console.log(filterPrice);



//Bài 3
const students = [
  { name: "Lan", scores: [8, 9, 7] },
  { name: "Huy", scores: [6, 5, 7] },
  { name: "Minh", scores: [9, 8, 10] },
];


//3. 1 Tính điểm trung bình của từng học sinh.
const avgScores = students.map((item) => {
  const avg = item.scores.reduce((sum, score) => sum + score, 0);
  return {...item, avgScore: avg / item.scores.length}
})
console.log(avgScores);


//3.2 Trả về danh sách học sinh đạt loại giỏi (điểm TB >= 8).
const goodStudents = avgScores.filter((students) => {
  return students.avgScore >= 8;
})
console.log(goodStudents);


//3.3 Sắp xếp học sinh theo điểm trung bình giảm dần.
const sortStudents = [...avgScores].sort((a, b) => b.avgScore - a.avgScore);
console.log(sortStudents);

//3.4 Tìm học sinh có điểm trung bình cao nhất 
// sort -> thay đổi mảng ban đầu
const highest = [...avgScores].sort((a, b) => b.avgScore - a.avgScore)[0];
// console.log(highest);

//reduce 
const highestAvg = avgScores.reduce((max, student) => {
  return max.avgScore < student.avgScore ? student : max;
});
// console.log(highestAvg);



//Bài 4: 
const posts = [
  {
    id: 1,
    title: "JavaScript cơ bản",
    tags: ["js", "basic"],
    comments: [
      { user: "An", text: "Hay quá!" },
      { user: "Bình", text: "Rất dễ hiểu" },
    ],
  },
  {
    id: 2,
    title: "Học React không khó",
    tags: ["react", "js"],
    comments: [{ user: "Chi", text: "Cảm ơn chia sẻ" }, { user: "An", text: "Cảm ơn" } ],
  },
];


// 4.1 In ra tất cả title kèm số lượng comments của từng bài viết.
const comments = posts.map((item) => {
  return {item: item.title, comments: item.comments.length}
})
// console.log(comments);

// 4.2 Tạo mảng mới chứa tất cả tags (không trùng lặp).
const tags = posts.map(item => item.tags).flat().reduce((arr, tag) => {
  if(!arr.includes(tag)) {
    arr.push(tag);
  }
  return arr
}, []);
// console.log(tags);


// 4.3 Tìm tất cả các bình luận của user "An".
const postsComment = posts.map((post) => post.comments.filter((cmt) => cmt.user === 'An')).flat();
// console.log(postsComment);








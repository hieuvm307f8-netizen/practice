const users = [
    { name: "A", age: 18 },
    { name: "B", age: 25 },
    { name: "C", age: 30 }
];


// Lọc user
const result = users.filter(user => user.age > 20);
// console.log(result);

// Lấy danh sách theo tên 
const usernames = users.map(user => user.name);
// console.log(usernames);


// Tìm user theo tên 
const findUserByName = users.find(user => user.name === "A");
// console.log(findUserByName);



//Lấy user > 20 tuổi
// rồi trả về danh sách tên
// console.log(result.map(user => user.name));


//Đếm số lần xuất hiện phần tử 
//{ a: 3, b: 2, c: 1 }
const arr = ["a", "b", "a", "c", "b", "a"];
const count = arr.reduce((obj, item) => {
    if(!obj[item]) {
        obj[item] = 0;
    } 
    obj[item]++;
    return obj;
}, {});
// console.log(count);


//Tìm phần tử trùng 
const numbers = [1, 2, 3, 2, 4, 1];
const duplicates = numbers.filter((item, index) => numbers.indexOf(item) !== index);
// console.log(duplicates);



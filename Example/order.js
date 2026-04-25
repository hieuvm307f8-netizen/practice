const orders = [
  {
    id: 1,
    user: "An",
    items: [
      { name: "Áo", price: 200, quantity: 2 },
      { name: "Quần", price: 300, quantity: 1 },
    ],
  },
  {
    id: 2,
    user: "Bình",
    items: [
      { name: "Áo", price: 200, quantity: 1 },
      { name: "Mũ", price: 100, quantity: 3 },
    ],
  },
  {
    id: 3,
    user: "An",
    items: [
      { name: "Giày", price: 500, quantity: 1 },
    ],
  },
];


//1. Tính tổng tiền của từng order
const totalCart = orders.map((userCart) => {
    const {id, user} = userCart;    
    const total = userCart.items.reduce((sum, item) => {
        return sum + (item.price * item.quantity);
    }, 0);  
    return {id, user, total};
})
console.log(totalCart);


//2. Lấy tất cả item của user "An" (mảng phẳng)
const userItems = orders.filter((item) => {
    return  item.user === "An";
}).map((item) => item.items).flat();
// console.log(userItems);

//3. Lọc ra các item có price >= 200
const filterPrice = orders.map((order) => order.items).flat().filter(order => order.price >= 200);
console.log(filterPrice);

//4. Tính tổng tiền mà mỗi user đã chi
// {
//   An: 1200,
//   Bình: 500
// }

const totalMoney = orders.reduce((obj, userOrder) => {    
    const total = userOrder.items.reduce((sum, order) => sum + order.price * order.quantity, 0);
    if(!obj[userOrder.user]) {
        obj[userOrder.user] = 0;
    }
    obj[userOrder.user] += total;
    return obj;    
}, {});
// console.log(totalMoney);

//5. Tìm ra sản phẩm được mua nhiều nhất (tính theo tổng quantity)
//{ name: "Áo", totalQuantity: 3 }

console.log(highestOrder);

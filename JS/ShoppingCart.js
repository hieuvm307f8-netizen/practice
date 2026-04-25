const cart = [
  {
    id: 1,
    name: "Iphone 15",
    category: "phone",
    price: 20000000,
    quantity: 1,
    discount: 0.1, // 10%
  },
  {
    id: 2,
    name: "Samsung S23",
    category: "phone",
    price: 18000000,
    quantity: 2,
    discount: 0,
  },
  {
    id: 3,
    name: "Airpods",
    category: "accessory",
    price: 5000000,
    quantity: 3,
    discount: 0.05,
  },
  {
    id: 4,
    name: "Ốp lưng",
    category: "accessory",
    price: 200000,
    quantity: 5,
    discount: 0,
  },
];


//🚀 Bài 6: Group theo category (QUAN TRỌNG)
/**
 * {
  phone: [...],
  accessory: [...]
}
 */
const groupByCateGory = cart.reduce((category, item) => {
  if(!category[item.category]) {
    category[item.category] = [];
  }
  category[item.category].push(item);
  return category;
}, {});



// 💀 Bài 7: Tính tổng tiền theo từng category
/**
 * {
  phone: 56000000,
  accessory: 17000000
}
 */

const totalByCategory = Object.entries(groupByCateGory).map(([key, value]) => {
  const total = value.reduce((sum, item) => sum + item.price * item.quantity, 0 );
  return [key, total];
})



// 🧠 HƯỚNG 2 (pro hơn – dùng 1 reduce luôn)
// 👉 Không cần bài 6
// Gợi ý:
// reduce((acc, product) => {
//   const category = ...

//   if (!acc[category]) {
//     acc[category] = 0;
//   }

//   acc[category] += ...

//   return acc;
// }, {})



//🧠 Bài 8: Transform data (rất giống thực tế API)
/**
 * [
  {
    name: "Iphone 15",
    total: 20000000 
  },
  ...
]
 */

const products = cart.map((item) => {
  return {name: item.name, total: item.price * item.quantity * (1 - item.discount)}
})
console.log(products);

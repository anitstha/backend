//fundamentals of javascript
//arrays and objects
//functions return
//async js coding
//forEach map filter find indexOf


// arrays
/*
const user = ["anit", "sudip", "bhim"]
console.log(user);
*/

//objects
/*
const emp = {
    id: 1,
    name: "Anit Shrestha",
    role: "Fullstack Developer",
    isBackendReady: true
};
console.log(emp.name);
console.log(emp["role"]);
*/

//array of objects
/*
const products = [
    { id: 1, name: "Tshirt", price: 1200 },
    { id: 1, name: "Bottle", price: 250 },
    { id: 1, name: "Book", price: 500 },
    { id: 1, name: "Study Light", price: 1000 },
];
*/

//map
/*
let arr = [1, 2, 3, 4, 5];
let newval = arr.map(function (val) {
    return val*2;
})
console.log(newval);
*/

//filter
/*
let arr = [1, 2, 3, 4, 5];
let ans = arr.filter(function (val) {
    if (val > 2) {
        return true;
    } else {
        return false;
    }
})
console.log(ans);
*/
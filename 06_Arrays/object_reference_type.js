// // 1.
// let a=10;
// let b=20;
// b=30
// console.log(a);
// console.log(b);
// // because primitive datatype creates the new value in the memory. 

// // 2.
// let one="string1"
// let two=one
// two="apple"
// console.log(one);
// console.log(two);
// // they dont share the value because primitive datas create an indepent value every time.

// // 3.
// let first=true
// let second=first
// second=false
// console.log(first);
// console.log(second);

// // topicNumber=2
// // 1.
// let student={
//     name:"Abhishek",
//     age:18
// };
// let student2=student
// console.log(student);
// console.log(student2);
// they are reference datatype which stores the reference of the location of the actual memory.

// 2.
// the actual object is stored somewhere in the location and variable stores the reference of the location. 

// // topicNumber3.
// // 1.
// let student1={
//     name:"Abhishek",
//     marks:89
// };
// let student2=student1
// student2.marks=98;
// console.log(student1);
// console.log(student2);
// // no new object will not be created instead the reference to the that location is copied.

// // topicNumber4.
// var s1 = { name: "Arvind", marks: 78 };
// var s2 = s1;
// s1.name="abhishek";
// s2.marks=90;
// console.log(s1);
// console.log(s2);

// topicNumber5:-
// // 1.
// let s1={
//     name:"Abhishek",
//     marks:91
// };
// let s2=Object.assign({},s1);
// s2.marks=89;
// console.log(s1.marks);

// // 2.
// let s1={
//     name:"Abhishek",
//     marks:91
// };
// let s2={...s1};
// s2.marks=89;
// console.log(s1.marks);

// // 3.
// let arr1 = [10, 20, 30];
// let arr2=arr1.slice();
// arr2[2]=25;
// console.log(arr1[2]);

// // 4.
// let arr1 = [10, 20, 30];
// let arr2=[...arr1];
// arr2[2]=25;
// console.log(arr1[2]);

// 5.
// 10
// 20

// 6.
// [1,2,3]
// [1,2,3,4]

// 7.
//the assignment oprator when used it just copies the reference but the actual object is the same for both the object whereas
// the spread and object.assign() is used to make shallow copy nd it also copies and creates the independent object.  

// Topic No. 6
// // 1.
// let student={
//     name:"Abhishek",
//     age:21,
//     city:"Purnea"
// };
// let JSONstr=JSON.stringify(student)
// console.log(JSONstr);

// // 2.
// let objectstr=JSON.parse(JSONstr);
// console.log(objectstr)

// // 3.
// let person={
//     name:"Abhishek",
//     age:21,
//     city:"Purnea"
// };
// let JSONstr=JSON.stringify(person);
// console.log(JSONstr);
// let objectstr=JSON.parse(JSONstr);
// console.log(objectstr);
// objectstr.city="Ahmedabad";
// console.log(person);
// console.log(objectstr);

// // 4.
// let person=`{
//     "name": "Abhishek",
//     "marks": 89
// }`;
// let ObjectStr=JSON.parse(person);
// console.log(ObjectStr);
// ObjectStr.marks=98;
// console.log(ObjectStr)

// 5.
// student={name:"sneha",marks:91};

// 6.
// "Ravi"

// 7.
// js object is udes in actual code whereas the json isn used to transfer data and it cant contain functions because its used
// to share and store data.

// Topic number-7
// // 1.
// let student1={
//     name:"Abhishek",
//     address:{
//         city:"Gandhinagar",
//         pin:382721
//     }
// };
// let student2=Object.assign({},student1);
// student2.address.city="Purnea";
// console.log(student1.address.city);

// // 2.
// let student1={
//     name:"Abhishek",
//     address:{
//         city:"Gandhinagar",
//         pin:382721
//     }
// };
// let student2=JSON.parse(JSON.stringify(student1));
// student2.address.city="Purnea";
// console.log(student1.address.city);

// // 3.
// let student1={
//     name:"Abhishek",
//     marks:[10,20,30,40]
// };
// let student2=Object.assign({},student1);
// student2.marks.push(50);
// console.log(student1.marks);

// // 4.
// let student1={
//     name:"Abhishek",
//     address:{
//         city:"Gandhinagar",
//         pin:382721
//     }
// };
// let student2=Object.assign({},student1);
// student2.address.city="Purnea";
// console.log(student1.address.city);

// let student3=JSON.parse(JSON.stringify(student1));
// student3.address.city="Ahmedabad";
// console.log(student3.address.city);
// console.log(student1.address.city);

// 5.
// Ahmedabad

// 6.
// surat 

// 7.
// shallow copy copies the object to the uppermost level only other than this they still share the reference with the original Array. 
// whereas the deep copies creates the entirely independent object which when edited it does not affect the original.

// // Topic number 8:-

// //1.
// let student1={
//     name:"Abhishek",
//     address:{
//         city:"Gandhinagar",
//         pin:382721
//     }
// };
// for(let key in student1.address){
//     console.log(`${key}: ${student1.address[key]}`);
// };

// // 2.

// let students=[
//     {name: "Abhishek", marks: 89},
//     {name: "Abhijeet", marks: 98},
//     {name: "Abhinash", marks: 91}
// ];
// for(let student of students){
//     console.log(`(Name: ${student.name})  (marks: ${student.marks})`);
// };

// // 3.
// let students=[
//     {name: "Abhishek", marks: 89},
//     {name: "Abhijeet", marks: 98},
//     {name: "Abhinash", marks: 91}
// ];
// students.push({name: "Junglee" , marks: 75});
// students[0].marks=100;
// console.log(students);

// // 4.
// let batch={
//     batchName: "The Ajarians",
//     student: {
//         name: "Abhishek"
//     }
// };
// console.log(batch.student.name);

// 5.
// pune 
// Mumbai

// 6.
// Ananya  

// 7.
// Nested object means object inside an object.
// the array of objects cn be usful in real life like maintaining student data of a batch.

// New Assignment:-

// // 1.
// let libraray={
//     name: "The ideal library",
//     book:[
//         {name: "The life of mahatma", author: "Louis Fischer"},
//         {name: "Why i am an athiest", author: "Bhagat Singh"},
//         {name: "A gift to monotheism", author: "Dr. Rajaram mohan roy"}
//     ]
// };
// console.log(libraray.book[1].author);

// // 2.
// var store = {
//     name: "Tech World",
//     customers: [
//         { name: "Ravi", city: "Delhi" },
//         { name: "Sneha", city: "Jaipur" },
//         { name: "Harsh", city: "Mumbai" }
//     ]
// };
// console.log(store.customers[1].city);

// // 3.
// var shop = {
//     shopName: "Gadget Hub",
//     items: [
//         { name: "Mouse", price: 800 },
//         { name: "Keyboard", price: 1500 },
//         { name: "Monitor", price: 12000 }
//     ]
// };
// shop.items[1].price=1550;
// console.log(shop.items)

// // 4.
// // output:- B1 and 28 

// // 5.
// // 135 

// // 6.
// var products = [
//     { name: "Headphones", price: 2500 },
//     { name: "Smartwatch", price: 8000 },
//     { name: "Speaker", price: 3500 },
//     { name: "Camera", price: 22000 },
//     { name: "Powerbank", price: 1500 }
// ];
// let arr=[];
// for(let i=0; i<products.length; i++){
//     if(products[i].price<20000){
//         arr.push(products[i]);
//     }
// }
// arr.sort((a,b) => a.price-b.price);
// console.log(arr)

// // 7.
// var movies = [
//     { title: "Avatar", rating: 7.8 },
//     { title: "Endgame", rating: 8.4 },
//     { title: "Joker", rating: 8.4 },
//     { title: "Tenet", rating: 7.4 },
//     { title: "Dune", rating: 8.0 }
// ];
// movies.sort((a,b) =>b.rating-a.rating);
// console.log(movies);
// let arr1=[];
// for(let i=0; i<movies.length; i++){
//     if(movies[i].rating>8.0){
//         arr1.push(movies[i].title)
//     };
// };
// console.log(arr1);
// // 1.
// const book={
//     title: "The life of Mahatma",
//     author: "Louis Fischer",
//     pages: 890
// };
// console.log(book);

// // 2.
// const sec={
//     name: "Abhishek",
//     class: 13,
//     student: true
// };
// console.log(sec);

// // 3.
// const person={
//     name: "Abhishek",
//     age: 100,
//     alive: true,
//     techstack: ["HTML","CSS","JAVASCRIPT","FIGMA","JS-DOM"],
//     address: {
//         city: "GANDHINAGAR",
//         "Pin Code": 382721
//     }
// };
// console.log(person);

// // 4.
// const four={
//     one: "string",
//     two: true,
//     three:3,
//     four:[1,2,3,4],
//     five:{
//         name:"Ahbishek",
//         city:"Gandhinagar"
//     }
// }
// console.log(four)

// // 5.
// const student={
//     name: "Abhishek",
//     greet: function(){
//         return (`Hello user ${this.name}`)
//     }
// };
// console.log(student.greet())

// // 6.
// const sixth={
//     name : "Rahul",
//     age : 20,
//     city : "Delhi"
// }
// console.log(sixth)

// // 7.
// const seventh={
//     name: "iphone",
//     product: "mobile phone",
//     availability: "Available"
// };
// console.log(seventh)

// // 8.
// // using an object groups your related data like variable functions at one place which makes your code esier to read 
// // and reuse. 

// // 9.
// const student={
//     name: "Abhishek",
//     age: "18"
// };
// const book={
//     name: "The life of mahatma",
//     writer: "Louis fischer"
// };

// // 10.
// const car={
//     name: "maruti suzuki baleno",
//     brand: "Maruti",
//     model: 2026,
//     variant: "Vxi",
//     price: 890000
// };
// console.log(car)

// // 11.
// const student={
//     name: "Abhishek Thakur",
//     course: "CSE",
//     year: 2026
// };
// console.log(student);

// // 12.
// const empty=new Object();
// empty.first="STRING";
// empty.second=89;
// console.log(empty)

// // 13.
// function car(brand,model){
//     this.brand=brand;
//     this.model=model;
// };
// const car1= new car("Maruti",2021);
// const car2=new car("Volvo",2020);
// console.log(car1);
// console.log(car2);

// // 14.
// const employee1={
//     name: "Abhishek Thakur",
//     branch: "CS",
//     post: "Software Engineer",
//     salary: "20LPA"
// };
// console.log(employee1);

// function employee2(name,branch,salary,post){
//     this.name=name;
//     this.branch=branch;
//     this.salary=salary;
//     this.post=post;
// };
// const data1= new employee2("Abhishek Thakur","CSE","20LPA","S/W Engineer");
// console.log(data1);

// // 15.
// const student1={
//     name:"Abhishek thakur",
//     class:12,
//     age:20
// };
// const student2={
//     name:"Abhi thakur",
//     class:12,
//     age:20
// };
// const student3={
//     name:"Abhinash thakur",
//     class:12,
//     age:20
// };
// const arr1=[student1,student2,student3];
// console.log(arr1)
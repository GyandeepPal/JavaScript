// user Define Function

// function Gyan(){
//     console.log("hello");

// }
// Gyan();

// espresion function

// const Gyan =function fun1 (){
//     console.log("Hello. i am bus drive");
// }

// Gyan()

// const table =function fun1(a){
//     for(let i=1; i<=10; i++){
//         console.log(a*i);

//     }
// console.log("\n");

// }
// table(2);
// table(3)
// table(4)
// table(5)
// table(6)
// table(7)
// table(8)
// table(9)
// table(10)
// const Table= Number(prompt("Enter the first Number"))
// table(Table)


// function add(a, b) {
//     return a + b;
// }
// let result = add(10, 12);
// console.log(result);


// let hii = Math.pow(5, 2);
// console.log(hii);

// function say(){
//     console.log("Good Morning !!");

// },{}


// call 
// apply
// bind 
// iife


// (()=>{

// }) ();



/**  For the rendom Number */

// let min = 1;
// let max = 10;
// const Number = function fun1() {
//     let min = 1;
//     let max = 10;
//     let Number = (Math.random() * (max / min * 2)) +- 1;
//     console.log(Number);
// }
// Number()



/** For Chacking of the Consonant And Vovels */
// const Char = function name(params) {

//     let character = prompt("inter your's char")
//     if ("aeiou".includes()) {
//         return "Vovelse";
//     } else {
//         return "Consonant";
//     }

// }
// console.log("This is a "+Char().length);



/** This is for the lengthe of the String  */
// const str1 = function name() {
//     let srt = "Gyan Deep pal"
//     console.log("The String is: " + srt + " " + "\n" 
//         + "The lenght of the String:" +" "+ srt.length);
// }
// return str1()


/** Even rendom number */

// const nums = function name(params) {
//     let num = Math.floor(Math.random() * 10) * 12;
//     if (num % 2 == 0) {
//         console.log(num);
//     }
// }
// nums()


/**
 * fat Arrow function
 * 
 * let HH=()=>{
 * code;
 * 
 * }
 * 
 * Anonymus function
 * 
 * let a = function(){
 * code;
 * }
 * 
 * IIFE function
 * 
 * (function () {
 * 
  console.log(message);

  })();
 * 


// HOF (Higher Order Function)
  function fun(){
  console.log("hello word ")
  }
  function fun1(Action){
  Action();
  Action();
  }
  fun1(fun);

 */

//   let a=2;

//   let first = function fun(){
//     console.log("the value" ,a);
    
//   }
// first()

//     let second = function fun(){
//     console.log("the value" ,a);
    
//   }
//   second()

  // jb var ko kisi function ke under block bana kr uske under variable decleare karo ge to function Scop ban  jaega


  // let arr=[11,22,3,6,4,5,6,];

  // arr.forEach((value , index)=>{ //for Each loop
  //   console.log(`${index} ${value}`);
    
  // })


//   for(let num of arr){    // for.... of loop
//     console.log(num);
    
//   }
// console.log("\n");


//   for(let num in arr){    // for.... in loop
//     console.log(num);
    
//   }



// boject

const Name = {
  Brand:"BMW",
  model:"2026",
  color:"red",
  price:"1000000"
}
console.log(Name);
console.log(Name.color);

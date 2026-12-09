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

const nums = function name(params) {
    let num = Math.floor(Math.random() * 10) * 12;
    if (num % 2 == 0) {
        console.log(num);
    }
}
nums()
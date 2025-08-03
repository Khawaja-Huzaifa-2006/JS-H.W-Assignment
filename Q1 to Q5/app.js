// QUESTION 01 //
var fname = "Khawaja"
var lname = "Huzaifa"
var fullname = fname + lname
alert(fullname)

// QUESTION 02 //
var a = "5"
var b = 2
var result = a+b
console.log(result)
// Ans=52 //
// Reason : "a" ki value string m h or "b" ki value number m h.
// String or number apas m add ya subtract nhi hoty.

// QUESTION 03 //
var $a = 10
var $b = 5
var $c = ++$a + $b-- + --$b
console.log($c)
// Ans=19 //
//Explaination: 
// 1- "a" + "b" =15
// 2- plus krny ky baad "b" ky saath "Pre-Decrement" ha toh 15 ma -1 kra =14
// 3- phir "b" ky saath "b" plus krdiya =19
// 1st "a" sy pehly "Post-Increment" or last "b" sy pehly "Post-Decrement" laga hua h
// is liye ye answer aya h kiu ky Post-Increment , Decrement baad m values add krta h

// QUESTION 04 //
var hello = "20"
var world = 3
var multiply = +hello * world
console.log(multiply)
// Ans= 60 //

// QUESTION 05 //
var _a = 3
var _b = 3
var _c = _a / _b
console.log(_c)
// Ans=1 //
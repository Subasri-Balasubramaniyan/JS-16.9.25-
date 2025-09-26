/* Arithmetic operators */
console.log("Arithmetic operators")
// Addition
console.log(10+10)
// Subtraction
console.log(12-10)
// Multiplication
console.log(10*10)
// Division
console.log(15/2)
// Modulo division
console.log(15%2)
// Exponentiation
console.log(10**2)
// Increment
let x=10
// inc=x++
inc1= ++x
console.log(inc1)

// Decrement
let y=20
dec=--y
console.log(dec)


/* Assignment operators */
console.log("assignment operators")
// Assign
let a=10;
console.log(a)
// Add and assign
let b=20;
console.log(b+=b)
// Subtract and assign
let c=30;
console.log(c-=10)
// Multiply and assign
let d=10
console.log(d*=2)
// Modulus and assign
let e=5
console.log(e%=2)
// Exponentiation and assign
let f=6
console.log(f**=2)


/* Comparison operators */
console.log("comparison opertors")
// Loose equal(compare value only)
letx=5
console.log(x=="7")
// Strict equal(compare both value and type)
console.log(x==="5")
// Loose not equal(compare value only)
console.log(x!="5")
// strict not equal(compare both value and type)
console.log(x!=='5')
// Greater than(ignores type)
console.log(x>2)
// Less than(ignores type)
console.log(x<2)
// Greater than or equal to (ignores type)
console.log(x>=5)
// Less than or equal to (ignores type)
console.log(x<=5)

/* Logicl operators */
// AND
console.log("Logical operators")
if(5>3 && 4>3){
    console.log("I am happy!!!")
}
else{
    console.log("i am not happy")
}
// NOT
// (5<3 is false then !(false)=true)
if(!(5<3)){
    console.log("i WILL")
}
else{
    console.log("I won't")
}



/* Bitwise operator */
console.log("Bitwise operators")
// And
console.log(5&3)
// Or
console.log(5|3)
// XOR
console.log(5^3)
// NOT
console.log(~5)
// Left shift
console.log(5<<1)
// Right shift
console.log(5>>1)
// Unsignes rigth shift
console.log(-5 >>> 1)



/* Ternary operator */
console.log("Ternary operators")
let age=12
let result=(age>=18)?"eligible to vote":"not elogible to vote"
console.log(result)

let year = 2003;
let res = ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0))
          ? "leap year"
          : "not a leap year";
console.log(res); 

let age1=29
let res1=(age>=30)?"elder":"younger"
console.log(res1)


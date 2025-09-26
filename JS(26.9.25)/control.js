// If statement only
let age=22
if(age>=18){
    console.log("You are an adult")
}

// if...else statement
let vote_age=2
if(vote_age>=18){
    console.log("eligible to vote")
}
else{
    console.log("not eligible to vote")
}

// if..else if..else statement
let color="black"
if(color=="red"){
    console.log("STOP")
}
else if(color=="yellow"){
    console.log("GET READY")
}
else if(color=="Green"){
    console.log("GO")
}
else{
    console.log("No signal found")
}


let marks=50
if(marks>100){
    console.log("Grade A")
}
else if(marks>=75){
    console.log("Grade B")
}
else if(marks>=35){
    console.log("Grade C")
}
else{
    console.log("fail")
}


// Switch statement
let day=3
switch(day){
case 1:
    console.log("sunday")
    break;
case 2:
    console.log("Monday")
    break;
case 3:
    console.log("Tuesday")
    break;
case 4:
    console.log("Wednesday")
    break;
case 5:
    console.log("Thursday")
    break;
case 6:
    console.log("Friday")
    break;
case 7:
    console.log("Saturday")
    break;
defaut:
    console.log("Invalid day")
}


// Conditional operator
let age3 = 20;
let status = (age3 >= 18) ? "Adult" : "Minor";
console.log(status);

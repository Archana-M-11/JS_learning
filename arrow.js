
let add1=(a,b)=>{
    return a+b
}
console.log(add1(10,30))
// BELOW CODE DOENT WORK ..
let add2=(a1,b1)=>
{
    a1+b1
   
}
 console.log(add2(30,50))

 //❌ Why it gives undefined:
//You are using {} braces, so JavaScript expects you to explicitly return a value.
//Inside the function, a1 + b1 is calculated, but not returned.
//So JavaScript just returns undefined by default.
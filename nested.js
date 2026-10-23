var num = 10;

function hello() {
    num = 20;
    function hey() {
        num = 30;
    }
    hey(); // call hey() inside hello
}

hello(); // call hello // if this not cLLES HEY WILL NOT WORK 
             //Because you never called hello(), so nothing inside it executes!
console.log(num); // output: 30

// if we decalre the num inside hello and hey then its considered 
// new variable inside the function scope thats s local so num will print the value outside which is 10
//NOTES:
//f you don’t use var, let, or const, and just write num = ... inside a function:
//Then you're not creating a new variable.
//Instead, you're modifying the global variable (num in this case).
//But this change happens only when the function is called.
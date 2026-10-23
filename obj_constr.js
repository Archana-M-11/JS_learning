//A class is a basic structure in OOP that contains properties and methods.
//A constructor is a special method inside the class that runs automatically when an 
 //is created to give initial values to that object.
//An object is an instance of the class that contains the actual values based on the class and constructor.

//this refers to the current object being created inside the constructor

class Person {
  constructor(name, age) {
    this.name = name;  // set object's name property
    this.age = age;    // set object's age property
  }
}

let p1 = new Person("Archana", 20);  // creates an object with values

console.log(p1.name);  // prints: Archana
console.log(p1.age);   // prints: 20


// does need same name ?
//In languages like Java, C++:
//YES, the constructor must have the same name as the class.
// no need in python js etc ...
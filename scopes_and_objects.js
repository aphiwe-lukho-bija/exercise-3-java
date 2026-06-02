// ====== 1. GLOBAL VARIABLE ======
// TODO: Create a global variable called globalCount
let globalCount = 0;
console.log("Initial globalCount:", globalCount);

// ====== 2. FUNCTION DEMONSTRATING LOCAL SCOPE ======
// TODO: Create a function that demonstrates local scope
function demonstrateLocalScope() {
  let localCount = 10; // local variable - only exists inside this function
  console.log("Inside function - localCount:", localCount);
  console.log("Inside function - globalCount:", globalCount);
}

// Call it
demonstrateLocalScope();

// Try access localCount outside - will cause error
// console.log(localCount); // Uncomment this to see ReferenceError

// ====== 3. FUNCTION THAT MODIFIES BOTH VARIABLES ======
// TODO: Create a function that tries to modify both variables
function modifyVariables() {
  let localCount = 5; // new local variable, shadows nothing
  localCount += 20; // modifies local only
  
  globalCount += 50; // modifies the global variable
  
  console.log("Inside modifyVariables - localCount:", localCount);
  console.log("Inside modifyVariables - globalCount:", globalCount);
}

modifyVariables();
console.log("After modifyVariables - globalCount:", globalCount);

// ====== 4. STUDENT CONSTRUCTOR FUNCTION ======
// TODO: Create a Student constructor function
function Student(name, age, course) {
  // Properties
  this.name = name;
  this.age = age;
  this.course = course;
  
  // Method
  this.introduce = function() {
    return `Hi, I'm ${this.name}, ${this.age} years old, studying ${this.course}`;
  };
}

// TODO: Create several student instances
let student1 = new Student("Aphiwe Bija", 20, "Software Development");
let student2 = new Student("Sarah Mokoena", 19, "Information Systems");
let student3 = new Student("Thabo Dlamini", 21, "Computer Science");

console.log("\n--- Student Objects ---");
console.log(student1);
console.log(student2.introduce());
console.log(student3.introduce());

// Add property to one instance
student1.grade = "A";
console.log("Student1 with new grade property:", student1);

// ====== 5. OBJECT LITERAL WITH NESTED PROPERTIES ======
// TODO: Create an object literal with nested properties
let portfolio = {
  owner: "Aphiwe Lukho Bija",
  year: 2026,
  contact: {
    email: "aphiwelukhobija@gmail.com",
    phone: "078-123-4567"
  },
  pages: ["Home", "About", "Gallery", "Goals", "Contact"],
  getInfo: function() {
    return `${this.owner}'s portfolio has ${this.pages.length} pages`;
  }
};

console.log("\n--- Object Literal ---");
console.log(portfolio);
console.log("Access nested email:", portfolio.contact.email);
console.log(portfolio.getInfo());

// ====== CONSOLE OUTPUT SUMMARY ======
console.log("\n--- Summary ---");
console.log("Final globalCount value:", globalCount);
console.log("Local variables are destroyed after function ends");
console.log("Objects help organize related data and methods");
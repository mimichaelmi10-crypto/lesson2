// 1חלק א

function square(n) {
  return n * n;
}
console.log(square(5)); // 25
//א2.
function greet(name, greeting = "שלום") {
  return `${greeting} ${name}`;
}
console.log(greet("דנה")); // שלום דנה
console.log(greet("דנה", "בוקר טוב")); // בוקר טוב דנה
//א3
function calculate(a, b, operation) {
  return operation(a, b);
}
console.log(calculate(6, 3, (x, y) => x + y)); // 9
console.log(calculate(6, 3, (x, y) => x - y)); // 3
console.log(calculate(6, 3, (x, y) => x * y)); // 18
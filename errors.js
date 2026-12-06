// חלק ג 
// ב-add(a, b) חסרה מילת המפתח return לפני a + b (שגיאה שקטה – מחזיר undefined).
function add(a, b) {
  return a + b;
}
console.log("סכום:", add(2, 3));
// ב-greeting(name) יש שגיאת כתיב במשתנה nam במקום name (שגיאת ריצה בקונסולה: ReferenceError: nam is not defined).
function greeting(name) {
  return "שלום " + name;
}
console.log(greeting("דנה"));
// בקריאה addPoints(player) חסר הפרמטר השני amount (שגיאה שקטה – amount הוא undefined, ו-10 + undefined נותן NaN).
const player = { name: "דנה", points: 10 };
function addPoints(p, amount) {
  p.points = p.points + amount;
}
addPoints(player, 1);
console.log(player.points);
// const double = x -> x * 2; חסרים סוגריים סביב (x, y) או חץ תקין => במקום -> (שגיאת תחביר בקונסולה: SyntaxError).
const double = (x, y) => x * 2;
console.log(double(4));
// const quantity = "3"; console.log(quantity + 10); quantity הוא מחרוזת "3", ולכן + 10 מבצע שרשור מחרוזות "310" במקום חיבור מספרי 13 (שגיאה שקטה – יש להמיר ל-Number(quantity) או להגדיר 3 כמספר).
const quantity = 3;
console.log(quantity + 10);
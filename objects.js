// חלק ב

// ב.1. אובייקט
const book = {
  title: "מבוך הבדולח",
  author: "מיה קינן",
  pages: 320,
  price: 70
};

console.log(`${book.title} - ${book.pages}`);

book.inStock = true;
book.price = 55;

// ב.2. פונקציה שמחזירה HTML
function bookCard(b) {
  return `
    <div style="border: 1px solid #333; padding: 12px; border-radius: 8px; width: 200px;">
      <h3>📘 ${b.title}</h3>
      <p>${b.author}</p>
      <p>${b.pages} עמודים</p>
      <p>💰 ${b.price} ש"ח</p>
      <button onclick="giveDiscount()">הנחה</button>
    </div>
  `;
}

document.body.innerHTML = bookCard(book);

// ב.3. פונקציה שמחזירה אובייקט
function createBook(title, author, pages, price = 50) {
  return {
    title,
    author,
    pages,
    price
  };
}

const secondBook = createBook("הספר השני", "מחבר לדוגמה", 240);

document.body.style.display = "flex";
document.body.style.gap = "16px";
document.body.innerHTML = bookCard(book) + bookCard(secondBook);

// ב.4. אובייקט עובר להפניה
function discount(b, percent) {
  b.price = b.price - (b.price * percent) / 100;
  document.body.innerHTML = bookCard(book) + bookCard(secondBook);
}

function addOne(n) {
  return n + 1;
}

let x = 5;
x = addOne(x);
console.log("x אחרי addOne:", x); // 6

function giveDiscount() {
  discount(book, 10);
}
// מה יודפס ל-x אחרי addOne(x)? יודפס 6 (כי addOne מחזירה ערך חדש, ובהצבה x = addOne(x) המשתנה x מתעדכן לערך החדש; אם לא שומרים את ההחזרה ל-x, x יישאר 5 כי מספרים עוברים בערך).
// ומה קרה למחיר הספר אחרי discount? המחיר של book השתנה בפועל (כי אובייקטים מועברים לפי הפניה / reference), ולכן discount משנה את המאפיין price של האובייקט המקורי והתצוגה בדף מתעדכנת.
// למה יש הבדל? פרימיטיבים (כמו number) מועברים בערך (copy of value) ולא משתנים מבחוץ אלא אם מחזירים ומציבים מחדש, בעוד שאובייקטים עוברים כהפניה לאותו אובייקט בזיכרון, ולכן שינוי מאפיין בתוך הפונקציה משפיע על האובייקט המקורי.
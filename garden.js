// חלק ד - הגינה שלי

const plant = {
  day: 1,
  height: 10,
  health: 100,
  moisture: 50,
  sunExposure: 50,
  fertilizerLevel: 20
};

function applyTreatment(type) {
  let msg = "";

  if (type === "water") {
    plant.moisture += 30;
    if (plant.moisture > 90) {
      plant.health -= 20;
      plant.height += 5;
      msg = "השקית יותר מדי! הצמח עלול להיכשל מעודף מים (-20 בריאות, +5 גובה).";
    } else {
      plant.height += 12;
      plant.health = Math.min(100, plant.health + 5);
      msg = "השקיה מוצלחת (+12 גובה).";
    }
  } else if (type === "sun") {
    plant.sunExposure += 30;
    if (plant.sunExposure > 90) {
      plant.health -= 20;
      plant.height += 6;
      msg = "יותר מדי שמש ישירה! הצמח נחלש (-20 בריאות, +6 גובה).";
    } else {
      plant.height += 14;
      plant.health = Math.min(100, plant.health + 5);
      msg = "חשיפה טובה לשמש (+14 גובה).";
    }
  } else if (type === "fertilizer") {
    plant.fertilizerLevel += 30;
    if (plant.fertilizerLevel > 80) {
      plant.health -= 25;
      plant.height += 8;
      msg = "הוספת יותר מדי דשן! הצמח עלול להיכשל (-25 בריאות, +8 גובה).";
    } else {
      plant.height += 15;
      plant.health = Math.min(100, plant.health + 5);
      msg = "דישון מאוזן (+15 גובה).";
    }
  }

  return msg;
}

function randomEvent() {
  const events = [
    { name: "גל חום", damage: 15, text: "☀️ פגע גל חום! הבריאות ירדה ב-15." },
    { name: "זחלים", damage: 20, text: "🐛 הופיעו זחלים שאכלו מהעלים! הבריאות ירדה ב-20." },
    { name: "שקט", damage: 0, text: "🌤️ יום רגוע ללא בעיות מיוחדות." }
  ];

  const chosen = events[Math.floor(Math.random() * events.length)];
  plant.health = Math.max(0, plant.health - chosen.damage);
  return chosen.text;
}

function render() {
  const statusEl = document.getElementById("status");
  if (!statusEl) return;

  statusEl.innerHTML = `
    <p>יום: <strong>${plant.day}</strong></p>
    <p>גובה: <strong>${plant.height} / 100 ס"מ</strong></p>
    <p>בריאות: <strong>${plant.health} / 100</strong></p>
  `;
}

function playDay(type) {
  if (plant.height >= 100 || plant.health <= 0) return;

  const treatmentMsg = applyTreatment(type);
  const eventMsg = randomEvent();

  plant.height = Math.min(100, plant.height);
  plant.health = Math.max(0, plant.health);

  const logEl = document.getElementById("log");
  if (logEl) {
    logEl.textContent += `יום ${plant.day}: ${treatmentMsg} | ${eventMsg}\n`;
  }

  render();

  if (plant.health <= 0) {
    if (logEl) logEl.textContent += "\n🥀 הבריאות הגיעה ל-0 — הצמח נבל! המשחק הסתיים.\n";
    return;
  }

  if (plant.height >= 100) {
    if (logEl) logEl.textContent += "\n🎉 כל הכבוד! הצמח הגיע לגובה 100 ס\"מ לפני שהבריאות נגמרה!\n";
    return;
  }

  plant.day += 1;
}

window.addEventListener("DOMContentLoaded", render);
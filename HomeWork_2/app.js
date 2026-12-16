// Задание первое

let clientAge = 18;
const adultPrice = 1000;
const childPrice = 500;

if (clientAge >= 18) {
  console.log("Цена взрослого билета: " + adultPrice + " сом");
} else {
  console.log("Цена детского билета: " + childPrice + " сом");
}

// Задание второе

let number = 1226;

if (number % 2 === 0) {
  console.log("Число " + number + " четное");
} else {
  console.log("Число " + number + " нечетное");
}

// Задание третье

let amount = -5000;

if (amount > 0) {
  console.log("Доход компании составляет " + amount + " сом");
} else {
  console.log("Расход компании составляет " + amount + " сом");
}

// Задание четвертое

let orderAmount = 2990;

if (orderAmount >= 3000) {
  console.log(
    "Ваша сумма заказа составляет " +
      orderAmount +
      " сом. Вам бесплатная доставка!",
  );
} else {
  console.log(
    "Ваша сумма заказа составляет " +
      orderAmount +
      " сом. Вам необходимо оплатить доставку!",
  );
}

// Переменная - variable

// 1. string - строка
// 2. number - число
// 3. boolean - логический тип данных (true/false)
// 4. null - пустое значение
// 5. undefined - неопределенное значение
// 6. object - объект
// 7. array - массив

const userFullName = "Umar Zhanybekow";
const userAge = 19;
const userHeight = 180;
const userWeight = 75;
const cloudSyncEnabled = true;

let stepsCount = 9000;
let kmCount = 9.5;
let caloriesCount = 400;

const stepsGoal = 10000;

let stepsGoalCompleted = false;

let bicycleTraining = null;
let swimmingTraining;

let runningTraining = {
  distance: 5,
  time: 30,
  caloriesBurned: 300,
};

stepsCount += 500;
kmCount = stepsCount * 0.5 / 1000;

console.log("- My Fitness App -");
console.log("My name is:", userFullName);

console.log("my steps count is:", stepsCount);
console.log("my km count is:", kmCount);
console.log("my calories count is:", caloriesCount);

// var - variable (объявление переменной с функциональной областью видимости)
// let - let (объявление переменной с блочной областью видимости)
// const - constant (объявление константы, значение которой нельзя изменить)

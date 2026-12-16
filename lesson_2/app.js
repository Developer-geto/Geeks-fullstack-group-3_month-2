let myName = "Umar Zhanybekow";
let myAge = 19;

const stepsGoal = 10_000;

let stepsCount = 3_500;
let calories = 355;

let cloudSyncEnable = true;

let goalCompleted = stepsCount >= stepsGoal;

// условия = conditions

if (stepsCount >= stepsGoal) {
  console.log("Цель в" + stepsGoal + " шагов достигнута!");
} else {
  let stepsToGoal = stepsGoal - stepsCount;
  console.log("Вам осталось пройти " + stepsToGoal + " шагов до цели.");
}

console.log("true + false = ", true + false);

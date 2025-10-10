// Exercise 1:
const nums = [13, 87, 2, 89, 12, 4, 90, 63];

const numsTimesTwo = nums.map(num => num * 2);
console.log(numsTimesTwo);

// Exercise 2:
const pizzaToppings = ['Pineapple', 'Olives', 'Anchovies'];

const [firstIngredient, secondIngredient] = pizzaToppings;
console.log(firstIngredient);
console.log(secondIngredient);

// Exercise 3:
const car = {
  make: 'Audi',
  model: 'Q5',
};
const {make, model} = car;

console.log(make);
console.log(model);

// Exercise 4:
const morePizzaToppings = ['Cheese', 'Sauce'];
const uncontroversialPizzaToppings = [...morePizzaToppings]

console.log(uncontroversialPizzaToppings);

// Exercise 5:
const anotherCar = {
  make: 'Toyota',
  model: 'RAV4',
};
const myCar = {...anotherCar}
myCar.make = "Honda";
myCar.model = "civic";

console.log(anotherCar);
console.log(myCar);

// Exercise 6:
const propertyName = "username";
const userProfile = {};

userProfile[propertyName] = "PoisonTree";

console.log(userProfile);

// Exercise 8:
function animal(noun = "cat", adjective = "orange") {
console.log(`the ${noun} is ${adjective}`);
}
animal("cat", "black");

// Exercise 9:
const pizza = 'tasty';
let access = pizza
pizza === 'tasty' ? console.log('yum') : console.log('yuck');

// Exercise 10.1:
const localLangConfig = 'ar';
const lang = localLangConfig || 'en';
console.log(lang);

// Exercise 10.2:
const savedUserTheme = 'dark';
const theme = savedUserTheme || 'light';
console.log(theme);

// Exercise 11:
const adventurer = {
  name: 'Alice',
};
console.log(adventurer.cat?.age);
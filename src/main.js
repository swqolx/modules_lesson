
// import { dilenia, minus, multiply, plus } from "./math.js";
import * as mathFunction from "./modules/math";
import helloUser from "./modules/hellousr";
import * as modulPLayer from "./modules/player";
import { diamondCreater } from "./modules/resource";
const resultPlus = mathFunction.plus(2,2)
console.log(resultPlus);
 
const resultMInus = mathFunction.minus(8,4)
console.log(resultMInus);

const resultDilenia = mathFunction.dilenia(8,2)
console.log(resultDilenia);

const resultMultiply = mathFunction.multiply(2,2)
console.log(resultMultiply);

helloUser("Nastya")
const player = modulPLayer.createPlayer()
modulPLayer.addToInventory(player.inventory,diamondCreater()) 
console.log(modulPLayer);
console.log(player);
console.log(modulPLayer.addToInventory(player.inventory,diamondCreater()) );
diamondCreater()
console.log(modulPLayer.minusFood(player.meal));
console.log(player);





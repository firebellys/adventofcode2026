import * as fs from "fs";
const filePath = fs.readFileSync("input.txt", "utf8");
const inventoryArray = filePath.split("\n");
console.log(inventoryArray.length.toString());
inventoryArray.sort();
let listOfDupes = [];
for (let i = 0; i < inventoryArray.length; i++) {
    if (inventoryArray[i] === inventoryArray[i - 1]) {
        if (listOfDupes.some(({ id }) => id === inventoryArray[i])) {
            let vvv = listOfDupes.findIndex((dupe) => dupe.id === inventoryArray[i]);
            listOfDupes[vvv].count++;
        }
        else {
            listOfDupes.push({ id: inventoryArray[i], count: 2 });
        }
    }
}
listOfDupes = listOfDupes.sort((a, b) => a.count - b.count);
for (let i = 0; i < listOfDupes.length; i++) {
    console.dir(listOfDupes[i]);
}

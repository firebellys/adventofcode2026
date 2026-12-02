import * as fs from "fs";
const filePath = fs.readFileSync("input.txt", "utf8");
const inventoryArray = filePath.split("\n");
console.log(inventoryArray.length.toString());
inventoryArray.sort();
let listOfDupes = [];
for (let i = 0; i < inventoryArray.length; i++) {
    if (listOfDupes.some((anItem) => anItem.id === inventoryArray[i])) {
        let vvv = listOfDupes.findIndex((dupe) => dupe.id === inventoryArray[i]);
        if (listOfDupes[vvv] != null) {
            listOfDupes[vvv].count++;
        }
    }
    else {
        listOfDupes.push({ id: inventoryArray[i] ?? "bad", count: 1 });
    }
}
listOfDupes = listOfDupes.sort((a, b) => a.count - b.count);
for (let i = 0; i < listOfDupes.length; i++) {
    if (listOfDupes[i] != undefined) {
        let counter = listOfDupes[i]?.count ?? -1;
        if (counter < 4) {
        }
        console.dir(listOfDupes[i]);
    }
}
//# sourceMappingURL=day1.js.map
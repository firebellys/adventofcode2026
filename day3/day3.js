import * as fs from "fs";
import path from "path";
const filePath = fs.readFileSync("input.txt", "utf8");
let mapArray = [];
mapArray = filePath.split(/\r?\n/);
let squareCounter = 0;
if (mapArray !== undefined) {
}
for (let i = 0; i < mapArray.length; i++) {
    console.dir("Loading Row: " + i);
    if (mapArray[i] !== undefined) {
        for (let j = 0; j < (mapArray[i]?.length ?? 0); j++) {
            if (mapArray[i]?.charAt(j) === "#") {
                //console.log("Found a tree (TL)");
                squareCounter += squareSearch(i, j, mapArray);
            }
        }
    }
}
console.log(squareCounter);
function squareSearch(row, treeLocation, mapArray) {
    let forestCounter = 0;
    if (mapArray[row] !== undefined && treeLocation !== undefined) {
        let rowRange = mapArray.length - row;
        let positionRange = mapArray[row].length - treeLocation;
        //console.log("Row is: " + row);
        //console.log("Position is: " + treeLocation);
        //console.log("Row length is: " + rowRange);
        //console.log("Pos length is: " + positionRange);
        for (let i = 1; i < rowRange; i++) {
            console.log("now searching distant: " + i);
            let topRight = mapArray[row]?.charAt(treeLocation + i);
            let bottomRight = mapArray[row + i]?.charAt(treeLocation + i);
            let bottomLeft = mapArray[row + i]?.charAt(treeLocation);
            if (topRight === "#" && bottomLeft === "#" && bottomRight === "#") {
                console.log("Found a forest");
                forestCounter++;
            }
        }
    }
    return forestCounter;
}
//# sourceMappingURL=day3.js.map
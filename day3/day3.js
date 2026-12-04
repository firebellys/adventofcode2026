import * as fs from "fs";
import path from "path";
const filePath = fs.readFileSync("input.txt", "utf8");
let mapArray = [];
mapArray = filePath.split(/\r?\n/);
let squareCounter = 0;
let rotatedCounter = 0;
if (mapArray !== undefined) {
}
for (let i = 0; i < mapArray.length; i++) {
    console.dir("Loading Row: " + i);
    if (mapArray[i] !== undefined) {
        for (let j = 0; j < (mapArray[i]?.length ?? 0); j++) {
            if (mapArray[i]?.charAt(j) === "#") {
                squareCounter += squareSearch(i, j, mapArray);
                rotatedCounter += rotatedSearch(i, j, mapArray);
            }
        }
    }
}
console.log(squareCounter);
console.log(rotatedCounter);
console.log("=====");
console.log(rotatedCounter + squareCounter);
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
            let topRight = mapArray[row]?.charAt(treeLocation + i);
            let bottomRight = mapArray[row + i]?.charAt(treeLocation + i);
            let bottomLeft = mapArray[row + i]?.charAt(treeLocation);
            if (topRight === "#" && bottomLeft === "#" && bottomRight === "#") {
                forestCounter++;
            }
        }
    }
    return forestCounter;
}
function rotatedSearch(row, treeLocation, mapArray) {
    let forestCounter = 0;
    if (mapArray[row] !== undefined && treeLocation !== undefined) {
        let rowRange = mapArray.length - row;
        let positionRange = mapArray[row].length - treeLocation;
        let newRow = 0;
        let newPosition = 0;
        //console.log("Row is: " + row);
        //console.log("Position is: " + treeLocation);
        //console.log("Row length is: " + rowRange);
        //console.log("Pos length is: " + positionRange);
        for (let i = 1; i < rowRange; i++) {
            for (let j = 1; j <= positionRange; j++) {
                // Position j = +2, Row i = +5
                newPosition = treeLocation + j;
                newRow = row + i;
                let secondPoint = mapArray[newRow]?.charAt(newPosition);
                if (secondPoint === "#") {
                    console.log("Found a tree (2)");
                    newRow = newRow + j;
                    newPosition = newPosition - i;
                    let thirdPoint = mapArray[newRow]?.charAt(newPosition);
                    if (thirdPoint === "#") {
                        console.log("Found a tree (3)");
                    }
                    newRow = newRow - i;
                    newPosition = newPosition - j;
                    let fourthPoint = mapArray[newRow]?.charAt(newPosition);
                    if (fourthPoint === "#" && thirdPoint === "#") {
                        console.log("Found a rotated forest.");
                        forestCounter++;
                    }
                }
            }
        }
    }
    return forestCounter;
}
//# sourceMappingURL=day3.js.map
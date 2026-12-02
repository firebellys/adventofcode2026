import * as fs from "fs";
import path from "path";
const filePath = fs.readFileSync("input.txt", "utf8");
const InitiateMovement = (program) => {
    let totalWalked = 0;
    let totalWalkedMarker = "^";
    const pattern = "roygbv";
    let walkedPath = pattern;
    console.dir(walkedPath);
    console.dir("===================================");
    program.split("").forEach((char) => {
        console.dir(walkedPath);
        let nextWaypoint = walkedPath.indexOf(char);
        if (nextWaypoint === 0) {
            walkedPath = walkedPath.slice(1);
            nextWaypoint = walkedPath.indexOf(char);
            totalWalked++;
            console.dir("Updated path: " + walkedPath);
        }
        if (nextWaypoint === -1) {
            nextWaypoint = 0;
        }
        console.dir("Walking to: " + char + " (" + nextWaypoint + ")");
        walkedPath = walkedPath.slice(nextWaypoint);
        totalWalked += nextWaypoint;
        console.dir(walkedPath);
        console.dir("==========");
        walkedPath += pattern;
    });
    console.dir("Final: " + totalWalked);
};
//InitiateMovement(filePath);
const LongDistance = (program) => {
    let numbers = [];
    let firstR = program.indexOf("r");
    console.dir(firstR);
    let firstStep = 0;
    if (firstR > -1) {
        firstStep = 6;
    }
    console.dir(firstStep);
    program.split("").forEach((char) => {
        switch (char) {
            case "r":
                numbers.push(6);
                firstStep = 0;
                break;
            case "o":
                numbers.push(1);
                break;
            case "y":
                numbers.push(2);
                break;
            case "g":
                numbers.push(3);
                break;
            case "b":
                numbers.push(4);
                break;
            case "v":
                numbers.push(5);
                break;
        }
    });
    numbers.sort((a, b) => b - a);
    console.dir(numbers);
    let newProgram = "";
    numbers.forEach((val) => {
        switch (val) {
            case 0:
                newProgram += "r";
                break;
            case 1:
                newProgram += "o";
                break;
            case 2:
                newProgram += "y";
                break;
            case 3:
                newProgram += "g";
                break;
            case 4:
                newProgram += "b";
                break;
            case 5:
                newProgram += "v";
                break;
            case 6:
                newProgram += "r";
                break;
        }
    });
    console.dir(newProgram);
    let totalWalked = 0;
    const pattern = "roygbvroygbvroygbv";
    let walkedPath = pattern;
    console.dir(walkedPath);
    console.dir("===================================");
    newProgram.split("").forEach((char) => {
        console.dir(walkedPath);
        let nextWaypoint = walkedPath.indexOf(char);
        if (nextWaypoint === 0) {
            walkedPath = walkedPath.slice(1);
            nextWaypoint = walkedPath.indexOf(char);
            totalWalked++;
            console.dir("Updated path: " + walkedPath);
        }
        if (nextWaypoint === -1) {
            nextWaypoint = 0;
        }
        console.dir("Walking to: " + char + " (" + nextWaypoint + ")");
        walkedPath = walkedPath.slice(nextWaypoint);
        totalWalked += nextWaypoint;
        console.dir(walkedPath);
        console.dir("==========");
        walkedPath += pattern;
    });
    console.dir("Final: " + totalWalked);
};
LongDistance(filePath);
//# sourceMappingURL=day2.js.map
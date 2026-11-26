import * as fs from "fs";

//read file
let ds = "";

try {
  ds = fs.readFileSync("Day 3/ds.txt", "utf8");
} catch (error) {
  console.error(error);
}

const dsTest = `987654321111111
811111111111119
234234234234278
818181911112111`;

const dsArray = ds.split("\r\n");
const dsArrayTest = dsTest.split("\n");

let highestJoltage = 0;

console.debug(dsArrayTest);

//Loop banks
const highestJoltageFinder = () => {
  //debugger;
  dsArray.forEach((row) => {
    console.debug("Row: " + row);
    let firstBattery = {
      firstBattery: 0,
      indexFirstBattery: -1,
    };
    let secondBattery = 0;

    //Loop to obtain first number
    row.split("").forEach((rowChar, index) => {
      //Check de que se populó el primer número para no considerar el último index

      if (Number(rowChar) > firstBattery.firstBattery) {
        //do not allow last index too become first number
        if (index == row.length - 1) {
          // console.debug("index: " + index);
          // console.debug("length of row: " + row.length);

          return;
        } else {
          firstBattery.firstBattery = Number(rowChar);
          firstBattery.indexFirstBattery = index;
        }
      }
    });
    console.debug("Final first number: " + firstBattery.firstBattery);
    //Loop for second character
    row.split("").forEach((rowChar, index) => {
      if (index <= firstBattery.indexFirstBattery) {
        return;
      } else {
        if (Number(rowChar) > secondBattery) {
          secondBattery = Number(rowChar);
        }
      }
    });

    console.debug("Final second number: " + secondBattery);
    console.debug(String(firstBattery.firstBattery) + String(secondBattery));
    highestJoltage += Number(
      String(firstBattery.firstBattery) + String(secondBattery),
    );
  });
  console.debug("Final Joltage: " + highestJoltage);
};

highestJoltageFinder();

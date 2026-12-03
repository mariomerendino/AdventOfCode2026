const fs = require("node:fs");

const map = ["r", "o", "y", "g", "b", "v"];
const positions = {
  r: 0,
  o: 1,
  y: 2,
  g: 3,
  b: 4,
  v: 5,
};

const fileToArray = (filePath) => {
  const file = fs.readFileSync(filePath, "utf8");
  return file.split("");
};
const countSteps = (inputArray) => {
  // we alwasy start at r
  let prevStep = "r";
  let stepCount = 0;
  const numberOfSteps = map.length;
  inputArray.forEach((step) => {
    const prevStepPosition = positions[prevStep];
    const currStepPosition = positions[step];
    let distanceTraveled = 0;
    if (currStepPosition > prevStepPosition) {
      distanceTraveled = currStepPosition - prevStepPosition;
    } else if (currStepPosition === prevStepPosition) {
      distanceTraveled = numberOfSteps;
    } else {
      distanceTraveled = numberOfSteps - prevStepPosition;
      distanceTraveled = distanceTraveled + currStepPosition;
    }
    stepCount = stepCount + distanceTraveled;
    prevStep = step;
  });
  return stepCount;
};

const sortForLongestDistance = (array) => {
  // we want the array sorted such that the longest distance is always taken.
  return array.sort((a, b) => {
    if (a == "r") {
      return -1;
    }
    if (b == "r") {
      return 1;
    }
    return positions[b] - positions[a];
  });
};

const main = (filePath) => {
  // pt 1
  // console.log(countSteps(fileToArray(filePath)));

  // pt 2
  const sorted = sortForLongestDistance(fileToArray(filePath));
  console.log(sorted);
  console.log(countSteps(sorted));
};

main("./day2/realfile.txt");
